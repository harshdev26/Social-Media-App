import React, { useState, useContext } from 'react';
import { PostsContext } from '../context/PostsContext';

const AddPost = () => {
  const [text, setText] = useState('');
  const [file, setFile] = useState(null);
  const { createPost } = useContext(PostsContext);

  const submit = async (e) => {
    e.preventDefault();
    const form = new FormData();
    form.append('text', text);
    if (file) form.append('image', file);
    await createPost(form);
    setText('');
    setFile(null);
  };

  return (
    <form onSubmit={submit} className="bg-gray-800 p-4 rounded mb-4">
      <textarea value={text} onChange={e => setText(e.target.value)} placeholder="What's happening?" className="w-full p-2 bg-gray-900 text-white rounded" />
      <div className="flex items-center gap-3 mt-2">
        <input type="file" onChange={e => setFile(e.target.files[0])} />
        <button className="bg-blue-600 px-4 py-1 rounded">Post</button>
      </div>
    </form>
  );
};

export default AddPost;
