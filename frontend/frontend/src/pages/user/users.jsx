import Sidebar from "../../components/sidebar";
import Header from "../../components/header";

import BASE_URL from "../../services/api";


function Users() {
  return (
    <div className="dashboard-container">

      <div className="main-content">
        

        <h1>User Dashboard</h1>

        <div className="cards">
          <div className="card">
            <h3>Total Users</h3>
            <p>150</p>
          </div>

          <div className="card">
            <h3>Active Users</h3>
            <p>120</p>
          </div>

          <div className="card">
            <h3>Inactive Users</h3>
            <p>30</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Users;