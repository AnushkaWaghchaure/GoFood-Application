import React, {useState, useEffect} from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function Checkout(){
  const [cartItems,setCartItems]=useState([]);
  const nav = useNavigate();

  useEffect(()=>{
    const cart = JSON.parse(localStorage.getItem('cart')||'{}');
    axios.get('http://localhost:8080/api/items').then(r=>{
      const items = r.data.filter(i=>cart[i.id]).map(i=>({...i, qty:cart[i.id]}));
      setCartItems(items);
    })
  },[]);

  function placeOrder(){
    axios.post('http://localhost:8080/api/checkout', { items: cartItems })
      .then(()=>{ alert('Order placed'); localStorage.removeItem('cart'); nav('/'); })
      .catch(e=>{ console.error(e); if (e.response && e.response.status===401) { nav('/login'); } else alert('Failed'); })
  }

  const total = cartItems.reduce((s,i)=>s + i.qty * i.price,0);
  return (
    <div style={{padding:20}}>
      <h2>Checkout</h2>
      <ul>
        {cartItems.map(i=> <li key={i.id}>{i.name} x {i.qty} — ₹{i.qty * i.price}</li>)}
      </ul>
      <h3>Total: ₹{total.toFixed(2)}</h3>
      <button onClick={placeOrder}>Place Order (requires login)</button>
    </div>
  )
}
