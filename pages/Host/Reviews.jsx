import { useState, useRef, useEffect } from "react";

import { useResize, useChartResize } from "../../hooks";
import { getReviews } from "../../api";

import Error from "../../components/Error";
import PeriodDisplay from "../../components/decoration/PeriodDisplay";
import RatingsChart from "../../components/data/RatingsChart";

export default function Reviews() {
  const [reviews, setReviews] = useState(null);
  console.log(reviews);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const chartContRef = useRef(null);

  const chartDims = useChartResize(chartContRef);
  // console.log(chartDims);

  const dataPoints = getDatapoints(reviews);
  // console.log(dataPoints);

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

  function getDatapoints(data) {
    console.log(data);
    if (data) {
      function getRating() {
        const length = data.length;
        let sumOfRatings = 0;

        for (let i in data) {
          sumOfRatings += data[i].rating;
        }

        return sumOfRatings / length;
      }

      function getRatingColumns() {
        let ratingColumns = [
          { rating: "5 Stars", value: 0 },
          { rating: "4 Stars", value: 0 },
          { rating: "3 Stars", value: 0 },
          { rating: "2 Stars", value: 0 },
          { rating: "1 Star", value: 0 },
        ];

        for (let i in data) {
          switch (data[i].rating) {
            case 5:
              ratingColumns[0].value += 1;
              break;
            case 4:
              ratingColumns[1].value += 1;
              break;
            case 3:
              ratingColumns[2].value += 1;
              break;
            case 2:
              ratingColumns[3].value += 1;
              break;
            case 1:
              ratingColumns[4].value += 1;
              break;
          }
        }

        return ratingColumns;
      }
      return { rating: getRating(), columns: getRatingColumns() };
    } else {
      return { rating: null, columns: null };
    }
  }

  // console.log(getRating(reviews));

  // console.log(getRatingColumns(reviews));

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
      <div className="host-star-chart-container" ref={chartContRef}>
        <RatingsChart data={dataPoints.columns} />
      </div>
      <div className="host-review-list"></div>
    </div>
  );
}
