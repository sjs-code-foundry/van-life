import { Outlet } from "react-router-dom";

import PeriodDisplay from "../../components/decoration/PeriodDisplay";

export default function Dashboard() {
  return (
    <>
      <div>
        <div className="host-dashboard-income container-padding">
          <h1>Welcome, [name]!</h1>
          <div className="host-dashboard-bar">
            <PeriodDisplay prefix="Income" />
            <p>Details</p>
          </div>
          <h2>$3300</h2>
        </div>
        <div className="host-dashboard-review container-padding">
          <div className="host-dashboard-bar">
            <div className="host-dashboard-review-left">
              <h2>Review score</h2>
              <div className="host-dashboard-bar host-dashboard-review-star">
                <p>Star SVG</p>
                <p>
                  <span className="bold">5.0</span>/5
                </p>
              </div>
            </div>
            <p>Details</p>
          </div>
        </div>
        <div className="host-dashboard-vans container-padding">
          <div className="host-dashboard-bar">
            <h2>Your listed vans</h2>
            <p>View all</p>
          </div>
          <div className="host-dashboard-vans-list"></div>
        </div>
      </div>
      <Outlet />
    </>
  );
}
