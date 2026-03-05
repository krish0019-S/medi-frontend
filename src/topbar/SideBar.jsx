import React, { useState } from "react";
import SideBar from "./SideBar";
import Login from "../MEDI/axios/Login";



const Dashboard = () => {
  const [what, setWhat] = useState("");

  const doSwitch = () => {
    switch (what) {
      case "Login":
        return <Login />;
      case "Todolist":
        return ;
      case "Documents":
        return <Login />;
      case "Settings":
        return ;
      default:
        return ;
    }
  };

  return (
    <div className="flex">
      <SideBar onMenuClick={setWhat} />
      <div className="flex-1 p-6">{doSwitch()}</div>
    </div>
  );
};

export default Dashboard;
