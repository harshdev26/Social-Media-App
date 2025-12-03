import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const NavBar = () => {
  const { user, logout } = useContext(AuthContext);
  const nav = useNavigate();

  return (
    <nav className="bg-gray-800 py-3">
      <div className="container mx-auto flex justify-between items-center px-4">
        <Link to="/" className="text-white font-bold text-xl">Social</Link>
        <div className="flex items-center gap-3">
          <Link to="/posts" className="text-gray-200">Feed</Link>
          {user ? (
            <>
              <Link to={`/profile/${user.id}`} className="text-gray-200">{user.username}</Link>
              <button onClick={() => { logout(); nav('/'); }} className="text-sm bg-red-600 px-3 py-1 rounded">Logout</button>
            </>
          ) : (
            <Link to="/register" className="text-gray-200">Login / Register</Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
