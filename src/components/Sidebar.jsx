import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div className="sidebar">
      <h2>Banking App</h2>

      <ul>
        <li>
          <Link to="/">🏠 Dashboard</Link>
        </li>

        <li>
          <Link to="/accounts">💰 Accounts</Link>
        </li>

        <li>
          <Link to="/transactions">
            🔁 Transactions
          </Link>
        </li>

        <li>
          <Link to="/transfer">
            💸 Transfer
          </Link>
        </li>
      </ul>
    </div>
  );
}

export default Sidebar;