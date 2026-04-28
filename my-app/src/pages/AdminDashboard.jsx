import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { isSessionExpired } from "../utils/session";


export default function AdminDashboard() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [comments, setComments] = useState({});
  const navigate = useNavigate();
  useEffect(() => {
  if (isSessionExpired()) {
    localStorage.clear();
    navigate("/signin");
  }
}, []);

//session expiration
useEffect(() => {
  const interval = setInterval(() => {
    if (isSessionExpired()) {
      alert("Session expired. Please login again.");
      localStorage.clear();
      navigate("/signin");
    }
  }, 60000); // check every 1 min

  return () => clearInterval(interval);
}, []);

//reset timer on user acticity
useEffect(() => {
  const resetTimer = () => {
    localStorage.setItem("loginTime", Date.now());
  };

  window.addEventListener("click", resetTimer);
  window.addEventListener("keydown", resetTimer);

  return () => {
    window.removeEventListener("click", resetTimer);
    window.removeEventListener("keydown", resetTimer);
  };
}, []);
  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("role");
    localStorage.removeItem("token");

    navigate("/signin");
  };

  const fetchReports = async () => {
    try {
      const response = await fetch("http://localhost:8080/api/reports");

      if (!response.ok) {
        throw new Error("Failed to fetch reports");
      }

      const data = await response.json();
      setReports(data);

      const initialComments = {};
      data.forEach((report) => {
        initialComments[report.id] = report.adminComment || "";
      });
      setComments(initialComments);
    } catch (error) {
      console.error("Error fetching reports:", error);
      alert("Could not load reports");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReports();
  }, []);

  const handleCommentChange = (id, value) => {
    setComments((prev) => ({
      ...prev,
      [id]: value
    }));
  };

  const handleUpdateReport = async (id, status, adminComment) => {
    try {
      const response = await fetch(`http://localhost:8080/api/reports/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ status, adminComment })
      });

      if (!response.ok) {
        throw new Error("Failed to update report");
      }

      const updated = await response.json();

      setReports((prev) =>
        prev.map((report) => (report.id === id ? updated : report))
      );
    } catch (error) {
      console.error("Error updating report:", error);
      alert("Could not update report");
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    const currentComment = comments[id] || "";
    await handleUpdateReport(id, newStatus, currentComment);
  };

  const handleSaveComment = async (id, status) => {
    const currentComment = comments[id] || "";
    await handleUpdateReport(id, status || "Pending", currentComment);
  };

  const handleDeleteReport = async (id) => {
    const confirmed = window.confirm("Are you sure you want to delete this report?");
    if (!confirmed) return;

    try {
      const response = await fetch(`http://localhost:8080/api/reports/${id}`, {
        method: "DELETE"
      });

      if (!response.ok) {
        throw new Error("Failed to delete report");
      }

      setReports((prevReports) =>
        prevReports.filter((report) => report.id !== id)
      );
    } catch (error) {
      console.error("Error deleting report:", error);
      alert("Could not delete report");
    }
  };

  return (
    <div className="admin-dashboard">
      <aside className="admin-sidebar">
        <div className="admin-logo">🛡️ VigiVote</div>

        <nav className="admin-menu">
          <p className="active">Overview</p>
          <p>Incidents</p>
          <p>Users</p>
          <p>Settings</p>
        </nav>

        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </aside>

      <div className="admin-main">
        <div className="admin-header">
          <div>
            <h2>System Overview</h2>
            <span className="admin-sub">
              Real-time status of election processes
            </span>
          </div>

          <button className="btn-primary">Export Audit Log</button>
        </div>

        <div className="admin-stats">
          <div className="admin-stat-card highlight">
            <p>ACTIVE ELECTIONS</p>
            <h3>03</h3>
          </div>

          <div className="admin-stat-card">
            <p>INCIDENTS TODAY</p>
            <h3>{reports.length}</h3>
          </div>

          <div className="admin-stat-card">
            <p>VERIFIED REPORTS</p>
            <h3>
              {reports.filter((report) => report.status === "Resolved").length}
            </h3>
          </div>

          <div className="admin-stat-card">
            <p>SYSTEM SECURITY</p>
            <h3>Optimal</h3>
          </div>
        </div>

        <div className="admin-lower">
          <div className="admin-table-card">
            <h3>Live Incident Feed</h3>

            {loading ? (
              <p>Loading reports...</p>
            ) : reports.length === 0 ? (
              <p>No reports found.</p>
            ) : (
              <table>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Title</th>
                    <th>Location</th>
                    <th>Status</th>
                    <th>Admin Comment</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {reports.map((report) => (
                    <tr key={report.id}>
                      <td>REP-{report.id}</td>
                      <td>{report.title}</td>
                      <td>{report.location}</td>
                      <td>
                        <select
                          value={report.status || "Pending"}
                          onChange={(e) =>
                            handleStatusChange(report.id, e.target.value)
                          }
                        >
                          <option value="Pending">Pending</option>
                          <option value="Under Review">Under Review</option>
                          <option value="Resolved">Resolved</option>
                          <option value="Rejected">Rejected</option>
                        </select>
                      </td>

                      <td>
                        <textarea
                          value={comments[report.id] || ""}
                          onChange={(e) =>
                            handleCommentChange(report.id, e.target.value)
                          }
                          placeholder="Enter admin comment"
                          rows="2"
                        />

                        <button
                          className="btn-primary small"
                          onClick={() =>
                            handleSaveComment(report.id, report.status)
                          }
                        >
                          Save
                        </button>
                      </td>

                      <td>
                        <button
                          className="btn-outline small"
                          onClick={() => handleDeleteReport(report.id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>

          <div className="admin-right">
            <div className="admin-card">
              <h4>Security & Logs</h4>
              <p>Firewall alert detected</p>
              <p>Database backup completed</p>
            </div>

            <div className="admin-card">
              <h4>Encrypted Nodes</h4>
              <p>12 / 12 Online</p>
              <p>Sync latency: 14ms</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}