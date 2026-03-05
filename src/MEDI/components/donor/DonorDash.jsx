import DonorTopBar from "./DonorTopBar";
import DashboardCard from "./DashboardCard";
import { useNavigate } from "react-router";
import "./DonorDash.css";

const DonorDash = () => {
  const navigate = useNavigate();

  function doNavigate(path) {
    navigate("/" + path);
  }
  function handleLogout() {
    alert("Logged out successfully!");
    // Optionally redirect to login page
    navigate("/Login");
  }

  return (
    <div className="donor-dash-container">
      <div className="donor-dash-main">
        <div className="donor-dash-topbar">
          <DonorTopBar email="donor@example.com" />
        </div>
        <div className="donor-dash-content">
          <div className="donor-dash-cards">
            <DashboardCard 
              title="Profile" 
              description="Create or update your donor profile."
              buttonText="Open Profile"
              buttonColor="btn-blue"
              onClick={() => doNavigate("Profile")} 
            />
            <DashboardCard 
              title="Manage Medicines" 
              description="View, edit or delete the medicines you have uploaded."
              buttonText="Manage Medicines"
              buttonColor="btn-green"
              onClick={() => doNavigate("Manager")} 
            />
            <DashboardCard 
              title="Avail Medicines" 
              description="Add new medicines available for donation."
              buttonText="Avail Medicines"
              buttonColor="btn-purple"
              onClick={() => doNavigate("AvailMed")} 
            />
            <DashboardCard 
              title="Logout" 
              description="End your session and return to login page."
              buttonText="Logout"
              buttonColor="btn-red"
              onClick={() => handleLogout("Logout")} 
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default DonorDash;
