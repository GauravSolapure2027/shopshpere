import { Link, NavLink } from 'react-router-dom'
import { Search, ShoppingBag, UserRound, Menu, X, Sparkles } from 'lucide-react'
import { useShop } from '../context/ShopContext'
import { useState } from 'react'
export default function Header() {
  const { cartCount, customer } = useShop()
  const [open, setOpen] = useState(false)
  const [search, setSearch] = useState('')
  const submit = e => { e.preventDefault(); if (search.trim()) location.href = `/shop?search=${encodeURIComponent(search.trim())}`; setOpen(false) }
  return <>
    <div className="announcement"><Sparkles size={13}/> A little something for every kind of you <span> • </span> Free delivery on orders above ₹999</div>
    <header className="header">
      <div className="header-inner container">
        <button className="icon-btn mobile-menu" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? <X/> : <Menu/>}</button>
        <Link to="/" className="brand"><span className="brand-mark">S</span><span>shop<span className="brand-light">sphere</span><small>YOUR EVERYDAY DISCOVERY</small></span></Link>
        <nav className={`nav ${open ? 'nav-open' : ''}`}>
          <NavLink to="/" onClick={() => setOpen(false)}>Home</NavLink>
          <NavLink to="/shop" onClick={() => setOpen(false)}>Shop</NavLink>
          <a href="/shop#categories" onClick={() => setOpen(false)}>Categories</a>
          <NavLink to="/orders" onClick={() => setOpen(false)}>My orders</NavLink>
        </nav>
        <form className="header-search" onSubmit={submit}><Search size={17}/><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search for products..."/><button aria-label="Search">↵</button></form>
        <div className="header-actions">
          <Link to="/account" className="action-link"><UserRound size={20}/><span>{customer?.fullName?.split(' ')[0] || 'Account'}</span></Link>
          <Link to="/cart" className="cart-link"><ShoppingBag size={21}/><span>Cart</span><b>{cartCount}</b></Link>
        </div>
      </div>
    </header>
  </>
}
