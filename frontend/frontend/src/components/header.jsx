import "./header.css";

function Header() {

  const user =
    JSON.parse(localStorage.getItem("user"));

  return (
    <div className="header">

      <h1>Dashboard</h1>

      <div className="profile">
        <span>
          Welcome, {user?.name || "Guest"}
        </span>
      </div>

    </div>
  );

}

export default Header;