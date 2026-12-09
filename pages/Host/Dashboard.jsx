import { Outlet } from "react-router-dom";

export default function Dashboard() {
  return (
    <>
      <div className="host-dashboard-container">
        <div className="host-dashboard-income">
          <h1>Welcome, [name]!</h1>
        </div>
        <div className="host-dashboard-review"></div>
        <div className="host-dashboard-vans"></div>
      </div>
      <Outlet />
    </>
  );
}
