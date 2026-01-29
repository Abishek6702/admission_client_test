import React, { useState } from "react";
import DashboardCard from "./DashboardCard";
import DashboardBarGraph from "./DashboardBarGraph";
import AdminPieChart from "./AdminPieChart";
import { Plus } from "lucide-react";
import AddSchoolModal from "./AddSchoolModal";
import AddCollegeModal from "./AddCollegeModal";

const Dashboard = () => {
  const [showModal, setShowModal] = useState(false);
  const [showCollegeModal, setShowCollegeModal] = useState(false);

  return (
    <div className="w-full h-full flex flex-col ">
      <div className=" flex  items-center justify-between mb-2 ">
        <p className="text-2xl playfair ">Dashboard</p>
        <div className="flex items-center justify-center gap-4">
          <button
          className="bg-[#0b56a4] text-white  px-4 py-2 rounded-lg flex items-center gap-2 cursor-pointer"
          onClick={() => setShowCollegeModal(true)}
        >
          <Plus /> New College
        </button>
          <button
          className="bg-[#0b56a4] text-white  px-4 py-2 rounded-lg flex items-center gap-2 cursor-pointer"
          onClick={() => setShowModal(true)}
        >
          <Plus /> New School
        </button>
        
        </div>
      </div>
      {/* Cards Section */}
      <div className="card-container  w-full md:h-[25%] mt-10 md:mt-2 ">
        <DashboardCard />
      </div>

      {/* Graphs Section */}
      <div className="graph-container     w-full mt-6   lg:mt-[26px] flex flex-col lg:flex-row items-center gap-4 h-full">
        <div className="w-full lg:w-[70%] h-[full]">
          <DashboardBarGraph />
        </div>

        <div className="  h-[394px] mt-2 md:mt-0 ">
          <AdminPieChart />
        </div>
      </div>

      {showModal && <AddSchoolModal setShowModal={setShowModal}/>}  
      {showCollegeModal && <AddCollegeModal setShowCollegeModal={setShowCollegeModal}/>}  

      
    </div>
  );
};

export default Dashboard;
