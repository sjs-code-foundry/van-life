import { useState, useRef, useEffect } from "react";

import { useResize, useChartResize } from "../../hooks";
import { getReviews } from "../../api";

import Error from "../../components/Error";
import PeriodDisplay from "../../components/decoration/PeriodDisplay";
import RatingsChart from "../../components/data/RatingsChart";
import StarDisplay from "../../components/data/StarDisplay";

export default function Reviews() {
  const [reviews, setReviews] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const chartContRef = useRef(null);

  const chartDims = useChartResize(chartContRef);

  const dataPoints = getDatapoints(reviews);
  const today = Temporal.PlainDate.from("2022-12-09"); // Move up to app level for one source of truth

  useEffect(() => {
    const controller = new AbortController();

    async function loadReviews() {
      setLoading(true);
      try {
        const data = await getReviews();

        // const filteredData = data.map((dataPoint) => {
        //   const dpDate = Temporal.PlainDate.from(dataPoint.date);

        //   console.log(today.since(dpDate).days);

        //   if (today.since(dpDate).days < 30) {
        //     return dataPoint;
        //   }
        // });

        const filteredData = data.filter((dp) => {
          const dpDate = Temporal.PlainDate.from(dp.date);

          return today.since(dpDate).days < 30;
        });

        setReviews(filteredData);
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

  function mapReviews(data) {
    if (data) {
      let sortedData = data.sort(function (a, b) {
        const keyA = Temporal.PlainDate.from(a.date);
        const keyB = Temporal.PlainDate.from(b.date);

        // Compare the two dates
        if (keyA.since(keyB).days > 0) return -1;
        if (keyA.since(keyB).days < 0) return 1;
        return 0;
      });

      const reviewEls = sortedData.map((review, index) => {
        return (
          <div key={index}>
            {/* <p>Stars go here: {review.rating}</p>*/}
            <StarDisplay rating={review.rating} />
            <div className="host-review-list-name-line">
              <p className="host-review-list-name-line-name">{review.name}</p>
              <p className="host-review-list-name-line-date">
                {Temporal.PlainDate.from(review.date).toLocaleString("en-us", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </p>
            </div>
            <p className="host-review-list-text">{review.text}</p>
            <hr className="host-review-list-divider"></hr>
          </div>
        );
      });
      return reviewEls;
    } else {
      return <p>No reviews yet.</p>;
    }
  }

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
      <div className="host-rating-container">
        <h1>{dataPoints.rating > 0 ? dataPoints.rating.toFixed(1) : 0}</h1>
        <svg
          width="21"
          height="18"
          viewBox="0 0 21 18"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M9.0815 0.720611C9.42822 -0.24021 10.7871 -0.240211 11.1338 0.72061L12.8398 5.44819C12.9958 5.88062 13.4062 6.16881 13.8659 6.16881H19.1224C20.2067 6.16881 20.627 7.57906 19.7196 8.17264L15.6707 10.8213C15.2477 11.0981 15.0702 11.6291 15.2418 12.1046L16.8335 16.5153C17.189 17.5006 16.0867 18.372 15.2101 17.7986L10.7049 14.8513C10.3421 14.614 9.87321 14.614 9.51043 14.8513L5.00516 17.7985C4.12861 18.372 3.02627 17.5006 3.38181 16.5153L4.97349 12.1046C5.14506 11.6291 4.96755 11.0981 4.54456 10.8213L0.495669 8.17264C-0.411689 7.57906 0.00861788 6.16881 1.09288 6.16881H6.34936C6.80908 6.16881 7.21946 5.88062 7.3755 5.44819L9.0815 0.720611Z"
            fill="#FF8C38"
          />
        </svg>

        <p>overall rating</p>
      </div>
      <div className="host-star-chart-container" ref={chartContRef}>
        {chartDims && (
          <RatingsChart
            width={chartDims.width}
            height={chartDims.height}
            data={dataPoints.columns}
          />
        )}
      </div>
      <h2>Reviews ({reviews ? reviews.length : 0})</h2>
      <div className="host-review-list">{mapReviews(reviews)}</div>
    </div>
  );
}
