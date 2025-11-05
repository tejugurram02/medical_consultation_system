import React, { useState } from "react";
import '../styles/BookAppointment.css';

const BookAppointment = () => {
  const [formData, setFormData] = useState({
    hospital: "",
    department: "",
    doctor: "",
    date: "",
    time: "",
    reason: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Appointment booked:", formData);
    alert("Appointment booked successfully!");
    setFormData({
      hospital: "",
      department: "",
      doctor: "",
      date: "",
      time: "",
      reason: ""
    });
  };

  return (
    <div className="module-container">
      <h2>Book an Appointment</h2>
      <form onSubmit={handleSubmit} className="appointment-form">
        <div className="form-group">
          <label>Select Hospital:</label>
          <select 
            name="hospital" 
            value={formData.hospital} 
            onChange={handleChange} 
            required
          >
            <option value="">Select Hospital</option>
            <option value="city-general">City General Hospital</option>
            <option value="westside-medical">Westside Medical Center</option>
            <option value="central-healthcare">Central Healthcare</option>
          </select>
        </div>
        
        <div className="form-group">
          <label>Department:</label>
          <select 
            name="department" 
            value={formData.department} 
            onChange={handleChange} 
            required
          >
            <option value="">Select Department</option>
            <option value="cardiology">Cardiology</option>
            <option value="neurology">Neurology</option>
            <option value="orthopedics">Orthopedics</option>
            <option value="pediatrics">Pediatrics</option>
            <option value="gynecology">Gynecology</option>
          </select>
        </div>
        
        <div className="form-group">
          <label>Doctor:</label>
          <select 
            name="doctor" 
            value={formData.doctor} 
            onChange={handleChange} 
            required
          >
            <option value="">Select Doctor</option>
            <option value="dr-smith">Dr. Smith</option>
            <option value="dr-johnson">Dr. Johnson</option>
            <option value="dr-patel">Dr. Patel</option>
            <option value="dr-wong">Dr. Wong</option>
          </select>
        </div>
        
        <div className="form-row">
          <div className="form-group">
            <label>Date:</label>
            <input 
              type="date" 
              name="date" 
              value={formData.date} 
              onChange={handleChange} 
              required 
            />
          </div>
          
          <div className="form-group">
            <label>Time:</label>
            <select 
              name="time" 
              value={formData.time} 
              onChange={handleChange} 
              required
            >
              <option value="">Select Time</option>
              <option value="09:00">09:00 AM</option>
              <option value="10:00">10:00 AM</option>
              <option value="11:00">11:00 AM</option>
              <option value="14:00">02:00 PM</option>
              <option value="15:00">03:00 PM</option>
              <option value="16:00">04:00 PM</option>
            </select>
          </div>
        </div>
        
        <div className="form-group">
          <label>Reason for Visit:</label>
          <textarea 
            name="reason" 
            rows="3" 
            value={formData.reason} 
            onChange={handleChange} 
            placeholder="Briefly describe your symptoms or reason for appointment"
            required
          ></textarea>
        </div>
        
        <button type="submit" className="btn btn-primary">Book Appointment</button>
      </form>
    </div>
  );
};

export default BookAppointment;