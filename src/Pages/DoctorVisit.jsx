import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const DoctorVisit = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { appointment, doctor, condition } = location.state || {};

  const [meetingCode, setMeetingCode] = useState(null);

  const generateMeetingCode = () => {
    const code = Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
    setMeetingCode(code);
  };

  const startVideoCall = () => {
    if (!meetingCode) generateMeetingCode();
    const meetUrl = `https://meet.google.com/${meetingCode}`;
    window.open(meetUrl, '_blank');
    // window.open("https://meet.google.com", "_blank");
  };

  if (!appointment || !doctor) {
    return (
      <div className="min-h-screen bg-base-200 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-200 text-center">
          <h2 className="text-xl font-bold mb-3">No visit details available</h2>
          <p className="text-sm text-gray-600 mb-4">Please book your appointment from the report page first.</p>
          <button className="btn btn-primary" onClick={() => navigate('/report')}>Go to Report</button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e3a5f 50%, #0e7490 100%)' }}>
      <div className="max-w-4xl mx-auto px-4 py-10">
        <div className="bg-white rounded-3xl shadow-2xl p-6 border border-blue-100">
          <div className="text-center mb-6">
            <h1 className="text-3xl font-extrabold">Doctor Visit Confirmed</h1>
            <p className="text-base text-slate-500 mt-2">Show this token at the doctor’s chamber at your scheduled time.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-4 mb-5">
            <div className="bg-slate-50 p-4 rounded-xl border">
              <h2 className="font-semibold">Doctor</h2>
              <p>{doctor.name}</p>
              <p className="text-sm text-slate-600">{doctor.specialty}</p>
              <p className="text-sm text-slate-600">{doctor.chamber}</p>
            </div>

            <div className="bg-slate-50 p-4 rounded-xl border">
              <h2 className="font-semibold">Session</h2>
              <p className="text-sm text-slate-600">Serial: <span className="font-bold">{appointment.serial}</span></p>
              <p className="text-sm text-slate-600">Payment: ৳{appointment.amount}</p>
              <p className="text-sm text-slate-600">Method: {appointment.method}</p>
              <p className="text-sm text-slate-600">Time: {appointment.timestamp}</p>
            </div>
          </div>

          <div className="bg-blue-50 p-4 rounded-xl border border-blue-200 mb-5">
            <h3 className="font-semibold">Your Condition Summary</h3>
            <p className="text-sm text-slate-700">{condition}</p>
          </div>

          <div className="bg-green-50 p-4 rounded-xl border border-green-200 mb-5">
            <h3 className="font-semibold mb-2">Video Consultation</h3>
            <p className="text-sm text-slate-700 mb-3">Click below to start your video call with the doctor. This will open Google Meet in a new tab.</p>
            {meetingCode && (
              <p className="text-sm mb-3">
                Meeting Code: <span className="font-bold text-green-700">{meetingCode}</span>
              </p>
            )}
            <button
              className="btn btn-success btn-sm"
              onClick={startVideoCall}
            >
              Start Video Call
            </button>
          </div>

          <div className="flex justify-between">
            <button className="btn btn-outline" onClick={() => navigate('/report')}>Back to Report</button>
            <button className="btn btn-primary" onClick={() => navigate('/')}>Go Home</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorVisit;
