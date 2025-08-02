import React from 'react';
import FeedbackItem from './FeedbackItem';

const FeedbackList = ({ feedbacks, onLike, onDislike, onDelete }) => {
  return (
    <div className="feedback-list">
      {feedbacks.map((fb) => (
        <FeedbackItem
          key={fb.id}
          feedback={fb}
          onLike={onLike}
          onDislike={onDislike}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};

export default FeedbackList;
