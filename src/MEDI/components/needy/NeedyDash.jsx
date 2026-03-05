import NeedyboardCard from "./NeedyCard";
import { useNavigate } from "react-router";
import "./NeedyDash.css";

const NeedyDash = () => {
  const navigate = useNavigate();

  function doNavigate1(what) {
    navigate("/" + what);
  }

  function handleLogout() {
    alert("Logged out successfully!");
    navigate("/Login");
  }

  return (
    <div className="needy-dash-container">
      <div className="needy-dash-main">
        <div className="needy-dash-content">
          <div className="needy-dash-cards">
            <NeedyboardCard
              title="Needy Profile"
              description="Create or update your needy profile information."
              buttonText="Open Profile"
              buttonColor="btn-blue"
              onClick={() => doNavigate1("NeedyProfile")}
            />
            <NeedyboardCard
              title="Search Medicines"
              description="Search and find available medicines for your needs."
              buttonText="Search Medicines"
              buttonColor="btn-green"
              onClick={() => doNavigate1("SearchMedi")}
            />
            <NeedyboardCard
              title="Request Medicine"
              description="Request specific medicines that you need."
              buttonText="Request Medicine"
              buttonColor="btn-purple"
              onClick={() => doNavigate1("RequestMedi")}
            />
            <NeedyboardCard
              title="Logout"
              description="End your session and return to login page."
              buttonText="Logout"
              buttonColor="btn-red"
              onClick={handleLogout}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default NeedyDash;
