import React, { useContext, useEffect, useState } from "react";
import useAxiosSecure from "../api/axiosInstance";
 import emailjs from '@emailjs/browser';
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const PatientRequests = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const axiosSecure = useAxiosSecure();
// if(user.role!== "doctor")
//   navigate('/');
  const [requests, setRequests] = useState([]);
  const [meetingLinks, setMeetingLinks] = useState({});
  const [sendingStatus, setSendingStatus] = useState({});

  // Initialize EmailJS
  useEffect(() => {
    emailjs.init("Iiyjrmb-ueGucPDl9");
  }, []);

  useEffect(() => {
    if (!user?.email ) navigate('/');

    const fetchRequests = async () => {
      try {
        const res = await axiosSecure.get(
          `/api/doctor/requests/${user.email}`
        );
        setRequests(res.data.data);
      } catch (err) {
        console.log(err);
      }
    };

    fetchRequests();
  }, [user]);

  const handleMeetingLinkChange = (requestId, value) => {
    setMeetingLinks(prev => ({
      ...prev,
      [requestId]: value
    }));
  };

  const sendEmailToPatient = async (request, meetingLink) => {
    if (!meetingLink || meetingLink.trim() === "") {
      alert("Please enter a meeting link");
      return;
    }

    setSendingStatus(prev => ({
      ...prev,
      [request._id || request.patientEmail]: 'sending'
    }));

    const templateParams = {
      to_name: request.patientName,
      message: meetingLink,
      from_name: user?.displayName || user?.email || "Doctor",
      to_email: request.patientEmail
    };

    try {
      const response = await emailjs.send(
        "service_6cx4t9t",
        "template_hnu6bg6",
        templateParams,
        "Iiyjrmb-ueGucPDl9"
      );
      
      console.log("Email sent successfully:", response);
      
      setSendingStatus(prev => ({
        ...prev,
        [request._id || request.patientEmail]: 'success'
      }));
      
      // Clear the meeting link for this request after successful send
      setMeetingLinks(prev => ({
        ...prev,
        [request._id || request.patientEmail]: ''
      }));
      
      // Reset status after 3 seconds
      setTimeout(() => {
        setSendingStatus(prev => ({
          ...prev,
          [request._id || request.patientEmail]: null
        }));
      }, 3000);
      
    } catch (err) {
      console.error("Failed to send email:", err);
      setSendingStatus(prev => ({
        ...prev,
        [request._id || request.patientEmail]: 'error'
      }));
      
      setTimeout(() => {
        setSendingStatus(prev => ({
          ...prev,
          [request._id || request.patientEmail]: null
        }));
      }, 3000);
    }
  };

  const getRequestId = (req) => {
    return req._id || req.patientEmail || req.id;
  };

  return (
    <div className="min-h-screen bg-base-200 p-6">
      <h2 className="text-2xl font-bold mb-6">Patient Requests</h2>

      {requests.length === 0 ? (
        <p>No requests found</p>
      ) : (
        <div className="space-y-4">
          {requests.map((req, index) => {
            const requestId = getRequestId(req);
            const currentMeetingLink = meetingLinks[requestId] || '';
            const currentStatus = sendingStatus[requestId];
            
            return (
              <div
                key={index}
                className="bg-white p-4 rounded-lg shadow-md"
              >
                <h3 className="font-bold text-lg">
                  {req.patientName}
                </h3>
                <p className="text-sm text-gray-500">
                  {req.patientEmail}
                </p>

                {req.diagnosis ? (
                  <>
                    <p className="mt-2 text-sm">
                      Risk:{" "}
                      {req.diagnosis.mlResult.prediction === 1
                        ? "High Risk"
                        : "Low Risk"}
                    </p>

                    <p className="text-sm">
                      Probability:{" "}
                      {req.diagnosis.mlResult.probability.toFixed(2)}
                    </p>

                    <p className="text-xs text-gray-400">
                      {new Date(
                        req.diagnosis.createdAt
                      ).toLocaleString()}
                    </p>
                  </>
                ) : (
                  <p className="text-sm text-red-500 mt-2">
                    No diagnosis found
                  </p>
                )}

                {/* Doctor Response Input */}
                <div className="mt-4">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Send meet link (Zoom, Google Meet, etc.)..."
                      className="input input-bordered w-full"
                      value={currentMeetingLink}
                      onChange={(e) => handleMeetingLinkChange(requestId, e.target.value)}
                      disabled={currentStatus === 'sending'}
                    />
                    <button 
                      className={`btn ${
                        currentStatus === 'sending' 
                          ? 'btn-disabled' 
                          : currentStatus === 'success'
                          ? 'btn-success'
                          : currentStatus === 'error'
                          ? 'btn-error'
                          : 'btn-primary'
                      }`}
                      onClick={() => sendEmailToPatient(req, currentMeetingLink)}
                      disabled={currentStatus === 'sending'}
                    >
                      {currentStatus === 'sending' && (
                        <span className="loading loading-spinner loading-sm"></span>
                      )}
                      {currentStatus === 'sending' && 'Sending...'}
                      {currentStatus === 'success' && 'Sent!'}
                      {currentStatus === 'error' && 'Failed!'}
                      {!currentStatus && 'Send Email'}
                    </button>
                  </div>
                  
                  {/* Optional: Show example format */}
                  <p className="text-xs text-gray-400 mt-2">
                    Example: https://meet.google.com/xxx-xxxx-xxx or https://zoom.us/j/123456789
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default PatientRequests;