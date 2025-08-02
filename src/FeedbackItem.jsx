import React from 'react';

const FeedbackItem = ({ feedback, onLike, onDislike, onDelete }) => {
  const { id, user, message, likes, dislikes } = feedback;

  return (
    <div className={`feedback-card ${likes > dislikes ? 'liked' : dislikes > likes ? 'disliked' : ''}`}>
      <h3>{user}</h3>
      <p>{message}</p>
      <div className="actions">
        <button onClick={() => onLike(id)}>👍 {likes}</button>
        <button onClick={() => onDislike(id)}>👎 {dislikes}</button>
        <button onClick={() => onDelete(id)}>🗑️ Delete</button>
      </div>
    </div>
  );
};

export default FeedbackItem;
