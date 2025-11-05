import React from "react";
import '../styles/BillingPayments.css';


const BillingPayments = () => {
  return (
    <div className="module-container">
      <h2>Billing & Payments</h2>
      
      <div className="billing-summary">
        <div className="summary-card">
          <h3>Outstanding Balance</h3>
          <p className="balance">$125.00</p>
          <button className="btn btn-primary">Make Payment</button>
        </div>
      </div>
      
      <h3 className="section-title">Recent Transactions</h3>
      <div className="transactions-table">
        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Description</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Mar 15, 2025</td>
              <td>Consultation - Dr. Smith</td>
              <td>$75.00</td>
              <td><span className="status pending">Pending</span></td>
              <td><button className="btn btn-small">Pay Now</button></td>
            </tr>
            <tr>
              <td>Mar 10, 2025</td>
              <td>Laboratory Tests</td>
              <td>$50.00</td>
              <td><span className="status pending">Pending</span></td>
              <td><button className="btn btn-small">Pay Now</button></td>
            </tr>
            <tr>
              <td>Feb 22, 2025</td>
              <td>X-Ray - Chest</td>
              <td>$120.00</td>
              <td><span className="status paid">Paid</span></td>
              <td><button className="btn btn-small btn-outline">Receipt</button></td>
            </tr>
            <tr>
              <td>Feb 10, 2025</td>
              <td>Consultation - Dr. Johnson</td>
              <td>$75.00</td>
              <td><span className="status paid">Paid</span></td>
              <td><button className="btn btn-small btn-outline">Receipt</button></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default BillingPayments;