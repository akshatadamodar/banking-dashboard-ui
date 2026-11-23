import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

function Layout({ children }) {
  return (
    <div style={{ display: "flex" }}>
      <Sidebar />

      <div className="main-content">
        <Navbar />

        <div className="dashboard-container">
          {children}
        </div>
      </div>
    </div>
  );
}

export default Layout;