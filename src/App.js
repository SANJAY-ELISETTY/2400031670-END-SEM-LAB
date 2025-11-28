import React from "react";
import "./App.css";

function App() {
  return (
    <div className="app">
      <header className="header">
       <h1>KL University Student Portal - Dashboard</h1>
        <nav className="nav">
          <ul>
            <li><a href="#">Dashboard</a></li>
            <li><a href="#">Profile</a></li>
            <li><a href="#">Attendance</a></li>
            <li><a href="#">Results</a></li>
            <li><a href="#">Notices</a></li>
          </ul>
        </nav>
      </header>

      <main className="main">
        <div className="card">
          <h2>Profile</h2>
          <p>View and update your personal details.</p>
        </div>

        <div className="card">
          <h2>Attendance</h2>
          <p>Track your attendance percentage.</p>
        </div>

        <div className="card">
          <h2>Results</h2>
          <p>Check your semester results.</p>
        </div>

        <div className="card">
          <h2>Notices</h2>
          <p>Latest university announcements.</p>
        </div>
      </main>

      <footer className="footer">
        <p>&copy; 2025 KL University. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default App;
