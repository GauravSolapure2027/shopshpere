import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Check, Heart, Minus, Plus, ShieldCheck, Truck } from 'lucide-react'
import { api } from '../services/api'
import { useShop } from '../context/ShopContext'
export default function ProductDetails() {
 const {id}=useParams(), {addToCart}=useShop()
 const [product,setProduct]=useState(null),[qty,setQty]=useState(1),[error,setError]=useState(''),[added,setAdded]=useState(false)
 useEffect(()=>{api.getProduct(id).then(setProduct).catch(e=>setError(e.message))},[id])
 if(error)return <div className="container page-shell"><div className="notice">{error}</div><Link to="/shop" className="text-link">Back to shop</Link></div>
 if(!product)return <div className="empty-state page-shell">Loading product…</div>
 const available=product.active!==false && product.stock>0
 return <main className="page-shell"><div className="container"><Link to="/shop" className="back-link"><ArrowLeft size={16}/> Back to shop</Link><div className="detail-layout"><div className="detail-image"><img src={product.imageUrl||'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1000'} alt={product.name}/></div><div className="detail-copy"><span className="eyebrow">{product.category||'SHOPSPHERE SELECTS'}</span><h1>{product.name}</h1><div className="detail-price">₹{Number(product.price).toLocaleString('en-IN')}</div><p>{product.description||'A thoughtful find, selected to make your everyday a little better.'}</p><div className="stock-line"><span className={available?'stock-dot':'stock-dot out'}/>{available?`${product.stock} available`:'Currently unavailable'}</div><div className="detail-buy"><div className="quantity-control"><button onClick={()=>setQty(Math.max(1,qty-1))}><Minus size={15}/></button><b>{qty}</b><button onClick={()=>setQty(Math.min(product.stock||1,qty+1))}><Plus size={15}/></button></div><button className="btn btn-dark" disabled={!available} onClick={()=>{addToCart(product,qty);setAdded(true)}}>{added?<><Check size={17}/> Added to bag</>:'Add to bag'}</button></div><div className="detail-promises"><div><Truck/> Delivery details at checkout</div><div><ShieldCheck/> Secure payment experience</div></div><div className="detail-note">Product ID: #{product.id} · Price and availability are provided by ShopSphere Product Service.</div></div></div></div></main>
}
