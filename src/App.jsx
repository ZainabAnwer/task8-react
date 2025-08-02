import React, { useState } from 'react';
import FeedbackForm from './FeedbackForm';
import FeedbackList from './FeedbackList';
import './index.css';

const App = () => {
  const [feedbacks, setFeedbacks] = useState([]);

  const addFeedback = (user, message) => {
    const newFeedback = {
      id: Date.now(),
      user,
      message,
      likes: 0,
      dislikes: 0
    };
    setFeedbacks([newFeedback, ...feedbacks]);
  };

  const deleteFeedback = (id) => {
    setFeedbacks(feedbacks.filter(fb => fb.id !== id));
  };

  const handleLike = (id) => {
    setFeedbacks(feedbacks.map(fb => 
      fb.id === id ? { ...fb, likes: fb.likes + 1 } : fb
    ));
  };

  const handleDislike = (id) => {
    setFeedbacks(feedbacks.map(fb => 
      fb.id === id ? { ...fb, dislikes: fb.dislikes + 1 } : fb
    ));
  };

  return (
    <div className="app-container">
      <h1>Feedback System</h1>
      <FeedbackForm onAdd={addFeedback} />
      <FeedbackList
        feedbacks={feedbacks}
        onLike={handleLike}
        onDislike={handleDislike}
        onDelete={deleteFeedback}
      />
    </div>
  );
};

export default App;
