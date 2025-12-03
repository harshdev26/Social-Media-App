import React, { useEffect, useState } from 'react';
import API from '../api/api';
import { useParams } from 'react-router-dom';

const Profile = () => {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  useEffect(() => {
    API.get(`/users/${id}`).then(r => setUser(r.data)).catch(() => {});
  }, [id]);
  if (!user) return <div>Loading...</div>;
  return (
    <div className="bg-gray-800 p-6 rounded max-w-2xl">
      <h2 className="text-2xl">{user.username}</h2>
      <p className="text-gray-400">{user.email}</p>
      <p className="mt-4">{user.bio}</p>
    </div>
  );
};

export default Profile;
