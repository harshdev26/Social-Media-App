import React, { useContext } from 'react';
import { PostsContext } from '../context/PostsContext';
import AddPost from '../components/AddPost';
import PostCard from '../components/PostCard';
import SideBar from '../components/SideBar';

const PostsPage = () => {
  const { posts } = useContext(PostsContext);

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
      <SideBar />
      <div className="md:col-span-2">
        <AddPost />
        {posts.map(p => <PostCard key={p._id} post={p} />)}
      </div>
      <div className="hidden md:block">
        <div className="bg-gray-800 p-4 rounded">Right column - suggestions</div>
      </div>
    </div>
  );
};

export default PostsPage;
