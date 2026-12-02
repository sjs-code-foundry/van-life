import { useState, useEffect } from "react";

import { useResize } from "../../hooks";
import { getReviews } from "../../api";

import Error from "../../components/Error";
import PeriodDisplay from "../../components/decoration/PeriodDisplay";

export default function Reviews() {
  const [reviews, setReviews] = useState(null);
  console.log(reviews);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const windowSize = useResize();
  // console.log(windowSize);

  useEffect(() => {
    const controller = new AbortController();

    async function loadReviews() {
      setLoading(true);
      try {
        const data = await getReviews();
        setReviews(data);
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    }

    loadReviews();

    return () => controller.abort();
  }, []);

  if (loading) {
    return (
      <div className="host-reviews-container">
        <h1 aria-live="polite">Loading...</h1>
      </div>
    );
  }

  if (error) {
    return <Error error={error} />;
  }

  return (
    <div className="host-reviews-container">
      <div className="host-reviews-header">
        <h1>Your reviews</h1>
        <PeriodDisplay />
      </div>
      <div className="host-star-chart-container"></div>
      <div className="host-review-list"></div>
    </div>
  );
}
