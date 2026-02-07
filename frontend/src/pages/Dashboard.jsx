import { useEffect, useState } from "react";
import API from "../api/axios";
import { Bar, Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  BarElement,
  ArcElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(BarElement, ArcElement, CategoryScale, LinearScale, Tooltip, Legend);

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [analysis, setAnalysis] = useState(null);

  const userId = localStorage.getItem("userId");

  useEffect(() => {
    const fetchData = async () => {
      const statsRes = await API.get(`/records/stats/${userId}`);
      const analysisRes = await API.get(`/records/analysis/${userId}`);
      setStats(statsRes.data);
      setAnalysis(analysisRes.data);
    };
    fetchData();
  }, [userId]);

  if (!stats || !analysis) return <p style={{ color: "white" }}>Loading...</p>;

  const barData = {
    labels: Object.keys(stats.subjectStats),
    datasets: [
      {
        label: "Practice Count",
        data: Object.values(stats.subjectStats),
        backgroundColor: ["#22c55e", "#3b82f6", "#f59e0b"],
      },
    ],
  };

  const pieData = {
    labels: ["Success", "Fail"],
    datasets: [
      {
        data: [stats.success, stats.fail],
        backgroundColor: ["#10b981", "#ef4444"],
      },
    ],
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#0f172a", color: "white" }}>
      
      {/* Sidebar */}
      <div style={styles.sidebar}>
        <h2 style={{ marginBottom: "30px" }}>PrepTrack</h2>

        <button style={styles.navBtn} onClick={() => window.location.href="/dashboard"}>
          📊 Dashboard
        </button>

        <button style={styles.navBtn} onClick={() => window.location.href="/add"}>
          ➕ Add Record
        </button>

        <button style={{ ...styles.navBtn, marginTop: "auto", background:"#ef4444" }}
          onClick={()=>{
            localStorage.removeItem("userId");
            window.location.href="/";
          }}>
          Logout
        </button>
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, padding: "30px" }}>
        <h1>Dashboard</h1>

        {/* Cards */}
        <div style={styles.cardRow}>
          <div style={styles.card}>Total Records <h2>{stats.totalRecords}</h2></div>
          <div style={styles.card}>Success <h2>{stats.success}</h2></div>
          <div style={styles.card}>Fail <h2>{stats.fail}</h2></div>
        </div>

        {/* Charts */}
        <div style={styles.chartRow}>
          <div style={styles.chartBox}>
            <h3>Subject Practice</h3>
            <Bar data={barData} />
          </div>

          <div style={styles.chartBox}>
            <h3>Success vs Fail</h3>
            <Pie data={pieData} />
          </div>
        </div>

        {/* Weakness */}
        <div style={styles.card}>
          <h3>Weakness Analysis</h3>
          <p>Weak Topic: <b>{analysis.weakTopic}</b></p>
          <p>Weak Subject: <b>{analysis.weakSubject}</b></p>
          <p>Suggestion: <b>{analysis.suggestion}</b></p>
        </div>
      </div>
    </div>
  );
}

const styles = {
  sidebar:{
    width:"220px",
    background:"#1e293b",
    padding:"20px",
    display:"flex",
    flexDirection:"column"
  },
  navBtn:{
    padding:"10px",
    marginBottom:"10px",
    background:"#38bdf8",
    border:"none",
    borderRadius:"6px",
    color:"white",
    cursor:"pointer"
  },
  cardRow:{
    display:"flex",
    gap:"20px",
    marginTop:"20px"
  },
  card:{
    flex:1,
    background:"#1e293b",
    padding:"20px",
    borderRadius:"10px",
    marginTop:"20px"
  },
  chartRow:{
    display:"flex",
    gap:"30px",
    marginTop:"30px"
  },
  chartBox:{
    flex:1,
    background:"#1e293b",
    padding:"20px",
    borderRadius:"10px"
  }
};