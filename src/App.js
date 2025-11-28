import React, { useState } from "react";
import "./App.css";

function App() {
  const [activeTab, setActiveTab] = useState("dashboard");

  const renderContent = () => {
    switch (activeTab) {
      case "profile":
        return (
          <section className="section">
            <h2>Student Profile</h2>
            <div className="profile-card">
              <p><strong>Name:</strong> Sanja Elisetty</p>
              <p><strong>Reg. No:</strong> 2200XXXXXX</p>
              <p><strong>Program:</strong> B.Tech – CSE</p>
              <p><strong>Year:</strong> 3rd Year</p>
              <p><strong>Section:</strong> CSE – A</p>
              <p><strong>Email:</strong> sanja@kluniversity.in</p>
            </div>
          </section>
        );

      case "attendance":
        return (
          <section className="section">
            <h2>Attendance Summary</h2>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Subject</th>
                  <th>Attended</th>
                  <th>Total</th>
                  <th>%</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Operating Systems</td>
                  <td>38</td>
                  <td>42</td>
                  <td>90%</td>
                </tr>
                <tr>
                  <td>DBMS</td>
                  <td>35</td>
                  <td>40</td>
                  <td>87%</td>
                </tr>
                <tr>
                  <td>Computer Networks</td>
                  <td>32</td>
                  <td>38</td>
                  <td>84%</td>
                </tr>
                <tr>
                  <td>Java Programming</td>
                  <td>40</td>
                  <td>44</td>
                  <td>91%</td>
                </tr>
              </tbody>
            </table>
          </section>
        );

      case "results":
        return (
          <section className="section">
            <h2>Results – Previous Semester</h2>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Subject</th>
                  <th>Grade</th>
                  <th>Credits</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Data Structures</td>
                  <td>A+</td>
                  <td>4</td>
                </tr>
                <tr>
                  <td>Discrete Mathematics</td>
                  <td>A</td>
                  <td>3</td>
                </tr>
                <tr>
                  <td>Python Programming</td>
                  <td>A+</td>
                  <td>3</td>
                </tr>
                <tr>
                  <td>Environmental Studies</td>
                  <td>B+</td>
                  <td>2</td>
                </tr>
              </tbody>
            </table>
            <p className="info-text"><strong>SGPA:</strong> 8.9 | <strong>CGPA:</strong> 8.7</p>
          </section>
        );

      case "notices":
        return (
          <section className="section">
            <h2>Latest Notices</h2>
            <ul className="notice-list">
              <li>⚠️ Mid-term exams start from 05-12-2025.</li>
              <li>📢 Project review – Phase 2 scheduled on 10-12-2025.</li>
              <li>✅ Last date for fee payment: 15-12-2025.</li>
              <li>🎓 Hackathon registrations open till 01-12-2025.</li>
            </ul>
          </section>
        );

      default:
      case "dashboard":
        return (
          <section className="section">
            <h2>Dashboard Overview</h2>
            <div className="card-grid">
              <div className="card">
                <h3>Attendance</h3>
                <p className="highlight">88%</p>
                <p>Overall attendance this semester.</p>
              </div>
              <div className="card">
                <h3>CGPA</h3>
                <p className="highlight">8.7</p>
                <p>Cumulative performance till now.</p>
              </div>
              <div className="card">
                <h3>Pending Fees</h3>
                <p className="highlight">₹ 0</p>
                <p>All academic fee dues are cleared.</p>
              </div>
              <div className="card">
                <h3>Upcoming Events</h3>
                <p className="highlight">2</p>
                <p>Check notices for more details.</p>
              </div>
            </div>
          </section>
        );
    }
  };

  return (
    <div className="app">
      <header className="header">
        <h1>KL University Student Portal - Dashboard</h1>
        <nav className="nav">
          <ul>
            <li>
              <button
                className={activeTab === "dashboard" ? "nav-btn active" : "nav-btn"}
                onClick={() => setActiveTab("dashboard")}
              >
                Dashboard
              </button>
            </li>
            <li>
              <button
                className={activeTab === "profile" ? "nav-btn active" : "nav-btn"}
                onClick={() => setActiveTab("profile")}
              >
                Profile
              </button>
            </li>
            <li>
              <button
                className={activeTab === "attendance" ? "nav-btn active" : "nav-btn"}
                onClick={() => setActiveTab("attendance")}
              >
                Attendance
              </button>
            </li>
            <li>
              <button
                className={activeTab === "results" ? "nav-btn active" : "nav-btn"}
                onClick={() => setActiveTab("results")}
              >
                Results
              </button>
            </li>
            <li>
              <button
                className={activeTab === "notices" ? "nav-btn active" : "nav-btn"}
                onClick={() => setActiveTab("notices")}
              >
                Notices
              </button>
            </li>
          </ul>
        </nav>
      </header>

      <main className="main">{renderContent()}</main>

      <footer className="footer">
        <p>&copy; 2025 KL University. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default App;
