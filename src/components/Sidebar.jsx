import React from "react";
import {
  Home, Users, BookOpen, Calendar, FileText, Music,
  CreditCard, Gift, Settings, LogOut
} from "lucide-react";

const menuItems = [
  { icon: <Home size={18} />, label: "Home" },
  { icon: <Users size={18} />, label: "My Students" },
  { icon: <BookOpen size={18} />, label: "My Courses" },
  { icon: <Calendar size={18} />, label: "Calendar" },
  { icon: <FileText size={18} />, label: "Assignment" },
  { icon: <Music size={18} />, label: "Music Library" },
  { icon: <BookOpen size={18} />, label: "Practice Studio" },
  { icon: <CreditCard size={18} />, label: "Payment Summary" },
  { icon: <Gift size={18} />, label: "Refer & Earn" },
  { icon: <Settings size={18} />, label: "Settings" },
];

export default function Sidebar() {
  return (
    <div className="w-64 bg-gradient-to-b from-purple-700 to-purple-900 text-white flex flex-col p-4">
      <h1 className="text-xl font-bold mb-8">UPKRAFT</h1>
      <nav className="flex-1 space-y-3">
        {menuItems.map((item, idx) => (
          <a key={idx} href="#" className="flex items-center space-x-3 hover:bg-purple-600 p-2 rounded-lg">
            {item.icon}
            <span>{item.label}</span>
          </a>
        ))}
      </nav>
      <button className="flex items-center space-x-2 mt-auto hover:bg-purple-600 p-2 rounded-lg">
        <LogOut size={18} /> <span>Logout</span>
      </button>
    </div>
  );
}
