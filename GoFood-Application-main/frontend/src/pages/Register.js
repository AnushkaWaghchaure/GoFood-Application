import React, {useState} from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function Register(){
  const [username,setUsername]=useState('');
  const [password,setPassword]=useState('');
  const [fullName,setFullName]=useState('');
  const nav = useNavigate();

  function submit(e){
    e.preventDefault();
    axios.post('http://localhost:8080/api/auth/register',{username,password,fullName})
      .then(r=>{ localStorage.setItem('token', r.data.token); nav('/'); })
      .catch(err=>{ alert('Register failed'); console.error(err); });
  }

  return (
    <div style={{padding:20}}>
      <h2>Register</h2>
      <form onSubmit={submit}>
        <div><input value={username} onChange={e=>setUsername(e.target.value)} placeholder='username'/></div>
        <div><input value={fullName} onChange={e=>setFullName(e.target.value)} placeholder='full name'/></div>
        <div><input type='password' value={password} onChange={e=>setPassword(e.target.value)} placeholder='password'/></div>
        <button type='submit'>Register</button>
      </form>
    </div>
  );
}
