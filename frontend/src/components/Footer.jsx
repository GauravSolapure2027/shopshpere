import { Link } from 'react-router-dom'
import { Instagram, Facebook, Mail, ArrowUpRight } from 'lucide-react'
export default function Footer() {
 return <footer className="footer"><div className="container footer-main">
   <div className="footer-brand"><Link to="/" className="brand brand-invert"><span className="brand-mark">S</span><span>shop<span className="brand-light">sphere</span><small>YOUR EVERYDAY DISCOVERY</small></span></Link><p>Good finds. Great feels. A more delightful way to shop the things you love.</p><div className="socials"><a href="#instagram"><Instagram/></a><a href="#facebook"><Facebook/></a><a href="mailto:hello@shopsphere.local"><Mail/></a></div></div>
   <div><h4>Explore</h4><Link to="/shop">All products</Link><Link to="/shop#categories">Categories</Link><Link to="/orders">Track your order</Link></div>
   <div><h4>Help</h4><a href="mailto:support@shopsphere.local">Contact us</a><a href="#shipping">Shipping & returns</a><a href="#faq">FAQs</a></div>
   <div className="newsletter"><h4>Good things in your inbox</h4><p>New arrivals, fresh finds and occasional little surprises.</p><form onSubmit={e => {e.preventDefault(); alert('Thanks for your interest! Newsletter signup will be connected in a future release.')}}><input type="email" required placeholder="Your email address"/><button aria-label="Subscribe"><ArrowUpRight/></button></form></div>
 </div><div className="container footer-bottom"><span>© {new Date().getFullYear()} ShopSphere. Built for curious shoppers.</span><span>Made with care <b>♥</b></span></div></footer>
}
