import { useEffect, useState } from "react";
import api from "../api";
import { Bar } from "react-chartjs-2";

export default function Dashboard(){
  const [stats,setStats] = useState(null);

  useEffect(()=>{
    api.get("/api/admin/stats").then(res=>setStats(res.data));
  },[]);

  if(!stats) return <p>Loading...</p>;

  return (
    <div className="p-5">
      <h1 className="text-xl font-bold">Dashboard Admin</h1>
      <Bar data={{
        labels: stats.months,
        datasets: [{ label:"Jumlah Event", data: stats.eventsPerMonth }]
      }}/>
    </div>
  );
}
