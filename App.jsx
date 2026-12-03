import React,{useState} from 'react';
import {useSelector} from 'react-redux';
import AboutUs from './AboutUs.jsx';
import ProductList from './ProductList.jsx';
import CartItem from './CartItem.jsx';
import './App.css';
export default function App(){const [page,setPage]=useState('home');const count=useSelector(s=>s.cart.items.reduce((n,i)=>n+i.quantity,0));return page==='home'?<main className="landing"><div className="hero"><h1>Paradise Nursery</h1><p>Where Green Meets Serenity</p><button onClick={()=>setPage('products')}>Get Started</button></div><AboutUs/></main>:<><header><button className="brand" onClick={()=>setPage('home')}>🌿 Paradise Nursery</button><nav><button onClick={()=>setPage('products')}>Plants</button><button onClick={()=>setPage('cart')} aria-label={`Shopping cart, ${count} items`}>🛒 <span>{count}</span></button></nav></header>{page==='products'?<ProductList/>:<CartItem onContinue={()=>setPage('products')}/>}</>}
