import { useResize } from "../../hooks";

export default function Reviews() {
  const windowSize = useResize();
  // console.log(windowSize);

  return (
    <div className="host-reviews-container">
      <div className="host-reviews-header">
        <h1>Your reviews</h1>
      </div>
      <div className="host-star-chart-container"></div>
      <div className="host-review-list"></div>
    </div>
  );
}
