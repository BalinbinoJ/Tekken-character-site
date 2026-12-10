import { useState } from 'react';

function Poll() {
  const [votes, setVotes] = useState({ kazuya: 0, yujiro: 0 });
  const [reviews, setReviews] = useState([]);

  const handleVote = (candidate) => {
    setVotes(prevVotes => ({
      ...prevVotes,
      [candidate]: prevVotes[candidate] + 1
    }));
  };

  return (
    <div>
      <h1>Who will win? 10 Kazuyas, or 1 Yujiro?</h1>
      <button onClick={() => handleVote('kazuya')}>Vote for Kazuya</button>
      <button onClick={() => handleVote('yujiro')}>Vote for Yujiro</button>
      <p>Kazuya: {votes.kazuya} votes</p>
      <p>Yujiro: {votes.yujiro} votes</p>

      <h2>Reviews</h2>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          const review = e.target.review.value;
          if (review) {
            setReviews(prevReviews => [...prevReviews, review]);
            e.target.review.value = '';
          }
        }}
      >
        <input type="text" name="review" placeholder="Write a review" />
        <button type="submit">Submit</button>
      </form>
      <ul>
        {reviews.map((review, index) => (
          <li key={index}>{review}</li>
        ))}
      </ul>
    </div>

  );
}

export default Poll;