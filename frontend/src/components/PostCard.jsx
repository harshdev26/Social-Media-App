import React, { useContext, useState } from 'react';
import { PostsContext } from '../context/PostsContext';
import { AuthContext } from '../context/AuthContext';

const PostCard = ({ post }) => {
  const { likePost, commentPost } = useContext(PostsContext);
  const { user } = useContext(AuthContext);
  const [comment, setComment] = useState('');

  const submitComment = async (e) => {
    e.preventDefault();
    if (!comment) return;
    await commentPost(post._id, comment);
    setComment('');
  };

  return (
    <div className="bg-gray-800 p-4 rounded mb-4">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-gray-600 rounded-full"></div>
        <div>
          <div className="font-bold">{post.author?.username || 'Unknown'}</div>
          <div className="text-xs text-gray-400">{new Date(post.createdAt).toLocaleString()}</div>
        </div>
      </div>
      <p className="mt-3">{post.text}</p>
      {post.image && <img src={(import.meta.env.VITE_API_URL || 'http://localhost:5000/api').replace('/api','') + post.image} alt="post" className="mt-2 rounded max-h-96 object-cover" />}
      <div className="flex gap-3 mt-3 items-center">
        <button onClick={() => likePost(post._id)} className="bg-blue-600 px-3 py-1 rounded">
          Like ({post.likes?.length || 0})
        </button>
        <div className="text-sm text-gray-400">{post.comments?.length || 0} comments</div>
      </div>

      <div className="mt-3">
        {post.comments?.map(c => (
          <div key={c._id} className="text-sm text-gray-300 border-t pt-2 mt-2">
            <strong>{c.author?.username || 'User'}:</strong> {c.text}
          </div>
        ))}
      </div>

      <form onSubmit={submitComment} className="mt-3 flex gap-2">
        <input value={comment} onChange={e => setComment(e.target.value)} placeholder="Write a comment..." className="flex-1 p-2 bg-gray-900 rounded" />
        <button className="bg-green-600 px-3 py-1 rounded">Comment</button>
      </form>
    </div>
  );
};

export default PostCard;
