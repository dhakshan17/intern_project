import { Link } from "react-router-dom";
import "./sidebar.css";

function Sidebar() {

  return (
    <div className="sidebar">

      <h2>Admin Panel</h2>

      <ul>

        <li>
          <Link to="/dashboard">
            🏠 Dashboard
          </Link>
        </li>

        <li>
          <Link to="/users">
            👤 Users
          </Link>
        </li>

        <li >
          <Link to="/products">
          📦 Products
          </Link>
        </li>

        <li>
          <Link to="/reports">
          📊 Reports
          </Link>
        </li>

        <li>
          <Link to="/settings">
          ⚙️ Settings
          </Link>
        </li>

      </ul>

    </div>
  );
}

export default Sidebar;