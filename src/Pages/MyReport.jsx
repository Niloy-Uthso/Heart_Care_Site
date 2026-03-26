import React, { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { doctors } from './Doctors';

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
  const available = doc.available || '';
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
  const navigate = useNavigate();
  const now = new Date();
  const currentDay = dayShorts[now.getDay()];
  const currentMinutes = now.getHours() * 60 + now.getMinutes();

  const savedReport = JSON.parse(localStorage.getItem('latestHeartReport') || 'null');
  const reportText = savedReport?.summary || 'No health report found yet. Please complete diagnosis first.';
  const riskLevel = savedReport?.riskLevel || 'N/A';

  const availableDoctors = useMemo(
    () => doctors.filter((doc) => isDoctorAvailableNow(doc, currentDay, currentMinutes)),
    [currentDay, currentMinutes]
  );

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
              <div key={doc.id} className="card bg-base-100 shadow-md rounded-xl overflow-hidden">
                <div className="p-4">
                  <div className="flex items-center gap-3 mb-3">
                    <img
                      src={doc.img}
                      alt={doc.name}
                      className="w-14 h-14 rounded-xl object-cover"
                      onError={(e) => {
                        e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(doc.name)}&background=0891b2&color=fff&size=80`;
                      }}
                    />
                    <div>
                      <h3 className="text-lg font-bold">{doc.name}</h3>
                      <p className="text-xs text-base-content/60">{doc.specialty}</p>
                    </div>
                  </div>
                  <p className="text-sm text-base-content/70 mb-2">{doc.chamber}</p>
                  <p className="badge badge-info badge-sm mb-2">{doc.available}</p>
                  <button
                    className="btn btn-sm btn-block mt-3 " style={{
                    background: "linear-gradient(90deg, #0891b2, #0e7490)",
                  }}
                    onClick={() => navigate('/appointment', {
                      state: {
                        doctorId: doc.id,
                        conditionSummary: reportText,
                        riskLevel,
                      },
                    })}
                  >
                    Book Appointment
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
