import React from "react";
import "../styles/Home.css";

const Home = () => {
  return (
    <div className="home-container">
      <h1 className="home-header">Welcome to Smart Water Management</h1>
      <div className="home-description">
        <p>Efficient water management is essential for urban sustainability, but current systems face issues like wastage, leakage, outdated monitoring, and uneven distribution. Our Smart Water Management system aims to solve these challenges by leveraging sensors, real-time monitoring, and automation to optimize water usage, detect leaks, and prevent wastage.</p>
        <p>This system ensures that water distribution is optimized based on demand, leaks are detected early, and real-time alerts are sent to both users and authorities to manage water resources efficiently.</p>
      </div>

      <div className="home-section">
        <div>
          <h3>Leak Detection</h3>
          <p>Our sensors detect leaks in pipelines and trigger alerts to reduce water wastage.</p>
        </div>
        <div>
          <h3>Optimized Distribution</h3>
          <p>Water distribution is adjusted in real-time to meet the demand and prevent shortages.</p>
        </div>
        <div>
          <h3>User Tracking</h3>
          <p>Users can track their water consumption and reduce wastage with smart meters.</p>
        </div>
      </div>

      <div className="home-image-container">
        <img src="path_to_your_image.jpg" alt="Water Management" />
      </div>

      <button className="home-button">Learn More</button>
    </div>
  );
};

export default Home;
