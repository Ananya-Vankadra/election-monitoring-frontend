import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { isSessionExpired } from "../utils/session";


export default function CitizenDashboard() {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    location: "",
    status: ""
  });
  useEffect(() => {
  if (isSessionExpired()) {
    localStorage.clear();
    navigate("/signin");
  }
}, []);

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

  const [showForm, setShowForm] = useState(false);
  const [myReports, setMyReports] = useState([]);
  const navigate = useNavigate();
  const handleLogout = () => {
  localStorage.removeItem("user");
  localStorage.removeItem("role");
  localStorage.removeItem("token");
  navigate("/signin");
};
  const fetchMyReports = async () => {
    const email = localStorage.getItem("userEmail");
    if (!email) return;

    try {
      const response = await fetch(`http://localhost:8080/api/reports/citizen/${email}`);
      if (!response.ok) throw new Error("Failed to load my reports");

      const data = await response.json();
      setMyReports(data);
    } catch (error) {
      console.error("Error loading my reports:", error);
    }
  };

  useEffect(() => {
    fetchMyReports();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };
  
  const handleSubmit = async (e) => {
    e.preventDefault();

    const email = localStorage.getItem("userEmail");

    try {
      const response = await fetch("http://localhost:8080/api/reports", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          ...formData,
          citizenEmail: email,
          adminComment: ""
        })
      });

      if (!response.ok) {
        throw new Error("Failed to submit report");
      }

      await response.json();

      alert("Report submitted successfully");

      setFormData({
        title: "",
        description: "",
        location: "",
        status: ""
      });

      setShowForm(false);
      fetchMyReports();
    } catch (error) {
      console.error("Error submitting report:", error);
      alert("Failed to submit report");
    }
  };

  const handleDeleteAccount = async () => {
    const email = localStorage.getItem("userEmail");

    if (!email) {
      alert("No logged-in user found");
      return;
    }

    const confirmed = window.confirm("Are you sure you want to delete your account?");
    if (!confirmed) return;

    try {
      const response = await fetch(`http://localhost:8080/api/auth/delete/${email}`, {
        method: "DELETE"
      });

      if (!response.ok) {
        throw new Error("Failed to delete account");
      }

      const message = await response.text();
      alert(message);

      localStorage.removeItem("userEmail");
      localStorage.removeItem("userRole");

      navigate("/");
    } catch (error) {
      console.error("Delete failed:", error);
      alert("Could not delete account");
    }
  };

  return (
    <div className="citizen-dashboard">
      <aside className="citizen-sidebar">
        <div className="citizen-logo">🛡️ VigiVote</div>

        <nav className="citizen-menu">
          <p className="active">My Portal</p>
          <p>Polling Map</p>
          <p>Discussion</p>
          <p>Official Docs</p>
        </nav>
      </aside>

      <main className="citizen-main">
        <div className="citizen-header">
          <div>
            <h2>Citizen Portal</h2>
            <span className="citizen-sub">
              Real-time election tracking and community oversight.
            </span>
          </div>

          <div className="citizen-header-actions">
            <button className="btn-outline">How to Report</button>
            <button className="btn-primary">Check My Status</button>
            <button className="btn-outline" onClick={handleDeleteAccount}>
              Delete My Account
            </button>
            <button className="action-btn danger-btn" onClick={handleLogout}>
              Logout
            </button>
          </div>
        </div>

        <div className="citizen-card">
          <div className="timeline-title">
            2024 General Election Timeline
          </div>

          <div className="timeline">
            <div className="t-step done">1</div>
            <div className="t-line active"></div>
            <div className="t-step done">2</div>
            <div className="t-line active"></div>
            <div className="t-step active">3</div>
            <div className="t-line"></div>
            <div className="t-step">4</div>
            <div className="t-line"></div>
            <div className="t-step">5</div>
          </div>
        </div>

        <div className="citizen-lower">
          <div className="citizen-action">
            <span className="badge">CRITICAL ACTION</span>

            <h3>Witnessed an irregularity?</h3>

            <p>
              Submit a verified incident report. Attach photos, GPS
              location, and descriptions to help monitoring teams.
            </p>

            <button
              className="btn-primary"
              onClick={() => setShowForm(!showForm)}
            >
              📷 Report an Issue
            </button>

            <button className="btn-outline small">Log Location</button>

            {showForm && (
              <form className="report-form" onSubmit={handleSubmit}>
                <input
                  type="text"
                  name="title"
                  placeholder="Issue Title"
                  value={formData.title}
                  onChange={handleChange}
                  required
                />

                <textarea
                  name="description"
                  placeholder="Describe the issue"
                  value={formData.description}
                  onChange={handleChange}
                  required
                />

                <input
                  type="text"
                  name="location"
                  placeholder="Location"
                  value={formData.location}
                  onChange={handleChange}
                  required
                />

                <input
                  type="text"
                  name="status"
                  placeholder="Status (optional)"
                  value={formData.status}
                  onChange={handleChange}
                />

                <button type="submit" className="btn-primary">
                  Submit Report
                </button>
                {/* <button className="logout-btn" onClick={handleLogout}>
                    Logout
                </button> */}
              </form>
            )}
          </div>

          <div className="citizen-discussion">
            <h4>Civic Discussion</h4>

            <div className="comment">
              <strong>Sarah Jenkins</strong>
              <p>The wait time is about 15 minutes. Very efficient!</p>
            </div>

            <div className="comment">
              <strong>Marcus Chen</strong>
              <p>Has anyone seen the ID requirements?</p>
            </div>

            <div className="comment">
              <strong>Elena Rodriguez</strong>
              <p>Observer credentials verified at my station.</p>
            </div>
          </div>
        </div>

        <div className="citizen-card">
          <h3>My Submitted Reports</h3>

          {myReports.length === 0 ? (
            <p>No reports submitted yet.</p>
          ) : (
            myReports.map((report) => (
              <div key={report.id} className="update-card">
                <strong>{report.title}</strong>
                <p>{report.description}</p>
                <p><strong>Location:</strong> {report.location}</p>
                <p><strong>Status:</strong> {report.status}</p>
                <p><strong>Admin Comment:</strong> {report.adminComment || "No comment yet"}</p>
              </div>
            ))
          )}
        </div>

        <div className="citizen-updates">
          <h4>Verified Commission Updates</h4>

          <div className="updates-grid">
            <div className="update-card">
              <strong>Polling Station #452 Opening Delay Resolved</strong>
              <p>Station is now fully operational.</p>
            </div>

            <div className="update-card">
              <strong>Voter Turnout Reaches 42%</strong>
              <p>High turnout reported nationwide.</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}