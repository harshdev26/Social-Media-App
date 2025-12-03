import React from 'react';
import { Link } from 'react-router-dom';

const Landing = () => (
  <div className="text-center">
    <h1 className="text-4xl font-bold mb-4">Welcome to Social</h1>
    <p className="mb-4">A minimal social feed demo built with React + Node.</p>
    <div className="flex gap-4 justify-center">
      <Link to="/posts" className="bg-blue-600 px-4 py-2 rounded">View Feed</Link>
      <Link to="/register" className="bg-gray-700 px-4 py-2 rounded">Login / Register</Link>
    </div>
  </div>
);

export default Landing;
