import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Outlet } from "react-router-dom";

import { getTransactions, getReviews, getVans } from "../../api";

import Error from "../../components/Error";
import PeriodDisplay from "../../components/decoration/PeriodDisplay";
import HostVan from "../../components/HostVan";

export default function Dashboard(props) {
  const [transactions, setTransactions] = useState(null);
  const [reviews, setReviews] = useState(null);
  const [vans, setVans] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadVans() {
      setLoading(true);
      try {
        const transactionData = await getTransactions();
        const reviewData = await getReviews();
        const vanData = await getVans(true);

        setTransactions(transactionData);
        setReviews(reviewData);
        setVans(vanData);
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    }

    loadVans();

    return () => controller.abort();
  }, []);

  function getTotalFromTimePeriod(data) {
    const viewPeriodDays = 30;

    const cutOff = props.today.subtract({ days: viewPeriodDays });

    let total = 0;

    for (let i in data) {
      const dpDate = Temporal.PlainDate.from(data[i].date);

      if (dpDate.since(cutOff).days > 0) {
        total += data[i].amount;
      }
    }

    return total;
  }

  function getRating(data) {
    const filteredData = data.filter((dp) => {
      const dpDate = Temporal.PlainDate.from(dp.date);

      return props.today.since(dpDate).days < 30;
    });

    const length = filteredData.length;
    let sumOfRatings = 0;

    for (let i in filteredData) {
      sumOfRatings += filteredData[i].rating;
    }

    const rating = sumOfRatings / length;

    return rating.toFixed(1);
  }

  function mapVans() {
    if (vans) {
      const vanEls = vans.map((van) => {
        return (
          <HostVan
            key={van.id}
            id={van.id}
            imgUrl={van.imageUrl}
            name={van.name}
            rate={van.price}
            type={van.type}
            dashboard={true}
          ></HostVan>
        );
      });
      return vanEls;
    } else {
      return <p>No vans yet.</p>;
    }
  }

  if (loading) {
    return (
      <div className="host-dashboard-container container-margin">
        <h1 aria-live="polite">Loading...</h1>
      </div>
    );
  }

  if (error) {
    return <Error error={error} />;
  }

  return (
    <>
      <div className="host-dashboard-container">
        <div className="host-dashboard-income container-padding">
          <h1>Welcome, {localStorage.getItem("name")}!</h1>
          <div className="host-dashboard-bar">
            <PeriodDisplay prefix="Income" />
            <Link className="host-dashboard-link" to="income">
              Details
            </Link>
          </div>
          <h2>${transactions ? getTotalFromTimePeriod(transactions) : "0"}</h2>
        </div>
        <div className="host-dashboard-review container-padding">
          <div className="host-dashboard-bar">
            <div className="host-dashboard-review-left">
              <h2>Review score</h2>
              <div className="host-dashboard-bar host-dashboard-review-star">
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
                <p>
                  <span className="bold">
                    {reviews ? getRating(reviews) : "0"}
                  </span>
                  /5
                </p>
              </div>
            </div>
            <Link className="host-dashboard-link" to="reviews">
              Details
            </Link>
          </div>
        </div>
        <div className="host-dashboard-vans container-padding">
          <div className="host-dashboard-bar">
            <h2>Your listed vans</h2>
            <Link className="host-dashboard-link" to="vans">
              View all
            </Link>
          </div>
          <div className="host-dashboard-vans-list">{mapVans()}</div>
        </div>
      </div>
      <Outlet />
    </>
  );
}
