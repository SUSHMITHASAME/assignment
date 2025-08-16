import React from "react";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import ProfileCard from "./components/ProfileCard";
import StatsCard from "./components/StatsCard";
import LessonsTable from "./components/LessonsTable";
import PerformanceCard from "./components/PerformanceCard";
import ReferCard from "./components/ReferCard";

export default function App() {
  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Topbar />

        <div className="p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="space-y-6">
            <ProfileCard />
            <StatsCard title="Total Active Students" value="30" />
            <StatsCard title="Tutor CSAT Score" value="80%" />
            <StatsCard title="Assignment Completion Rate" value="15%" />
          </div>
          <div>
            <LessonsTable />
          </div>

          <div className="space-y-6">
            <ReferCard />
            <PerformanceCard title="Overall Course Performance" score={7.6} />
            <PerformanceCard title="Overall Student Performance" score={6.6} />
          </div>
        </div>
      </div>
    </div>
  );
}

