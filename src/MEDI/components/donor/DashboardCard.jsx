const DashboardCard = ({ title, description, buttonText, buttonColor, onClick }) => {
  
  return (
    <div className="dashboard-card">
      <h3 className="dashboard-card-title">{title}</h3>
      <p className="dashboard-card-description">{description}</p>
      <button 
        className={`dashboard-card-button ${buttonColor}`}
        onClick={onClick}
      >
        {buttonText}
      </button>
    </div>
  );
};

export default DashboardCard;
