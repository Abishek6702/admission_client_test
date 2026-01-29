import React, { useEffect, useState } from "react";
import { ClipboardList, BookOpen, Users, FileWarning } from "lucide-react";
import bg1 from "../../assets/bg-1.png";
import bg2 from "../../assets/bg-2.png";
import bg3 from "../../assets/bg-3.png";
import bg4 from "../../assets/bg1.png";

const CardDesign = ({ iconBg, icon, title, count, bgImage }) => {
  return (
    <div
      className="w-full md:w-[240px] bg-white rounded-xl p-3 px-4 shadow-md"
      style={{
        backgroundImage: bgImage ? `url(${bgImage})` : "none",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="flex items-center justify-between">
        <div className={`p-2 rounded-full flex items-center justify-center ${iconBg}`}>
          {icon}
        </div>
        <div className="px-2 p-1 rounded-2xl text-xs font-bold bg-white text-[#0b56a4]">
          {new Date().getFullYear()}
        </div>
      </div>

      <div className="mt-2  font-semibold">
        <p className="text-white playfair">{title}</p>
        <p className="font-bold text-lg text-white">{count}</p>
      </div>
    </div>
  );
};

const ApplicationCard = ({ courseType }) => {
  const [stats, setStats] = useState({
    BE: { total: 0, admitted: 0, pending: 0, remark: 0 },
    LATERAL: { total: 0, admitted: 0, pending: 0, remark: 0 },
    ME: { total: 0, admitted: 0, pending: 0, remark: 0 },
  });

  const typeMap = {
    "I Year B.E / B.Tech": "BE",
    "Lateral Entry": "LATERAL",
    "I Year M.E": "ME",
  };

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await fetch(`${import.meta.env.VITE_API_BASE_URL}/api/application/application-card`);
        if (!res.ok) throw new Error("Failed to fetch application stats");

        const data = await res.json();
        setStats(data);

      } catch (err) {
        console.error("Application stats fetch error:", err);
      }
    };

    fetchStats();
  }, []);

  // If a category is selected, show only that category
  const selectedStats = courseType
    ? stats[typeMap[courseType]]
    : {
        total: stats.BE.total + stats.LATERAL.total + stats.ME.total,
        admitted: stats.BE.admitted + stats.LATERAL.admitted + stats.ME.admitted,
        pending: stats.BE.pending + stats.LATERAL.pending + stats.ME.pending,
        remark: stats.BE.remark + stats.LATERAL.remark + stats.ME.remark,
      };

  const cardsData = [
    {
      title: "Total Applications",
      count: selectedStats.total,
      icon: <ClipboardList size={20} className="text-violet-600" />,
      iconBg: "bg-white",
      bg_img: bg1,
    },
    {
      title: "Admitted Applications",
      count: selectedStats.admitted,
      icon: <BookOpen size={20} className="text-green-600" />,
      iconBg: "bg-white",
      bg_img: bg2,
    },
    {
      title: "Pending Applications",
      count: selectedStats.pending,
      icon: <Users size={20} className="text-orange-600" />,
      iconBg: "bg-white",
      bg_img: bg3,
    },
    {
      title: "Remarked Applications",
      count: selectedStats.remark,
      icon: <FileWarning size={20} className="text-[#1c3b57]" />,
      iconBg: "bg-white",
      bg_img: bg4,
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8 md:mt-0">
      {cardsData.map((card, idx) => (
        <CardDesign
          key={idx}
          title={card.title}
          count={card.count}
          icon={card.icon}
          iconBg={card.iconBg}
          bgImage={card.bg_img}
        />
      ))}
    </div>
  );
};

export default ApplicationCard;
