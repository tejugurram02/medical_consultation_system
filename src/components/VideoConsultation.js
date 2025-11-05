import React, { useState, useEffect, useRef } from 'react';

const VideoConsultation = () => {
  const [isInCall, setIsInCall] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);
  const [chatMessages, setChatMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [callDuration, setCallDuration] = useState(0);
  const [isRecording, setIsRecording] = useState(false);
  const localVideoRef = useRef(null);
  const remoteVideoRef = useRef(null);
  const streamRef = useRef(null);

  useEffect(() => {
    let interval;
    if (isInCall) {
      interval = setInterval(() => {
        setCallDuration(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isInCall]);

  const formatDuration = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const startCall = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: true, 
        audio: true 
      });
      streamRef.current = stream;
      if (localVideoRef.current) {
        localVideoRef.current.srcObject = stream;
      }
      setIsInCall(true);
      
      // Simulate doctor joining after 2 seconds
      setTimeout(() => {
        if (remoteVideoRef.current) {
          remoteVideoRef.current.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300'%3E%3Crect fill='%234a90e2' width='400' height='300'/%3E%3Ctext x='50%25' y='50%25' font-size='24' fill='white' text-anchor='middle' dy='.3em'%3EDr. Smith (Simulated)%3C/text%3E%3C/svg%3E";
        }
      }, 2000);
    } catch (err) {
      alert('Could not access camera/microphone. Using demo mode.');
      setIsInCall(true);
    }
  };

  const endCall = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
    }
    setIsInCall(false);
    setCallDuration(0);
    setIsRecording(false);
  };

  const toggleMute = () => {
    if (streamRef.current) {
      streamRef.current.getAudioTracks().forEach(track => {
        track.enabled = isMuted;
      });
    }
    setIsMuted(!isMuted);
  };

  const toggleVideo = () => {
    if (streamRef.current) {
      streamRef.current.getVideoTracks().forEach(track => {
        track.enabled = isVideoOff;
      });
    }
    setIsVideoOff(!isVideoOff);
  };

  const sendMessage = () => {
    if (newMessage.trim()) {
      setChatMessages([...chatMessages, {
        sender: 'You',
        text: newMessage,
        time: new Date().toLocaleTimeString()
      }]);
      setNewMessage('');
      
      // Simulate doctor response
      setTimeout(() => {
        setChatMessages(prev => [...prev, {
          sender: 'Dr. Smith',
          text: 'Thank you for sharing that information.',
          time: new Date().toLocaleTimeString()
        }]);
      }, 1500);
    }
  };

  const toggleRecording = () => {
    setIsRecording(!isRecording);
  };

  return (
    <div style={{ 
      maxWidth: '1400px', 
      margin: '0 auto', 
      padding: '20px',
      backgroundColor: '#f5f8fa',
      minHeight: '100vh'
    }}>
      <div style={{
        backgroundColor: 'white',
        borderRadius: '12px',
        padding: '30px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
      }}>
        <h2 style={{ 
          fontSize: '28px', 
          color: '#2c3e50', 
          marginBottom: '10px',
          fontWeight: '600'
        }}>
          Video Consultation
        </h2>
        <p style={{ color: '#7f8c8d', marginBottom: '25px' }}>
          Appointment with Dr. Smith - Cardiology
        </p>

        {!isInCall ? (
          <div style={{ textAlign: 'center', padding: '60px 20px' }}>
            <div style={{
              width: '100px',
              height: '100px',
              backgroundColor: '#e3f2fd',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 30px',
              fontSize: '48px'
            }}>
              📹
            </div>
            <h3 style={{ fontSize: '24px', marginBottom: '15px', color: '#2c3e50' }}>
              Ready to Start Your Consultation?
            </h3>
            <p style={{ color: '#7f8c8d', marginBottom: '30px', maxWidth: '500px', margin: '0 auto 30px' }}>
              Make sure your camera and microphone are working properly before joining the call.
            </p>
            <button 
              onClick={startCall}
              style={{
                padding: '15px 40px',
                fontSize: '18px',
                backgroundColor: '#2ecc71',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                fontWeight: '600',
                transition: 'all 0.3s'
              }}
              onMouseOver={(e) => e.target.style.backgroundColor = '#27ae60'}
              onMouseOut={(e) => e.target.style.backgroundColor = '#2ecc71'}
            >
              Join Consultation
            </button>
          </div>
        ) : (
          <div>
            {/* Video Grid */}
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: '2fr 1fr', 
              gap: '20px',
              marginBottom: '20px'
            }}>
              {/* Main Video Area */}
              <div>
                <div style={{ 
                  backgroundColor: '#1a1a1a',
                  borderRadius: '12px',
                  overflow: 'hidden',
                  position: 'relative',
                  paddingTop: '56.25%'
                }}>
                  <img 
                    ref={remoteVideoRef}
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover'
                    }}
                    alt="Doctor video"
                  />
                  <div style={{
                    position: 'absolute',
                    bottom: '15px',
                    left: '15px',
                    backgroundColor: 'rgba(0,0,0,0.7)',
                    color: 'white',
                    padding: '8px 15px',
                    borderRadius: '6px',
                    fontSize: '14px',
                    fontWeight: '500'
                  }}>
                    Dr. Smith
                  </div>
                  {isRecording && (
                    <div style={{
                      position: 'absolute',
                      top: '15px',
                      right: '15px',
                      backgroundColor: '#e74c3c',
                      color: 'white',
                      padding: '6px 12px',
                      borderRadius: '6px',
                      fontSize: '12px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px'
                    }}>
                      <span style={{
                        width: '8px',
                        height: '8px',
                        backgroundColor: 'white',
                        borderRadius: '50%',
                        animation: 'blink 1s infinite'
                      }}></span>
                      Recording
                    </div>
                  )}
                </div>

                {/* Your Video (Picture-in-Picture) */}
                <div style={{
                  position: 'relative',
                  marginTop: '-120px',
                  marginLeft: '15px',
                  width: '200px',
                  height: '150px',
                  zIndex: 10
                }}>
                  <video 
                    ref={localVideoRef}
                    autoPlay 
                    muted 
                    playsInline
                    style={{
                      width: '100%',
                      height: '100%',
                      backgroundColor: '#34495e',
                      borderRadius: '8px',
                      border: '3px solid white',
                      objectFit: 'cover'
                    }}
                  />
                  <div style={{
                    position: 'absolute',
                    bottom: '8px',
                    left: '8px',
                    backgroundColor: 'rgba(0,0,0,0.7)',
                    color: 'white',
                    padding: '4px 8px',
                    borderRadius: '4px',
                    fontSize: '12px'
                  }}>
                    You
                  </div>
                </div>

                {/* Control Panel */}
                <div style={{
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  gap: '15px',
                  marginTop: '20px',
                  padding: '20px',
                  backgroundColor: '#f8f9fa',
                  borderRadius: '12px'
                }}>
                  <div style={{ 
                    fontSize: '18px', 
                    fontWeight: '600',
                    color: '#2c3e50',
                    marginRight: 'auto'
                  }}>
                    {formatDuration(callDuration)}
                  </div>

                  <button
                    onClick={toggleMute}
                    style={{
                      width: '50px',
                      height: '50px',
                      borderRadius: '50%',
                      border: 'none',
                      backgroundColor: isMuted ? '#e74c3c' : '#ecf0f1',
                      color: isMuted ? 'white' : '#2c3e50',
                      fontSize: '20px',
                      cursor: 'pointer',
                      transition: 'all 0.3s'
                    }}
                    title={isMuted ? 'Unmute' : 'Mute'}
                  >
                    {isMuted ? '🔇' : '🎤'}
                  </button>

                  <button
                    onClick={toggleVideo}
                    style={{
                      width: '50px',
                      height: '50px',
                      borderRadius: '50%',
                      border: 'none',
                      backgroundColor: isVideoOff ? '#e74c3c' : '#ecf0f1',
                      color: isVideoOff ? 'white' : '#2c3e50',
                      fontSize: '20px',
                      cursor: 'pointer',
                      transition: 'all 0.3s'
                    }}
                    title={isVideoOff ? 'Turn On Video' : 'Turn Off Video'}
                  >
                    {isVideoOff ? '📹' : '📷'}
                  </button>

                  <button
                    onClick={toggleRecording}
                    style={{
                      width: '50px',
                      height: '50px',
                      borderRadius: '50%',
                      border: 'none',
                      backgroundColor: isRecording ? '#e74c3c' : '#ecf0f1',
                      color: isRecording ? 'white' : '#2c3e50',
                      fontSize: '20px',
                      cursor: 'pointer',
                      transition: 'all 0.3s'
                    }}
                    title={isRecording ? 'Stop Recording' : 'Start Recording'}
                  >
                    ⏺️
                  </button>

                  <button
                    onClick={endCall}
                    style={{
                      width: '50px',
                      height: '50px',
                      borderRadius: '50%',
                      border: 'none',
                      backgroundColor: '#e74c3c',
                      color: 'white',
                      fontSize: '20px',
                      cursor: 'pointer',
                      transition: 'all 0.3s'
                    }}
                    title="End Call"
                  >
                    📞
                  </button>
                </div>
              </div>

              {/* Chat Panel */}
              <div style={{
                backgroundColor: 'white',
                borderRadius: '12px',
                border: '1px solid #e1e8ed',
                display: 'flex',
                flexDirection: 'column',
                height: '600px'
              }}>
                <div style={{
                  padding: '15px',
                  borderBottom: '1px solid #e1e8ed',
                  fontWeight: '600',
                  fontSize: '16px',
                  color: '#2c3e50'
                }}>
                  Chat
                </div>
                
                <div style={{
                  flex: 1,
                  overflowY: 'auto',
                  padding: '15px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '12px'
                }}>
                  {chatMessages.length === 0 ? (
                    <div style={{
                      textAlign: 'center',
                      color: '#95a5a6',
                      marginTop: '50px'
                    }}>
                      No messages yet. Start the conversation!
                    </div>
                  ) : (
                    chatMessages.map((msg, idx) => (
                      <div 
                        key={idx}
                        style={{
                          alignSelf: msg.sender === 'You' ? 'flex-end' : 'flex-start',
                          maxWidth: '75%'
                        }}
                      >
                        <div style={{
                          backgroundColor: msg.sender === 'You' ? '#3498db' : '#ecf0f1',
                          color: msg.sender === 'You' ? 'white' : '#2c3e50',
                          padding: '10px 15px',
                          borderRadius: '12px',
                          fontSize: '14px'
                        }}>
                          <div style={{ fontWeight: '600', marginBottom: '4px', fontSize: '12px', opacity: 0.8 }}>
                            {msg.sender}
                          </div>
                          {msg.text}
                          <div style={{ fontSize: '11px', opacity: 0.7, marginTop: '4px' }}>
                            {msg.time}
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                <div style={{
                  padding: '15px',
                  borderTop: '1px solid #e1e8ed',
                  display: 'flex',
                  gap: '10px'
                }}>
                  <input
                    type="text"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                    placeholder="Type a message..."
                    style={{
                      flex: 1,
                      padding: '10px',
                      border: '1px solid #e1e8ed',
                      borderRadius: '6px',
                      fontSize: '14px',
                      outline: 'none'
                    }}
                  />
                  <button
                    onClick={sendMessage}
                    style={{
                      padding: '10px 20px',
                      backgroundColor: '#3498db',
                      color: 'white',
                      border: 'none',
                      borderRadius: '6px',
                      cursor: 'pointer',
                      fontWeight: '600'
                    }}
                  >
                    Send
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <style>
        {`
          @keyframes blink {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.3; }
          }
        `}
      </style>
    </div>
  );
};

export default VideoConsultation;