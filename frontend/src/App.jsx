import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Shop from './pages/Shop'
import ProductDetails from './pages/ProductDetails'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import Orders from './pages/Orders'
import Account from './pages/Account'
import OrderSuccess from './pages/OrderSuccess'
function NotFound(){return <main className="page-shell"><div className="empty-state"><h1>Page not found</h1><p>That page seems to have wandered off.</p><a className="btn btn-dark" href="/">Back home</a></div></main>}
export default function App(){return <><Header/><Routes><Route path="/" element={<Home/>}/><Route path="/shop" element={<Shop/>}/><Route path="/product/:id" element={<ProductDetails/>}/><Route path="/cart" element={<Cart/>}/><Route path="/checkout" element={<Checkout/>}/><Route path="/orders" element={<Orders/>}/><Route path="/account" element={<Account/>}/><Route path="/order-success" element={<OrderSuccess/>}/><Route path="*" element={<NotFound/>}/></Routes><Footer/></>}
