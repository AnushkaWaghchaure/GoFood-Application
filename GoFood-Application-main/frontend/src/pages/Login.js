import React, {useState} from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function Login(){
  const [username,setUsername]=useState('');
  const [password,setPassword]=useState('');
  const nav = useNavigate();

  function submit(e){
    e.preventDefault();
    axios.post('http://localhost:8080/api/auth/login',{username,password})
      .then(r=>{ localStorage.setItem('token', r.data.token); nav('/'); })
      .catch(err=>{ alert('Login failed'); console.error(err); });
  }

  return (
    <div style={{padding:20}}>
      <h2>Login</h2>
      <form onSubmit={submit}>
        <div><input value={username} onChange={e=>setUsername(e.target.value)} placeholder='username'/></div>
        <div><input type='password' value={password} onChange={e=>setPassword(e.target.value)} placeholder='password'/></div>
        <button type='submit'>Login</button>
      </form>
    </div>
  );
}
