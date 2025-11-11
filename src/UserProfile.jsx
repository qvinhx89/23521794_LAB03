import React from 'react';

function UserProfile({ userData }) {
  const { name, email, avatarUrl, imageSize } = userData;
  return (
    <>
      <h2>User Profile</h2>
      <img
        className="profile-avatar"
        src={avatarUrl}
        alt={name}
        width={imageSize}
        height={imageSize}
      />
      <p>Name: {name}</p>
      <p>Email: {email}</p>
    </>
  );
}

export default UserProfile;

