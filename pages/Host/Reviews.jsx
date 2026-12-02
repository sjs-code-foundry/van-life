import { useState, useRef, useEffect } from "react";

import { useResize, useChartResize } from "../../hooks";
import { getReviews } from "../../api";

import Error from "../../components/Error";
import PeriodDisplay from "../../components/decoration/PeriodDisplay";

export default function Reviews() {
  const [reviews, setReviews] = useState(null);
  console.log(reviews);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const chartContRef = useRef(null);

  const chartDims = useChartResize(chartContRef);
  console.log(chartDims);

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

  function getRating(data) {
    const length = data.length;
    let sumOfRatings = 0;

    for (let i in data) {
      sumOfRatings += data[i].rating;
    }

    return sumOfRatings / length;
  }

  // console.log(getRating(reviews));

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
      <div className="host-rating-container"></div>
      <div className="host-star-chart-container" ref={chartContRef}></div>
      <div className="host-review-list"></div>
    </div>
  );
}
