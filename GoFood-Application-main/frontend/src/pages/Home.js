import React, {useEffect, useState} from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

axios.interceptors.request.use(cfg => {
  const token = localStorage.getItem('token');
  if (token) cfg.headers.Authorization = 'Bearer ' + token;
  return cfg;
});

export default function Home(){
  const [items,setItems]=useState([]);
  const [cart,setCart]=useState({});
  const nav=useNavigate();

  useEffect(()=>{
    axios.get('http://localhost:8080/api/items')
      .then(r=>setItems(r.data))
      .catch(console.error);
  },[]);

  function addToCart(item){
    setCart(prev=>({ ...prev, [item.id]: (prev[item.id]||0)+1 }))
  }

  function goCheckout(){
    localStorage.setItem('cart', JSON.stringify(cart));
    nav('/checkout');
  }

  return (
    <div style={{padding:20}}>
      <h1>GoFood</h1>
      <div><Link to='/login'>Login</Link> | <Link to='/register'>Register</Link></div>
      <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:16}}>
        {items.map(it=> (
          <div key={it.id} style={{border:'1px solid #ddd',padding:12}}>
            <h3>{it.name}</h3>
            <p>{it.description}</p>
            <p>₹{it.price}</p>
            <button onClick={()=>addToCart(it)}>Add</button>
          </div>
        ))}
      </div>
      <button onClick={goCheckout} style={{marginTop:20}}>Checkout</button>
    </div>
  )
}
