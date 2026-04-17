import React, { useContext, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
 
import useAxiosSecure from '../api/axiosInstance';
import { AuthContext } from '../context/AuthContext';
 

const dayShorts = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

const parseTime = (timeString) => {
  const pieces = timeString.trim().split(' ');
  if (pieces.length < 2) return -1;

  const modifier = pieces.pop();
  const time = pieces.join(' ');
  const [hour, minute] = time.split(':').map(Number);
  if (Number.isNaN(hour) || Number.isNaN(minute)) return -1;

  let h = hour % 12;
  if (modifier.toUpperCase() === 'PM') h += 12;
  return h * 60 + minute;
};

const isDoctorAvailableNow = (doc, currentDay, currentMinutes) => {
  const available = doc?.available || '';
  const [daysPart, timePart] = available.split('|').map((s) => s.trim());
  if (!daysPart || !timePart) return false;

  // Day match (normalize different dash chars)
  const dayRangeSplitter = /[-–—]/;
  const [startDayRaw, endDayRaw] = daysPart.split(dayRangeSplitter).map((s) => s.trim());
  const startDay = startDayRaw.slice(0, 3);
  const endDay = endDayRaw ? endDayRaw.slice(0, 3) : startDay;

  const startIndex = dayShorts.indexOf(startDay);
  const endIndex = dayShorts.indexOf(endDay);
  const todayIndex = dayShorts.indexOf(currentDay);

  if (startIndex === -1 || endIndex === -1 || todayIndex === -1) return false;

  let dayOk;
  if (startIndex <= endIndex) {
    dayOk = todayIndex >= startIndex && todayIndex <= endIndex;
  } else {
    // wraps week boundary, e.g., Fri – Tue
    dayOk = todayIndex >= startIndex || todayIndex <= endIndex;
  }

  if (!dayOk) return false;

  // Time match (normalize different dash chars)
  const timeRangeSplitter = /[-–—]/;
  const [startTimeRaw, endTimeRaw] = timePart.split(timeRangeSplitter).map((s) => s.trim());
  if (!startTimeRaw || !endTimeRaw) return false;

  const start = parseTime(startTimeRaw);
  const end = parseTime(endTimeRaw);

  if (start < 0 || end < 0) return false;
  if (start <= end) {
    return currentMinutes >= start && currentMinutes <= end;
  }

  // Over-midnight range on rare schedule like 10:00 PM - 2:00 AM
  return currentMinutes >= start || currentMinutes <= end;
};


const MyReport = () => {

  const axiosSecure = useAxiosSecure();
     const { user,  } = useContext(AuthContext);
  const [doctors, setDoctors] = useState([]);
const [loadingId, setLoadingId] = useState(null);

const handleRequest = async (doctorId) => {
  try {
    console.log(doctorId)
    setLoadingId(doctorId);

    await axiosSecure.patch("/users/request-doctor", {
      doctorId,
      email: user.email,
    });

    alert("Request sent!");
  } catch (err) {
    alert(err.response?.data?.message);
  } finally {
    setLoadingId(null);
  }
};
const [diagnosisList, setDiagnosisList] = useState([])
  const navigate = useNavigate();
  const now = new Date();
  const currentDay = dayShorts[now.getDay()];
  const currentMinutes = now.getHours() * 60 + now.getMinutes();


  const latestDiagnosis = diagnosisList?.[0];
const reportText = latestDiagnosis
  ? `Prediction: ${
      latestDiagnosis.mlResult.prediction === 1
        ? "High Risk"
        : "Low Risk"
    } (Probability: ${latestDiagnosis.mlResult.probability.toFixed(2)})`
  : "No report found";

const riskLevel =
  latestDiagnosis?.mlResult.prediction === 1
    ? "High Risk"
    : "Low Risk";



  // const availableDoctors = useMemo(
    
  //   () => doctors.filter((doc) => isDoctorAvailableNow(doc, currentDay, currentMinutes)),
  //   [doctors,currentDay, currentMinutes]
  // );
  const availableDoctors = useMemo(() => {
  if (!doctors?.length) return [];
  return doctors.filter((doc) => isDoctorAvailableNow(doc, currentDay, currentMinutes));
}, [doctors, currentDay, currentMinutes]);

useEffect(() => {
  const fetchDoctors = async () => {
    try {
      const res = await axiosSecure.get("/users/doctors");
      setDoctors(res.data.doctors);
      console.log(doctors)
    } catch (err) {
      console.log(err);
    }
  };

  fetchDoctors();
}, []);

useEffect(() => {
  if (!user?.email) return;

  const fetchDiagnosis = async () => {
    try {
      const res = await axiosSecure.get(
        `/api/patient/my-diagnosis?email=${user.email}`
      );

      setDiagnosisList(res.data.result);

    } catch (error) {
      console.log(error);
    }
  };

  fetchDiagnosis();
}, [user]);
  console.log(diagnosisList)

  return (
    <div className="min-h-screen bg-base-200 font-sans">
      <div
        className="py-10 px-4 text-center relative overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, #0f172a 0%, #1e3a5f 50%, #0e7490 100%)',
        }}
      >
        <div
          className="absolute -top-12 -left-12 w-56 h-56 rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, #38bdf8, transparent)' }}
        />
        <div
          className="absolute -bottom-8 -right-8 w-72 h-72 rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, #e11d48, transparent)' }}
        />
        <div className="relative z-10">
          <span className="text-4xl mb-3 block animate-pulse">🫀</span>
          <h1
            className="text-3xl md:text-4xl font-extrabold text-white tracking-tight"
            style={{ fontFamily: "'Georgia', serif" }}
          >
            Your Heart Report is Ready!
          </h1>

              
              <div className="mt-8">
  <h3 className="text-xl font-bold mb-3">All the Diagnoses result latest first</h3>



  {diagnosisList?.length === 0 ? (
    <p className="text-sm text-gray-500">No previous records found</p>
  ) : (
    <div className="space-y-3">
      {diagnosisList?.map((item, index) => (
        <div key={index} className="border p-3 rounded-lg bg-white shadow-sm">

          <p className="text-sm font-semibold">
            Risk: {item.mlResult.prediction === 1 ? "High Risk" : "Low Risk"}
          </p>

          <p className="text-xs text-gray-500">
            Probability: {item.mlResult.probability.toFixed(2)}
          </p>

          <p className="text-xs text-gray-400">
            {new Date(item.createdAt).toLocaleString()}
          </p>
          <p className="text-sm font-semibold">
             Your given inputs were:
          </p>
           <div className="mt-2 text-xs text-gray-700 grid grid-cols-2 gap-2">
  {Object.entries(item.inputData).map(([key, value]) => (
    <p key={key}>
      <span className="font-medium">{key}:</span> {String(value)}
    </p>
  ))}
</div>
      {/* kaj korte hobe,ki ki input disilo oita dekhabo */}
        </div>
      ))}
    </div>
  )}
</div>



          <p className="text-cyan-200 mt-2 text-sm max-w-md mx-auto">
            Based on your survey, we recommend contacting a specialist immediately. Below are the doctors available right now ({currentDay} {now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}).
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold">Recommended Doctors</h2>
          <span className="text-sm text-base-content/50">
            Available now: {availableDoctors.length} (checked at {currentDay} {now.toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'})})
          </span>
        </div>

        <div className="mb-5 rounded-xl border border-blue-100 bg-white p-4">
          <h3 className="text-lg font-semibold mb-1">Your Latest Report</h3>
          <p className="text-sm text-base-content/70 mb-1">Risk: {riskLevel}</p>
          <p className="text-sm text-base-content/80">{reportText}</p>
        </div>

        {availableDoctors.length === 0 ? (
          <div className="rounded-xl p-8 bg-white shadow-sm text-center">
            <h3 className="text-lg font-semibold mb-2">No doctors are available right now</h3>
            <p className="text-sm text-base-content/70">
              Please check back later or head to the main doctors page to see all specialists.
            </p>
            <button
              onClick={() => navigate('/doctors')}
              className="btn btn-primary btn-sm mt-4"
            >
              Browse All Doctors
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {availableDoctors.map((doc) => (
  <div key={doc._id} className="card bg-base-100 shadow-md rounded-xl overflow-hidden">
    <div className="p-4">

      <div className="flex items-center gap-3 mb-3">
        <img
          src={doc.img}
          alt={doc.name}
          className="w-16 h-16 rounded-xl object-cover"
        />
        <div>
          <h3 className="text-lg font-bold">{doc.name}</h3>
          <p className="text-xs text-base-content/60">{doc.specialty}</p>
        </div>
      </div>

      <p className="text-sm"><strong>Degree:</strong> {doc.degree}</p>
      <p className="text-sm"><strong>Experience:</strong> {doc.experience} years</p>
      <p className="text-sm"><strong>Chamber:</strong> {doc.chamber}</p>

      <p className="badge badge-info badge-sm mt-2">{doc.available}</p>

      <p className="mt-2 text-xs text-blue-600 font-semibold">{doc.badge}</p>

      <button
  disabled={loadingId === doc._id}
  onClick={() => handleRequest(doc._id)}
  className="btn btn-sm btn-block mt-4"
>
  {loadingId === doc._id ? "Sending..." : "Request Appointment"}
</button>
    </div>
  </div>
))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyReport;
