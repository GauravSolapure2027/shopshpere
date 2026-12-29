import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { SlidersHorizontal, Search, X } from 'lucide-react'
import { api } from '../services/api'
import ProductCard from '../components/ProductCard'
export default function Shop() {
 const [params,setParams] = useSearchParams()
 const [products,setProducts] = useState([])
 const [loading,setLoading] = useState(true)
 const [error,setError] = useState('')
 const [query,setQuery] = useState(params.get('search') || '')
 const [category,setCategory] = useState(params.get('category') || 'All')
 const [sort,setSort] = useState('featured')
 useEffect(() => { api.getProducts().then(data=>setProducts((data||[]).filter(p=>p.active!==false))).catch(e=>setError(e.message)).finally(()=>setLoading(false)) },[])
 const categories = ['All',...new Set(products.map(p=>p.category).filter(Boolean))]
 const filtered = useMemo(()=>products.filter(p=>(category==='All'||p.category?.toLowerCase()===category.toLowerCase()) && (`${p.name} ${p.description||''} ${p.category||''}`).toLowerCase().includes(query.toLowerCase())).sort((a,b)=>sort==='low'?a.price-b.price:sort==='high'?b.price-a.price:sort==='name'?a.name.localeCompare(b.name):0),[products,category,query,sort])
 return <main className="page-shell"><div className="container"><div className="page-intro"><span className="eyebrow">THE SHOP / ALL THE GOOD THINGS</span><h1>Find your <em>thing.</em></h1><p>Browse the collection and discover something you'll love.</p></div>
 <div className="shop-toolbar"><div className="category-pills">{categories.map(c=><button key={c} className={category===c?'active':''} onClick={()=>setCategory(c)}>{c}</button>)}</div><div className="shop-controls"><label className="shop-search"><Search size={16}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search products"/></label><label className="sort-select"><SlidersHorizontal size={15}/><select value={sort} onChange={e=>setSort(e.target.value)}><option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option><option value="name">Name: A–Z</option></select></label></div></div>
 <div className="results-line"><span>{filtered.length} products</span>{(query||category!=='All')&&<button onClick={()=>{setQuery('');setCategory('All');setParams({})}}>Clear filters <X size={13}/></button>}</div>
 {error?<div className="notice">Unable to connect to Product Service: {error}</div>:loading?<div className="empty-state">Loading products…</div>:filtered.length?<div className="product-grid">{filtered.map((p,i)=><ProductCard key={p.id} product={p} index={i}/>)}</div>:<div className="empty-state"><h3>No products found</h3><p>Try a different search or category.</p><button className="btn btn-dark" onClick={()=>{setQuery('');setCategory('All')}}>Clear filters</button></div>}
 </div></main>
}
