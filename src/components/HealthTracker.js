import React, { useState } from 'react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const HealthTracker = () => {
  const [activeTab, setActiveTab] = useState('vitals');
  const [showAddModal, setShowAddModal] = useState(false);

  // Mock data for charts
  const bloodPressureData = [
    { date: 'Mon', systolic: 120, diastolic: 80 },
    { date: 'Tue', systolic: 118, diastolic: 78 },
    { date: 'Wed', systolic: 122, diastolic: 82 },
    { date: 'Thu', systolic: 119, diastolic: 79 },
    { date: 'Fri', systolic: 121, diastolic: 81 },
    { date: 'Sat', systolic: 117, diastolic: 77 },
    { date: 'Sun', systolic: 120, diastolic: 80 }
  ];

  const weightData = [
    { week: 'Week 1', weight: 75 },
    { week: 'Week 2', weight: 74.5 },
    { week: 'Week 3', weight: 74.2 },
    { week: 'Week 4', weight: 73.8 }
  ];

  const activityData = [
    { day: 'Mon', steps: 8500, calories: 2200 },
    { day: 'Tue', steps: 10200, calories: 2400 },
    { day: 'Wed', steps: 7800, calories: 2100 },
    { day: 'Thu', steps: 9500, calories: 2300 },
    { day: 'Fri', steps: 11000, calories: 2500 },
    { day: 'Sat', steps: 12500, calories: 2700 },
    { day: 'Sun', steps: 6500, calories: 2000 }
  ];

  const vitalStats = [
    { icon: '❤️', label: 'Heart Rate', value: '72 bpm', status: 'normal', color: '#e74c3c' },
    { icon: '🌡️', label: 'Temperature', value: '98.6°F', status: 'normal', color: '#e67e22' },
    { icon: '💧', label: 'Blood Pressure', value: '120/80', status: 'normal', color: '#3498db' },
    { icon: '😴', label: 'Sleep', value: '7.5 hrs', status: 'good', color: '#9b59b6' }
  ];

  const medicationReminders = [
    { time: '08:00 AM', medication: 'Lisinopril 10mg', taken: true },
    { time: '02:00 PM', medication: 'Vitamin D', taken: true },
    { time: '08:00 PM', medication: 'Lisinopril 10mg', taken: false }
  ];

  return (
    <div style={{
      maxWidth: '1400px',
      margin: '0 auto',
      padding: '20px',
      backgroundColor: '#f5f8fa'
    }}>
      <div style={{
        backgroundColor: 'white',
        borderRadius: '12px',
        padding: '30px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
        marginBottom: '20px'
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '30px'
        }}>
          <div>
            <h2 style={{ 
              fontSize: '28px', 
              color: '#2c3e50',
              marginBottom: '5px',
              fontWeight: '600'
            }}>
              Health Tracking Dashboard
            </h2>
            <p style={{ color: '#7f8c8d', fontSize: '16px' }}>
              Monitor your health metrics and wellness journey
            </p>
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            style={{
              padding: '12px 24px',
              backgroundColor: '#3498db',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              fontWeight: '600',
              fontSize: '16px'
            }}
          >
            + Add Entry
          </button>
        </div>

        {/* Vital Stats Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '20px',
          marginBottom: '30px'
        }}>
          {vitalStats.map((stat, idx) => (
            <div
              key={idx}
              style={{
                padding: '20px',
                backgroundColor: '#f8f9fa',
                borderRadius: '10px',
                border: `2px solid ${stat.color}20`,
                transition: 'transform 0.2s',
                cursor: 'pointer'
              }}
              onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
              onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
            >
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '10px'
              }}>
                <span style={{ fontSize: '32px' }}>{stat.icon}</span>
                <span style={{
                  padding: '4px 12px',
                  backgroundColor: stat.status === 'normal' || stat.status === 'good' ? '#d4edda' : '#fff3cd',
                  color: stat.status === 'normal' || stat.status === 'good' ? '#155724' : '#856404',
                  borderRadius: '12px',
                  fontSize: '12px',
                  fontWeight: '600'
                }}>
                  {stat.status}
                </span>
              </div>
              <div style={{
                fontSize: '14px',
                color: '#7f8c8d',
                marginBottom: '5px'
              }}>
                {stat.label}
              </div>
              <div style={{
                fontSize: '24px',
                fontWeight: '600',
                color: stat.color
              }}>
                {stat.value}
              </div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div style={{
          display: 'flex',
          gap: '10px',
          borderBottom: '2px solid #e1e8ed',
          marginBottom: '30px'
        }}>
          {['vitals', 'activity', 'medications'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={{
                padding: '12px 24px',
                backgroundColor: 'transparent',
                border: 'none',
                borderBottom: activeTab === tab ? '3px solid #3498db' : '3px solid transparent',
                color: activeTab === tab ? '#3498db' : '#7f8c8d',
                fontWeight: activeTab === tab ? '600' : '500',
                fontSize: '16px',
                cursor: 'pointer',
                transition: 'all 0.3s',
                textTransform: 'capitalize'
              }}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Vitals Tab */}
        {activeTab === 'vitals' && (
          <div>
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '30px'
            }}>
              {/* Blood Pressure Chart */}
              <div style={{
                backgroundColor: '#f8f9fa',
                padding: '20px',
                borderRadius: '10px'
              }}>
                <h3 style={{
                  fontSize: '18px',
                  marginBottom: '20px',
                  color: '#2c3e50',
                  fontWeight: '600'
                }}>
                  Blood Pressure Trend
                </h3>
                <ResponsiveContainer width="100%" height={250}>
                  <LineChart data={bloodPressureData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="systolic" stroke="#e74c3c" strokeWidth={2} />
                    <Line type="monotone" dataKey="diastolic" stroke="#3498db" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              {/* Weight Chart */}
              <div style={{
                backgroundColor: '#f8f9fa',
                padding: '20px',
                borderRadius: '10px'
              }}>
                <h3 style={{
                  fontSize: '18px',
                  marginBottom: '20px',
                  color: '#2c3e50',
                  fontWeight: '600'
                }}>
                  Weight Progress
                </h3>
                <ResponsiveContainer width="100%" height={250}>
                  <LineChart data={weightData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="week" />
                    <YAxis domain={[70, 80]} />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="weight" stroke="#2ecc71" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}

        {/* Activity Tab */}
        {activeTab === 'activity' && (
          <div>
            <div style={{
              backgroundColor: '#f8f9fa',
              padding: '20px',
              borderRadius: '10px'
            }}>
              <h3 style={{
                fontSize: '18px',
                marginBottom: '20px',
                color: '#2c3e50',
                fontWeight: '600'
              }}>
                Weekly Activity
              </h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={activityData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="day" />
                  <YAxis yAxisId="left" />
                  <YAxis yAxisId="right" orientation="right" />
                  <Tooltip />
                  <Legend />
                  <Bar yAxisId="left" dataKey="steps" fill="#3498db" />
                  <Bar yAxisId="right" dataKey="calories" fill="#e67e22" />
                </BarChart>
              </ResponsiveContainer>

              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: '15px',
                marginTop: '30px'
              }}>
                <div style={{
                  padding: '15px',
                  backgroundColor: 'white',
                  borderRadius: '8px',
                  textAlign: 'center'
                }}>
                  <div style={{ fontSize: '14px', color: '#7f8c8d', marginBottom: '5px' }}>
                    Avg. Steps
                  </div>
                  <div style={{ fontSize: '24px', fontWeight: '600', color: '#3498db' }}>
                    9,429
                  </div>
                </div>
                <div style={{
                  padding: '15px',
                  backgroundColor: 'white',
                  borderRadius: '8px',
                  textAlign: 'center'
                }}>
                  <div style={{ fontSize: '14px', color: '#7f8c8d', marginBottom: '5px' }}>
                    Avg. Calories
                  </div>
                  <div style={{ fontSize: '24px', fontWeight: '600', color: '#e67e22' }}>
                    2,314
                  </div>
                </div>
                <div style={{
                  padding: '15px',
                  backgroundColor: 'white',
                  borderRadius: '8px',
                  textAlign: 'center'
                }}>
                  <div style={{ fontSize: '14px', color: '#7f8c8d', marginBottom: '5px' }}>
                    Active Days
                  </div>
                  <div style={{ fontSize: '24px', fontWeight: '600', color: '#2ecc71' }}>
                    7/7
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Medications Tab */}
        {activeTab === 'medications' && (
          <div>
            <div style={{
              backgroundColor: '#f8f9fa',
              padding: '20px',
              borderRadius: '10px'
            }}>
              <h3 style={{
                fontSize: '18px',
                marginBottom: '20px',
                color: '#2c3e50',
                fontWeight: '600'
              }}>
                Today's Medication Schedule
              </h3>

              <div style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '15px'
              }}>
                {medicationReminders.map((med, idx) => (
                  <div
                    key={idx}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '20px',
                      backgroundColor: 'white',
                      borderRadius: '8px',
                      border: '2px solid #e1e8ed'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                      <div style={{
                        width: '50px',
                        height: '50px',
                        backgroundColor: med.taken ? '#d4edda' : '#fff3cd',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '24px'
                      }}>
                        {med.taken ? '✓' : '💊'}
                      </div>
                      <div>
                        <div style={{
                          fontSize: '16px',
                          fontWeight: '600',
                          color: '#2c3e50',
                          marginBottom: '4px'
                        }}>
                          {med.medication}
                        </div>
                        <div style={{
                          fontSize: '14px',
                          color: '#7f8c8d'
                        }}>
                          {med.time}
                        </div>
                      </div>
                    </div>
                    <button
                      style={{
                        padding: '10px 20px',
                        backgroundColor: med.taken ? '#ecf0f1' : '#3498db',
                        color: med.taken ? '#7f8c8d' : 'white',
                        border: 'none',
                        borderRadius: '6px',
                        cursor: med.taken ? 'default' : 'pointer',
                        fontWeight: '600'
                      }}
                      disabled={med.taken}
                    >
                      {med.taken ? 'Taken' : 'Mark as Taken'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Add Entry Modal */}
      {showAddModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000
        }}>
          <div style={{
            backgroundColor: 'white',
            borderRadius: '12px',
            padding: '30px',
            maxWidth: '500px',
            width: '90%'
          }}>
            <h3 style={{
              fontSize: '22px',
              marginBottom: '20px',
              color: '#2c3e50'
            }}>
              Add Health Entry
            </h3>
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '15px'
            }}>
              <input
                type="text"
                placeholder="Entry Type (e.g., Blood Pressure)"
                style={{
                  padding: '12px',
                  border: '2px solid #e1e8ed',
                  borderRadius: '8px',
                  fontSize: '16px'
                }}
              />
              <input
                type="text"
                placeholder="Value"
                style={{
                  padding: '12px',
                  border: '2px solid #e1e8ed',
                  borderRadius: '8px',
                  fontSize: '16px'
                }}
              />
              <textarea
                placeholder="Notes (optional)"
                rows="3"
                style={{
                  padding: '12px',
                  border: '2px solid #e1e8ed',
                  borderRadius: '8px',
                  fontSize: '16px',
                  resize: 'vertical'
                }}
              />
            </div>
            <div style={{
              display: 'flex',
              gap: '10px',
              marginTop: '20px'
            }}>
              <button
                onClick={() => setShowAddModal(false)}
                style={{
                  flex: 1,
                  padding: '12px',
                  backgroundColor: '#ecf0f1',
                  color: '#2c3e50',
                  border: 'none',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontWeight: '600'
                }}
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  alert('Entry added!');
                  setShowAddModal(false);
                }}
                style={{
                  flex: 1,
                  padding: '12px',
                  backgroundColor: '#3498db',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontWeight: '600'
                }}
              >
                Add Entry
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HealthTracker;