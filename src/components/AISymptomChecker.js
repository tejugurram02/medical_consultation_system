import React, { useState } from 'react';

const AISymptomChecker = () => {
  const [step, setStep] = useState(1);
  const [symptoms, setSymptoms] = useState([]);
  const [symptomInput, setSymptomInput] = useState('');
  const [age, setAge] = useState('');
  const [gender, setGender] = useState('');
  const [duration, setDuration] = useState('');
  const [severity, setSeverity] = useState('');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);

  const commonSymptoms = [
    'Headache', 'Fever', 'Cough', 'Fatigue', 'Nausea',
    'Chest Pain', 'Shortness of Breath', 'Dizziness',
    'Sore Throat', 'Body Aches', 'Runny Nose', 'Congestion'
  ];

  const addSymptom = (symptom) => {
    if (!symptoms.includes(symptom)) {
      setSymptoms([...symptoms, symptom]);
    }
  };

  const removeSymptom = (symptom) => {
    setSymptoms(symptoms.filter(s => s !== symptom));
  };

  const addCustomSymptom = () => {
    if (symptomInput.trim() && !symptoms.includes(symptomInput.trim())) {
      setSymptoms([...symptoms, symptomInput.trim()]);
      setSymptomInput('');
    }
  };

  const analyzeSymptoms = () => {
    setLoading(true);
    
    // Simulate AI analysis
    setTimeout(() => {
      const mockResults = {
        possibleConditions: [
          {
            name: 'Common Cold',
            probability: 75,
            description: 'A viral infection of the upper respiratory tract',
            recommendations: [
              'Get plenty of rest',
              'Stay hydrated',
              'Use over-the-counter cold medications',
              'Monitor symptoms for 7-10 days'
            ]
          },
          {
            name: 'Seasonal Allergies',
            probability: 45,
            description: 'Allergic reaction to environmental triggers',
            recommendations: [
              'Consider antihistamines',
              'Avoid known allergens',
              'Use nasal sprays if needed',
              'Consult an allergist if symptoms persist'
            ]
          },
          {
            name: 'Viral Infection',
            probability: 35,
            description: 'General viral illness affecting the body',
            recommendations: [
              'Rest and recuperate',
              'Stay hydrated',
              'Monitor temperature',
              'Seek medical attention if symptoms worsen'
            ]
          }
        ],
        urgency: symptoms.some(s => s.toLowerCase().includes('chest pain') || 
                                   s.toLowerCase().includes('breath')) ? 'high' : 'moderate',
        disclaimer: 'This is an AI-powered assessment and should not replace professional medical advice.'
      };
      
      setResults(mockResults);
      setLoading(false);
      setStep(4);
    }, 2000);
  };

  const reset = () => {
    setStep(1);
    setSymptoms([]);
    setSymptomInput('');
    setAge('');
    setGender('');
    setDuration('');
    setSeverity('');
    setResults(null);
  };

  return (
    <div style={{
      maxWidth: '900px',
      margin: '0 auto',
      padding: '20px'
    }}>
      <div style={{
        backgroundColor: 'white',
        borderRadius: '12px',
        padding: '40px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
      }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <div style={{
            width: '80px',
            height: '80px',
            backgroundColor: '#e3f2fd',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 20px',
            fontSize: '40px'
          }}>
            🤖
          </div>
          <h2 style={{ 
            fontSize: '32px', 
            color: '#2c3e50',
            marginBottom: '10px',
            fontWeight: '600'
          }}>
            AI Symptom Checker
          </h2>
          <p style={{ color: '#7f8c8d', fontSize: '16px' }}>
            Get AI-powered insights about your symptoms
          </p>
        </div>

        {/* Progress Bar */}
        {step < 4 && (
          <div style={{ marginBottom: '40px' }}>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              marginBottom: '10px'
            }}>
              {[1, 2, 3].map(num => (
                <div key={num} style={{
                  flex: 1,
                  textAlign: 'center',
                  color: step >= num ? '#3498db' : '#bdc3c7',
                  fontWeight: step === num ? '600' : '400'
                }}>
                  Step {num}
                </div>
              ))}
            </div>
            <div style={{
              height: '6px',
              backgroundColor: '#ecf0f1',
              borderRadius: '3px',
              overflow: 'hidden'
            }}>
              <div style={{
                height: '100%',
                width: `${(step / 3) * 100}%`,
                backgroundColor: '#3498db',
                transition: 'width 0.3s'
              }}></div>
            </div>
          </div>
        )}

        {/* Step 1: Symptoms */}
        {step === 1 && (
          <div>
            <h3 style={{ 
              fontSize: '22px', 
              marginBottom: '20px',
              color: '#2c3e50'
            }}>
              What symptoms are you experiencing?
            </h3>
            
            <div style={{ marginBottom: '20px' }}>
              <div style={{
                display: 'flex',
                gap: '10px',
                marginBottom: '15px'
              }}>
                <input
                  type="text"
                  value={symptomInput}
                  onChange={(e) => setSymptomInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && addCustomSymptom()}
                  placeholder="Type a custom symptom..."
                  style={{
                    flex: 1,
                    padding: '12px',
                    border: '2px solid #e1e8ed',
                    borderRadius: '8px',
                    fontSize: '16px',
                    outline: 'none'
                  }}
                />
                <button
                  onClick={addCustomSymptom}
                  style={{
                    padding: '12px 24px',
                    backgroundColor: '#3498db',
                    color: 'white',
                    border: 'none',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontWeight: '600'
                  }}
                >
                  Add
                </button>
              </div>

              <div style={{ marginBottom: '15px', color: '#7f8c8d' }}>
                Or select from common symptoms:
              </div>

              <div style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '10px',
                marginBottom: '20px'
              }}>
                {commonSymptoms.map(symptom => (
                  <button
                    key={symptom}
                    onClick={() => addSymptom(symptom)}
                    disabled={symptoms.includes(symptom)}
                    style={{
                      padding: '10px 20px',
                      backgroundColor: symptoms.includes(symptom) ? '#e1e8ed' : 'white',
                      border: '2px solid #e1e8ed',
                      borderRadius: '20px',
                      cursor: symptoms.includes(symptom) ? 'default' : 'pointer',
                      fontWeight: '500',
                      transition: 'all 0.3s'
                    }}
                  >
                    {symptom}
                  </button>
                ))}
              </div>

              {symptoms.length > 0 && (
                <div>
                  <div style={{ 
                    fontWeight: '600', 
                    marginBottom: '10px',
                    color: '#2c3e50'
                  }}>
                    Selected Symptoms:
                  </div>
                  <div style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '10px'
                  }}>
                    {symptoms.map(symptom => (
                      <div
                        key={symptom}
                        style={{
                          padding: '8px 16px',
                          backgroundColor: '#3498db',
                          color: 'white',
                          borderRadius: '20px',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px',
                          fontWeight: '500'
                        }}
                      >
                        {symptom}
                        <button
                          onClick={() => removeSymptom(symptom)}
                          style={{
                            background: 'none',
                            border: 'none',
                            color: 'white',
                            cursor: 'pointer',
                            fontSize: '18px',
                            padding: 0,
                            lineHeight: 1
                          }}
                        >
                          ×
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <button
              onClick={() => setStep(2)}
              disabled={symptoms.length === 0}
              style={{
                width: '100%',
                padding: '15px',
                backgroundColor: symptoms.length === 0 ? '#bdc3c7' : '#2ecc71',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                fontSize: '18px',
                fontWeight: '600',
                cursor: symptoms.length === 0 ? 'not-allowed' : 'pointer'
              }}
            >
              Continue
            </button>
          </div>
        )}

        {/* Step 2: Personal Information */}
        {step === 2 && (
          <div>
            <h3 style={{ 
              fontSize: '22px', 
              marginBottom: '20px',
              color: '#2c3e50'
            }}>
              Tell us about yourself
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div>
                <label style={{ 
                  display: 'block', 
                  marginBottom: '8px',
                  fontWeight: '500',
                  color: '#2c3e50'
                }}>
                  Age
                </label>
                <input
                  type="number"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  placeholder="Enter your age"
                  style={{
                    width: '100%',
                    padding: '12px',
                    border: '2px solid #e1e8ed',
                    borderRadius: '8px',
                    fontSize: '16px',
                    outline: 'none'
                  }}
                />
              </div>

              <div>
                <label style={{ 
                  display: 'block', 
                  marginBottom: '8px',
                  fontWeight: '500',
                  color: '#2c3e50'
                }}>
                  Gender
                </label>
                <select
                  value={gender}
                  onChange={(e) => setGender(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '12px',
                    border: '2px solid #e1e8ed',
                    borderRadius: '8px',
                    fontSize: '16px',
                    outline: 'none'
                  }}
                >
                  <option value="">Select gender</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>

            <div style={{ 
              display: 'flex', 
              gap: '10px', 
              marginTop: '30px' 
            }}>
              <button
                onClick={() => setStep(1)}
                style={{
                  flex: 1,
                  padding: '15px',
                  backgroundColor: '#ecf0f1',
                  color: '#2c3e50',
                  border: 'none',
                  borderRadius: '8px',
                  fontSize: '18px',
                  fontWeight: '600',
                  cursor: 'pointer'
                }}
              >
                Back
              </button>
              <button
                onClick={() => setStep(3)}
                disabled={!age || !gender}
                style={{
                  flex: 1,
                  padding: '15px',
                  backgroundColor: (!age || !gender) ? '#bdc3c7' : '#2ecc71',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  fontSize: '18px',
                  fontWeight: '600',
                  cursor: (!age || !gender) ? 'not-allowed' : 'pointer'
                }}
              >
                Continue
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Symptom Details */}
        {step === 3 && (
          <div>
            <h3 style={{ 
              fontSize: '22px', 
              marginBottom: '20px',
              color: '#2c3e50'
            }}>
              Symptom Details
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div>
                <label style={{ 
                  display: 'block', 
                  marginBottom: '8px',
                  fontWeight: '500',
                  color: '#2c3e50'
                }}>
                  How long have you had these symptoms?
                </label>
                <select
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '12px',
                    border: '2px solid #e1e8ed',
                    borderRadius: '8px',
                    fontSize: '16px',
                    outline: 'none'
                  }}
                >
                  <option value="">Select duration</option>
                  <option value="less-than-day">Less than a day</option>
                  <option value="1-3-days">1-3 days</option>
                  <option value="4-7-days">4-7 days</option>
                  <option value="1-2-weeks">1-2 weeks</option>
                  <option value="more-than-2-weeks">More than 2 weeks</option>
                </select>
              </div>

              <div>
                <label style={{ 
                  display: 'block', 
                  marginBottom: '8px',
                  fontWeight: '500',
                  color: '#2c3e50'
                }}>
                  Rate your symptom severity
                </label>
                <div style={{
                  display: 'flex',
                  gap: '10px',
                  marginTop: '10px'
                }}>
                  {['Mild', 'Moderate', 'Severe'].map(level => (
                    <button
                      key={level}
                      onClick={() => setSeverity(level)}
                      style={{
                        flex: 1,
                        padding: '15px',
                        backgroundColor: severity === level ? '#3498db' : 'white',
                        color: severity === level ? 'white' : '#2c3e50',
                        border: '2px solid #e1e8ed',
                        borderRadius: '8px',
                        cursor: 'pointer',
                        fontWeight: '600',
                        transition: 'all 0.3s'
                      }}
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div style={{ 
              display: 'flex', 
              gap: '10px', 
              marginTop: '30px' 
            }}>
              <button
                onClick={() => setStep(2)}
                style={{
                  flex: 1,
                  padding: '15px',
                  backgroundColor: '#ecf0f1',
                  color: '#2c3e50',
                  border: 'none',
                  borderRadius: '8px',
                  fontSize: '18px',
                  fontWeight: '600',
                  cursor: 'pointer'
                }}
              >
                Back
              </button>
              <button
                onClick={analyzeSymptoms}
                disabled={!duration || !severity}
                style={{
                  flex: 1,
                  padding: '15px',
                  backgroundColor: (!duration || !severity) ? '#bdc3c7' : '#2ecc71',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  fontSize: '18px',
                  fontWeight: '600',
                  cursor: (!duration || !severity) ? 'not-allowed' : 'pointer'
                }}
              >
                Analyze Symptoms
              </button>
            </div>
          </div>
        )}

        {/* Step 4: Results */}
        {step === 4 && !loading && results && (
          <div>
            <h3 style={{ 
              fontSize: '22px', 
              marginBottom: '20px',
              color: '#2c3e50'
            }}>
              Analysis Results
            </h3>

            {/* Urgency Alert */}
            {results.urgency === 'high' && (
              <div style={{
                padding: '15px',
                backgroundColor: '#fee',
                border: '2px solid #e74c3c',
                borderRadius: '8px',
                marginBottom: '20px',
                display: 'flex',
                alignItems: 'center',
                gap: '10px'
              }}>
                <span style={{ fontSize: '24px' }}>⚠️</span>
                <div>
                  <div style={{ fontWeight: '600', color: '#e74c3c' }}>
                    High Urgency
                  </div>
                  <div style={{ fontSize: '14px', color: '#c0392b' }}>
                    Based on your symptoms, we recommend seeking immediate medical attention.
                  </div>
                </div>
              </div>
            )}

            {/* Possible Conditions */}
            <div style={{ marginBottom: '30px' }}>
              <h4 style={{ 
                fontSize: '18px', 
                marginBottom: '15px',
                color: '#2c3e50'
              }}>
                Possible Conditions
              </h4>

              {results.possibleConditions.map((condition, idx) => (
                <div
                  key={idx}
                  style={{
                    backgroundColor: '#f8f9fa',
                    padding: '20px',
                    borderRadius: '8px',
                    marginBottom: '15px',
                    border: '1px solid #e1e8ed'
                  }}
                >
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '10px'
                  }}>
                    <h5 style={{ 
                      fontSize: '18px',
                      color: '#2c3e50',
                      margin: 0
                    }}>
                      {condition.name}
                    </h5>
                    <div style={{
                      backgroundColor: condition.probability > 60 ? '#2ecc71' : 
                                     condition.probability > 40 ? '#f39c12' : '#e74c3c',
                      color: 'white',
                      padding: '5px 15px',
                      borderRadius: '20px',
                      fontSize: '14px',
                      fontWeight: '600'
                    }}>
                      {condition.probability}% match
                    </div>
                  </div>

                  <p style={{ 
                    color: '#7f8c8d',
                    marginBottom: '15px',
                    fontSize: '14px'
                  }}>
                    {condition.description}
                  </p>

                  <div style={{ 
                    fontWeight: '600',
                    marginBottom: '10px',
                    color: '#2c3e50',
                    fontSize: '15px'
                  }}>
                    Recommendations:
                  </div>
                  <ul style={{
                    margin: 0,
                    paddingLeft: '20px',
                    color: '#555'
                  }}>
                    {condition.recommendations.map((rec, i) => (
                      <li key={i} style={{ marginBottom: '5px' }}>
                        {rec}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Disclaimer */}
            <div style={{
              padding: '15px',
              backgroundColor: '#fff3cd',
              border: '1px solid #ffc107',
              borderRadius: '8px',
              marginBottom: '20px'
            }}>
              <div style={{ 
                fontWeight: '600',
                color: '#856404',
                marginBottom: '5px'
              }}>
                Important Disclaimer
              </div>
              <div style={{ 
                fontSize: '14px',
                color: '#856404'
              }}>
                {results.disclaimer} Always consult with a healthcare professional for proper diagnosis and treatment.
              </div>
            </div>

            {/* Action Buttons */}
            <div style={{
              display: 'flex',
              gap: '10px'
            }}>
              <button
                onClick={reset}
                style={{
                  flex: 1,
                  padding: '15px',
                  backgroundColor: '#ecf0f1',
                  color: '#2c3e50',
                  border: 'none',
                  borderRadius: '8px',
                  fontSize: '18px',
                  fontWeight: '600',
                  cursor: 'pointer'
                }}
              >
                New Assessment
              </button>
              <button
                onClick={() => alert('Booking appointment...')}
                style={{
                  flex: 1,
                  padding: '15px',
                  backgroundColor: '#3498db',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  fontSize: '18px',
                  fontWeight: '600',
                  cursor: 'pointer'
                }}
              >
                Book Appointment
              </button>
            </div>
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div style={{ textAlign: 'center', padding: '60px 0' }}>
            <div style={{
              width: '60px',
              height: '60px',
              border: '4px solid #e1e8ed',
              borderTop: '4px solid #3498db',
              borderRadius: '50%',
              margin: '0 auto 20px',
              animation: 'spin 1s linear infinite'
            }}></div>
            <p style={{ 
              fontSize: '18px',
              color: '#7f8c8d'
            }}>
              AI is analyzing your symptoms...
            </p>
          </div>
        )}
      </div>

      <style>
        {`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}
      </style>
    </div>
  );
};

export default AISymptomChecker;