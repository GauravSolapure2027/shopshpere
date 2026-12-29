import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, ArrowRight, CheckCircle2, LockKeyhole } from 'lucide-react'
import { api, loadRazorpay } from '../services/api'
import { useShop } from '../context/ShopContext'
const money=n=>`₹${Number(n||0).toLocaleString('en-IN',{maximumFractionDigits:2})}`
export default function Checkout(){
 const {cart,subtotal,customer,setCustomer,clearCart}=useShop(),navigate=useNavigate()
 const [form,setForm]=useState({fullName:customer?.fullName||'',email:customer?.email||'',phone:customer?.phone||'',address:'',city:'',pincode:''})
 const [method,setMethod]=useState('UPI'),[busy,setBusy]=useState(false),[error,setError]=useState('')
 const change=e=>setForm({...form,[e.target.name]:e.target.value})
 if(!cart.length)return <main className="page-shell"><div className="container empty-state"><h2>Your bag is empty</h2><Link to="/shop" className="btn btn-dark">Browse products</Link></div></main>
 const getCustomer=async()=>{
   const email=form.email.trim().toLowerCase()
   const users=await api.getUsers()
   let user=(users||[]).find(u=>u.email?.toLowerCase()===email)
   if(!user) user=await api.createUser({fullName:form.fullName.trim(),email,phone:form.phone.trim()})
   setCustomer(user); return user
 }
 const placeOrder=async()=>{
   setError('');setBusy(true)
   try{
     const user=await getCustomer()
     const created=[]
     for(const item of cart){
       const order=await api.createOrder({customerId:user.id,productId:item.id,quantity:item.quantity,paymentMethod:method})
       created.push(order)
       if(method==='COD'){
         // Order Service initiates COD payment internally and returns the confirmed order.
         continue
       }
       if(!order.razorpayOrderId) throw new Error(`Order #${order.id} was created, but no Razorpay order ID was returned.`)
       const ready=await loadRazorpay()
       if(!ready) throw new Error('Unable to load Razorpay Checkout. Please check your internet connection.')
       const key=import.meta.env.VITE_RAZORPAY_KEY_ID
       if(!key) throw new Error('Add your Razorpay Key ID to frontend/.env as VITE_RAZORPAY_KEY_ID.')
       await new Promise((resolve,reject)=>{
         const checkout=new window.Razorpay({
           key, amount:Math.round(Number(order.totalAmount)*100), currency:'INR',
           name:'ShopSphere', description:`Payment for order #${order.id}`,
           order_id:order.razorpayOrderId,
           prefill:{name:form.fullName,email:form.email,contact:form.phone},
           theme:{color:'#172b4d'},
           handler:async response=>{
             try{
               const verified=await api.verifyOrderPayment(order.id,{
                 razorpayOrderId:response.razorpay_order_id,
                 razorpayPaymentId:response.razorpay_payment_id,
                 razorpaySignature:response.razorpay_signature
               })
               if(verified.status!=='CONFIRMED') throw new Error('Payment could not be verified by ShopSphere.')
               resolve()
             }catch(e){reject(e)}
           },
           modal:{ondismiss:()=>reject(new Error('Payment window was closed. Your order may remain pending payment.'))}
         })
         checkout.on('payment.failed',r=>reject(new Error(r.error?.description||'Payment failed')))
         checkout.open()
       })
     }
     clearCart();navigate('/order-success',{state:{orders:created}})
   }catch(e){setError(e.message||'Something went wrong. Please try again.')}
   finally{setBusy(false)}
 }
 const valid=form.fullName.trim()&&form.email.includes('@')&&form.phone.trim()&&form.address.trim()&&form.city.trim()&&form.pincode.trim().length>=5
 return <main className="page-shell"><div className="container"><Link to="/cart" className="back-link"><ArrowLeft size={16}/> Back to bag</Link><div className="page-intro compact"><span className="eyebrow">ALMOST YOURS</span><h1>Let's make it <em>official.</em></h1><p>Delivery details and a secure way to pay.</p></div><div className="checkout-layout"><section className="checkout-form"><div className="form-panel"><div className="form-heading"><span>01</span><div><h2>Your details</h2><p>Where should we send your good finds?</p></div></div><div className="form-grid"><label className="field wide">Full name<input name="fullName" value={form.fullName} onChange={change} placeholder="Your full name" required/></label><label className="field">Email address<input type="email" name="email" value={form.email} onChange={change} placeholder="you@example.com" required/></label><label className="field">Phone number<input name="phone" value={form.phone} onChange={change} placeholder="10-digit mobile number" required/></label><label className="field wide">Address<input name="address" value={form.address} onChange={change} placeholder="House / flat, street and area" required/></label><label className="field">City<input name="city" value={form.city} onChange={change} placeholder="City" required/></label><label className="field">PIN code<input name="pincode" value={form.pincode} onChange={change} placeholder="6-digit PIN code" required/></label></div></div><div className="form-panel"><div className="form-heading"><span>02</span><div><h2>Payment method</h2><p>Choose how you'd like to pay.</p></div></div><div className="payment-options"><label className={method==='UPI'?'selected':''}><input type="radio" name="payment" value="UPI" checked={method==='UPI'} onChange={e=>setMethod(e.target.value)}/><span><b>UPI</b><small>Pay using any UPI app</small></span><i>UPI</i></label><label className={method==='CARD'?'selected':''}><input type="radio" name="payment" value="CARD" checked={method==='CARD'} onChange={e=>setMethod(e.target.value)}/><span><b>Credit / Debit card</b><small>Visa, Mastercard and more</small></span><i>••••</i></label><label className={method==='NET_BANKING'?'selected':''}><input type="radio" name="payment" value="NET_BANKING" checked={method==='NET_BANKING'} onChange={e=>setMethod(e.target.value)}/><span><b>Net banking</b><small>All major Indian banks</small></span><i>Bank</i></label><label className={method==='COD'?'selected':''}><input type="radio" name="payment" value="COD" checked={method==='COD'} onChange={e=>setMethod(e.target.value)}/><span><b>Cash on delivery</b><small>Pay when your order arrives</small></span><i>COD</i></label></div></div>{error&&<div className="notice error-notice">{error}</div>}<button className="btn btn-dark full-btn place-order" disabled={!valid||busy} onClick={placeOrder}>{busy?'Processing…':<>Place order securely <ArrowRight size={17}/></>}</button><div className="secure-note"><LockKeyhole size={14}/> Your payment is processed securely. Card details are handled by Razorpay.</div></section><aside className="summary-card checkout-summary"><span className="eyebrow">YOUR SELECTION</span><h2>Order summary</h2>{cart.map(x=><div className="mini-order" key={x.id}><img src={x.imageUrl||'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200'} alt=""/><div><b>{x.name}</b><small>Qty: {x.quantity}</small></div><strong>{money(x.price*x.quantity)}</strong></div>)}<div className="summary-row"><span>Subtotal</span><b>{money(subtotal)}</b></div><div className="summary-row"><span>Delivery</span><b>{subtotal>=999?'FREE':'To be confirmed'}</b></div><div className="summary-row total"><span>Total</span><b>{money(subtotal)}</b></div><p className="summary-hint">Your orders are created per product using the current Order Service API.</p></aside></div></div></main>
}
