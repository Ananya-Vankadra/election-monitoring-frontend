export default function ObserverPortal() {
  return (
    <div className="observer-dashboard">

      {/* ===== SIDEBAR ===== */}
      <aside className="observer-sidebar">
        <div className="observer-logo">🛡️ VigiVote</div>

        <nav className="observer-menu">
          <p className="active">Submit Report</p>
          <p>Station Map</p>
          <p>My Submissions</p>
          <p>Resources</p>
        </nav>
      </aside>

      {/* ===== MAIN ===== */}
      <main className="observer-main">

        {/* HEADER */}
        <div className="observer-header">
          <div>
            <h2>Station Monitoring & Reporting</h2>
            <span className="observer-sub">
              Submit real-time observations and track incident verification.
            </span>
          </div>

          <div className="observer-header-actions">
            <button className="btn-outline">Observer Manual</button>
            <button className="btn-primary">Mark Shift End</button>
          </div>
        </div>

        {/* ===== STATS ===== */}
        <div className="observer-stats">
          <div className="observer-stat-card">
            <h4>14</h4>
            <p>Total Submissions</p>
          </div>

          <div className="observer-stat-card">
            <h4>09</h4>
            <p>Verified Reports</p>
          </div>

          <div className="observer-stat-card">
            <h4>05</h4>
            <p>Assigned Stations</p>
          </div>

          <div className="observer-stat-card">
            <h4>24m</h4>
            <p>Avg. Response</p>
          </div>
        </div>

        {/* ===== LOWER GRID ===== */}
        <div className="observer-lower">

          {/* MAP */}
          <div className="observer-map-card">
            <h3>Assigned Polling Stations</h3>
            <div className="fake-map">
              Map Preview
            </div>
          </div>

          {/* FORM */}
          <div className="observer-form-card">
            <h3>New Observation Report</h3>

            <label>Polling Station Location</label>
            <select>
              <option>Westside Primary - Room 4</option>
            </select>

            <label>Anomaly Category</label>
            <select>
              <option>Identify issue type</option>
            </select>

            <label>Incident Details</label>
            <textarea placeholder="Provide factual description..." />

            <button className="btn-primary full-btn">
              Submit Official Report
            </button>
          </div>

        </div>

        {/* ===== HISTORY ===== */}
        <div className="observer-history">
          <h3>My Submission History</h3>

          <table>
            <thead>
              <tr>
                <th>Report ID</th>
                <th>Station</th>
                <th>Category</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>REP-9021</td>
                <td>Westside Primary</td>
                <td>Ballot Handling</td>
                <td>Verified</td>
              </tr>

              <tr>
                <td>REP-9045</td>
                <td>Downtown Center</td>
                <td>Equipment Failure</td>
                <td>Under Review</td>
              </tr>
            </tbody>
          </table>
        </div>

      </main>
    </div>
  );
}