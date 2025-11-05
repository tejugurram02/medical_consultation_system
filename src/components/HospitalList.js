import React from "react";
import '../styles/HospitalList.css';


const HospitalList = () => {
  // Sample data - in a real app, this would come from an API
  const hospitals = [
    {
      id: 1,
      name: "City General Hospital",
      address: "123 Health Avenue, Downtown",
      specialties: ["Cardiology", "Neurology", "Pediatrics"],
      rating: 4.5
    },
    {
      id: 2,
      name: "Westside Medical Center",
      address: "456 Medical Drive, Westside",
      specialties: ["Orthopedics", "Gynecology", "Oncology"],
      rating: 4.2
    },
    {
      id: 3,
      name: "Central Healthcare",
      address: "789 Central Blvd, Midtown",
      specialties: ["Dermatology", "Ophthalmology", "Psychiatry"],
      rating: 4.7
    }
  ];

  return (
    <div className="module-container">
      <h2>Hospitals Near You</h2>
      <div className="hospital-list">
        {hospitals.map(hospital => (
          <div key={hospital.id} className="hospital-card">
            <h3>{hospital.name}</h3>
            <p><strong>Address:</strong> {hospital.address}</p>
            <p><strong>Specialties:</strong> {hospital.specialties.join(", ")}</p>
            <div className="hospital-rating">
              <span>Rating: {hospital.rating}/5</span>
              <div className="star-rating">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className={i < Math.floor(hospital.rating) ? "star filled" : "star"}>★</span>
                ))}
              </div>
            </div>
            <button className="btn btn-primary">View Details</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HospitalList;