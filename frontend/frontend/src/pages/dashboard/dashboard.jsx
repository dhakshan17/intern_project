  import { useEffect, useState } from "react";
import BASE_URL from "../../services/api";
import "./dashboard.css";

import Sidebar from "../../components/sidebar";
import Header from "../../components/header";

  function Dashboard() {

    const [user, setUser] = useState(null);

    const [counts, setCounts] = useState({
      totalUsers: 0,
      activeUsers: 0,
      inactiveUsers: 0,
      totalAdmins: 0
    });

    useEffect(() => {

      const savedUser = localStorage.getItem("user");

      if (savedUser) {
        setUser(JSON.parse(savedUser));
      }
      fetch(
      "http://localhost:3001/api/auth/dashboard-count",
      {
        headers: {
          authorization: localStorage.getItem("token")
        }
      })
        .then((res) => res.json())
        .then((data) => {

          // If backend returns { data: {...} }
          setCounts(data.data);

        })
        .catch((err) => {
          console.log("Error:", err);
        });

    }, []);

    return (
      <div className="dashboard-container">

        <Sidebar />

        <div className="main-content">

          <Header />

          <div className="header">
            <h1>Dashboard</h1>

            <div className="profile">
              <span>
                Welcome, {user?.name || "Guest"}
              </span>
            </div>
          </div>

          <div className="cards">

            <div className="card">
              <h3>Total Users</h3>
              <p>{counts.totalUsers}</p>
            </div>

            <div className="card">
              <h3>Active Users</h3>
              <p>{counts.activeUsers}</p>
            </div>

            <div className="card">
              <h3>Inactive Users</h3>
              <p>{counts.inactiveUsers}</p>
            </div>

            <div className="card">
              <h3>Total Admins</h3>
              <p>{counts.totalAdmins}</p>
            </div>

          </div>

        </div>

      </div>
    );
  }

  export default Dashboard;
