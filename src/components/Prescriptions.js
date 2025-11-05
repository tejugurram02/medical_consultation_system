import React from "react";
import '../styles/Prescriptions.css';

const Prescriptions = () => {
  return (
    <div className="module-container">
      <h2>Prescriptions</h2>
      <div className="prescriptions-list">
        <div className="prescription-card">
          <div className="prescription-header">
            <h3>Medication: Lisinopril 10mg</h3>
            <span className="prescription-status active">Active</span>
          </div>
          <p><strong>Prescribed by:</strong> Dr. Smith</p>
          <p><strong>Date:</strong> March 15, 2025</p>
          <p><strong>Instructions:</strong> Take one tablet daily with water</p>
          <p><strong>Refills:</strong> 3 remaining</p>
          <div className="prescription-actions">
            <button className="btn btn-secondary">Request Refill</button>
            <button className="btn btn-outline">Print</button>
          </div>
        </div>
        
        <div className="prescription-card">
          <div className="prescription-header">
            <h3>Medication: Ibuprofen 400mg</h3>
            <span className="prescription-status active">Active</span>
          </div>
          <p><strong>Prescribed by:</strong> Dr. Johnson</p>
          <p><strong>Date:</strong> February 10, 2025</p>
          <p><strong>Instructions:</strong> Take as needed for pain, not to exceed 3 tablets per day</p>
          <p><strong>Refills:</strong> 1 remaining</p>
          <div className="prescription-actions">
            <button className="btn btn-secondary">Request Refill</button>
            <button className="btn btn-outline">Print</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Prescriptions;