import React from 'react';

const UserCard = ({ user }) => {
  return (
    <div style={{ border: '1px solid #ccc', borderRadius: 8, padding: 16 }}>
      <h3 style={{ margin: 0 }}>{user.name}</h3>
      <p style={{ margin: '0.5rem 0' }}><strong>Email:</strong> {user.email}</p>
      <p style={{ margin: 0 }}><strong>Company:</strong> {user.company.name}</p>
    </div>
  );
};

export default UserCard;
