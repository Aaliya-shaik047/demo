import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addFeedback } from './store';

function App() {
  const [rating, setRating] = useState('');
  const [comment, setComment] = useState('');
  const dispatch = useDispatch();
  const feedbacks = useSelector((state) => state.feedback);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!rating) {
      alert('Please select a rating.');
      return;
    }
    const newFeedback = {
      id: Date.now(),
      rating: parseInt(rating),
      comment: comment.trim() || null,
    };
    dispatch(addFeedback(newFeedback));
    setRating('');
    setComment('');
  };

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1 style={{ textAlign: 'center' }}>Training Session Feedback</h1>
      
      <form onSubmit={handleSubmit} style={{ marginBottom: '20px', padding: '20px', border: '1px solid #ccc', borderRadius: '8px' }}>
        <div style={{ marginBottom: '10px' }}>
          <label htmlFor="rating" style={{ display: 'block', marginBottom: '5px' }}>Rating (1-5):</label>
          <select
            id="rating"
            value={rating}
            onChange={(e) => setRating(e.target.value)}
            style={{ width: '100%', padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
          >
            <option value="">Select a rating</option>
            <option value="1">1 - Poor</option>
            <option value="2">2 - Below Average</option>
            <option value="3">3 - Average</option>
            <option value="4">4 - Good</option>
            <option value="5">5 - Excellent</option>
          </select>
        </div>
        
        <div style={{ marginBottom: '10px' }}>
          <label htmlFor="comment" style={{ display: 'block', marginBottom: '5px' }}>Comments (optional):</label>
          <textarea
            id="comment"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            rows="4"
            style={{ width: '100%', padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
            placeholder="Leave your comments here..."
          />
        </div>
        
        <button type="submit" style={{ padding: '10px 20px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
          Submit Feedback
        </button>
      </form>
      
      <h2>Submitted Feedback</h2>
      {feedbacks.length === 0 ? (
        <p>No feedback submitted yet.</p>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {feedbacks.map((fb) => (
            <li key={fb.id} style={{ marginBottom: '10px', padding: '10px', border: '1px solid #eee', borderRadius: '4px' }}>
              <strong>Rating: {fb.rating}/5</strong>
              {fb.comment && <p>Comment: {fb.comment}</p>}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;