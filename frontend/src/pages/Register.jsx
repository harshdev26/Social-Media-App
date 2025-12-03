import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Register = () => {
  const [form, setForm] = useState({ username: '', email: '', password: '' });
  const { register, login } = useContext(AuthContext);
  const nav = useNavigate();

  const handle = async (e) => {
    e.preventDefault();
    try {
      await register(form);
      nav('/posts');
    } catch (err) {
      // try login as fallback
      try { await login({ email: form.email, password: form.password }); nav('/posts'); } catch(e2) { alert('Error'); }
    }
  };

  return (
    <form onSubmit={handle} className="max-w-md mx-auto bg-gray-800 p-6 rounded">
      <h2 className="text-2xl mb-4">Register / Login</h2>
      <input className="w-full p-2 mb-2 bg-gray-900 rounded" placeholder="Username" value={form.username} onChange={e => setForm({...form, username: e.target.value})} />
      <input className="w-full p-2 mb-2 bg-gray-900 rounded" placeholder="Email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
      <input type="password" className="w-full p-2 mb-4 bg-gray-900 rounded" placeholder="Password" value={form.password} onChange={e => setForm({...form, password: e.target.value})} />
      <button className="bg-blue-600 px-4 py-2 rounded">Submit</button>
    </form>
  );
};

export default Register;
