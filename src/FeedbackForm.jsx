import React, { useState } from 'react';

const FeedbackForm = ({ onAdd }) => {
  const [user, setUser] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (user && message) {
      onAdd(user, message);
      setUser('');
      setMessage('');
    }
  };

  return (
    <form className="feedback-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Your name"
        value={user}
        onChange={(e) => setUser(e.target.value)}
      />
      <textarea
        placeholder="Your feedback"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />
      <button type="submit">Submit Feedback</button>
    </form>
  );
};

export default FeedbackForm;
