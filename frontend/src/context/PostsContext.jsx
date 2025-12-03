import React, { createContext, useState, useEffect, useContext } from 'react';
import API from '../api/api';
import { AuthContext } from './AuthContext';
import { io } from 'socket.io-client';

export const PostsContext = createContext();

export const PostsProvider = ({ children }) => {
  const [posts, setPosts] = useState([]);
  const { token } = useContext(AuthContext);

  useEffect(() => {
    fetchPosts();
    const socket = io(import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000');
    socket.on('newPost', (post) => setPosts(prev => [post, ...prev]));
    return () => socket.disconnect();
  }, []);

  const fetchPosts = async () => {
    const res = await API.get('/posts');
    setPosts(res.data);
  };

  const createPost = async (formData) => {
    const res = await API.post('/posts', formData, { headers: { 'Content-Type': 'multipart/form-data' }});
    setPosts(prev => [res.data, ...prev]);
  };

  const likePost = async (id) => {
    const res = await API.post(`/posts/${id}/like`);
    setPosts(prev => prev.map(p => p._id === id ? res.data : p));
  };

  const commentPost = async (id, text) => {
    const res = await API.post(`/posts/${id}/comment`, { text });
    setPosts(prev => prev.map(p => p._id === id ? res.data : p));
  };

  return (
    <PostsContext.Provider value={{ posts, createPost, likePost, commentPost, fetchPosts }}>
      {children}
    </PostsContext.Provider>
  );
};
