import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import useAxiosSecure from '../api/axiosInstance';
   

const badgeColor = {
  "Professor & Head": "badge-error",
  "Professor": "badge-error",
  "Chief Consultant": "badge-warning",
  "Senior Consultant": "badge-warning",
  "Associate Professor": "badge-info",
  "Senior Specialist": "badge-info",
  "Specialist": "badge-success",
  "Consultant": "badge-success",
};

const genderOptions = ["All", "Male", "Female"];

const Doctors = () => {
  const [search, setSearch] = useState("");
  const [gender, setGender] = useState("All");
  const [flipped, setFlipped] = useState(null);
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [bookingLoading, setBookingLoading] = useState(null);
  const axiosSecure = useAxiosSecure();
  // Get user from your auth context
  const { user } = useContext(AuthContext); // Adjust based on your auth setup

  // Create axios instance with base URL
  

  // Fetch doctors from backend
  useEffect(() => {
    fetchDoctors();
  }, []);

  const fetchDoctors = async () => {
    try {
      setLoading(true);
      const res = await axiosSecure.get("/users/doctors");
      console.log("Fetched doctors:", res.data);
      
      if (res.data.success) {
        setDoctors(res.data.doctors);
      } else {
        setError("Failed to fetch doctors");
      }
    } catch (err) {
      console.error("Error fetching doctors:", err);
      setError(err.message || "Failed to fetch doctors");
    } finally {
      setLoading(false);
    }
  };

  // Handle booking appointment
  const handleBookAppointment = async (doctorId, e) => {
    e.stopPropagation(); // Prevent card flip
    
    if (!user || !user.email) {
      alert("Please login to book an appointment");
      return;
    }

    try {
      setBookingLoading(doctorId);
      const response = await axiosSecure.patch("/users/request-doctor", {
        doctorId: doctorId,
        email: user.email,
      });

      if (response.data.success) {
        alert("Appointment request sent successfully!");
        // Optionally refresh doctors to update request status
        await fetchDoctors();
      } else {
        alert(response.data.message || "Failed to book appointment");
      }
    } catch (err) {
      console.error("Booking error:", err);
      alert(err.response?.data?.message || "Failed to book appointment. Please try again.");
    } finally {
      setBookingLoading(null);
    }
  };

  // Filter doctors based on search and gender
  const filtered = doctors.filter((d) => {
    const q = search.toLowerCase();
    const matchSearch =
      d.name?.toLowerCase().includes(q) ||
      d.specialty?.toLowerCase().includes(q) ||
      d.chamber?.toLowerCase().includes(q);
    const matchGender = gender === "All" || d.gender === gender;
    return matchSearch && matchGender;
  });

  if (loading) {
    return (
      <div className="min-h-screen bg-base-200 flex items-center justify-center">
        <div className="text-center">
          <span className="loading loading-spinner loading-lg text-cyan-600"></span>
          <p className="mt-4 text-base-content/70">Loading doctors...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-base-200 flex items-center justify-center">
        <div className="text-center">
          <span className="text-6xl">⚠️</span>
          <p className="text-base-content/70 text-xl mt-4">{error}</p>
          <button 
            onClick={fetchDoctors}
            className="btn btn-primary mt-4"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-base-200 font-sans">
      {/* Hero Header */}
      <div
        className="relative overflow-hidden"
        style={{
          background: "linear-gradient(135deg, #0f172a 0%, #1e3a5f 50%, #0e7490 100%)",
        }}
      >
        <div
          className="absolute -top-16 -left-16 w-72 h-72 rounded-full opacity-10"
          style={{ background: "radial-gradient(circle, #38bdf8, transparent)" }}
        />
        <div
          className="absolute -bottom-10 -right-10 w-96 h-96 rounded-full opacity-10"
          style={{ background: "radial-gradient(circle, #e11d48, transparent)" }}
        />

        <div className="relative z-10 py-16 px-4 text-center">
          <div className="flex justify-center mb-4">
            <span className="text-5xl animate-pulse">🫀</span>
          </div>
          <h1
            className="text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-3"
            style={{ fontFamily: "'Georgia', serif", letterSpacing: "-0.5px" }}
          >
            Meet Our Heart Specialists
          </h1>
          <p className="text-cyan-200 text-lg max-w-xl mx-auto mb-8 opacity-90">
            World-class cardiologists dedicated to your heart health — most based right here in Bangladesh.
          </p>

          {/* Search + Filter */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center items-center max-w-2xl mx-auto">
            <input
              type="text"
              placeholder="Search by name, specialty, location…"
              className="input input-bordered w-full sm:w-auto flex-1 bg-white/10 text-white placeholder-cyan-200 border-cyan-400/40 focus:border-cyan-300 focus:outline-none backdrop-blur"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <div className="flex gap-2">
              {genderOptions.map((g) => (
                <button
                  key={g}
                  onClick={() => setGender(g)}
                  className={`btn btn-sm rounded-full border-cyan-400/50 ${
                    gender === g
                      ? "bg-cyan-500 text-white border-cyan-500"
                      : "bg-white/10 text-cyan-200 hover:bg-white/20"
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>

          <p className="text-cyan-300/60 text-sm mt-4">
            Showing {filtered.length} of {doctors.length} doctors
          </p>
        </div>
      </div>

      {/* Cards Grid */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        {filtered.length === 0 ? (
          <div className="text-center py-24">
            <span className="text-6xl">🔍</span>
            <p className="text-base-content/50 text-xl mt-4">No doctors found. Try a different search.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((doc) => (
              <DoctorCard
                key={doc._id}
                doc={doc}
                isFlipped={flipped === doc._id}
                onFlip={() => setFlipped(flipped === doc._id ? null : doc._id)}
                onBookAppointment={handleBookAppointment}
                bookingLoading={bookingLoading}
                user={user}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

const DoctorCard = ({ doc, isFlipped, onFlip, onBookAppointment, bookingLoading, user }) => {
  // Check if user has already requested this doctor
  const hasRequested = doc.requests?.some(
    (request) => request.patientEmail === user?.email
  );

  return (
    <div
      className="cursor-pointer"
      style={{ perspective: "1200px", height: "460px" }}
      onClick={onFlip}
    >
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          transition: "transform 0.65s cubic-bezier(0.4,0.2,0.2,1)",
          transformStyle: "preserve-3d",
          transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)",
        }}
      >
        {/* FRONT */}
        <div
          className="absolute inset-0 rounded-2xl shadow-xl overflow-hidden bg-base-100"
          style={{ backfaceVisibility: "hidden" }}
        >
          <div
            className="h-1.5 w-full"
            style={{
              background: "linear-gradient(90deg, #0891b2, #e11d48)",
            }}
          />

          <div className="p-6 flex flex-col h-full">
            <div className="flex items-start gap-4 mb-4">
              <div className="relative">
                <div
                  className="w-20 h-20 rounded-2xl overflow-hidden ring-2 ring-offset-2"
                  style={{ ringColor: "#0891b2" }}
                >
                  <img
                    src={doc.img || `https://ui-avatars.com/api/?name=${encodeURIComponent(doc.name)}&background=0891b2&color=fff&size=80`}
                    alt={doc.name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(doc.name)}&background=0891b2&color=fff&size=80`;
                    }}
                  />
                </div>
                <span
                  className="absolute -bottom-2 -right-2 text-lg"
                  title={doc.gender}
                >
                  {doc.gender === "Female" ? "👩‍⚕️" : "👨‍⚕️"}
                </span>
              </div>

              <div className="flex-1 min-w-0">
                <span
                  className={`badge badge-sm mb-1 ${badgeColor[doc.badge] || "badge-neutral"}`}
                >
                  {doc.badge}
                </span>
                <h2 className="font-bold text-base-content text-base leading-tight truncate">
                  {doc.name}
                </h2>
                <p
                  className="text-sm font-semibold mt-0.5"
                  style={{ color: "#0891b2" }}
                >
                  {doc.specialty}
                </p>
              </div>
            </div>

            <div className="bg-base-200 rounded-xl px-3 py-2 mb-3">
              <p className="text-xs text-base-content/50 uppercase tracking-widest mb-0.5">Qualification</p>
              <p className="text-sm font-medium text-base-content/80">{doc.degree}</p>
            </div>

            <div className="flex flex-wrap gap-2 mb-3">
              <InfoPill icon="🎂" label={`${doc.age} yrs`} />
              <InfoPill icon="⭐" label={`${doc.experience} yrs exp`} />
              <InfoPill icon={doc.gender === "Female" ? "♀️" : "♂️"} label={doc.gender} />
            </div>

            <div className="flex items-start gap-2 mb-3">
              <span className="text-base mt-0.5">📍</span>
              <p className="text-xs text-base-content/60 leading-snug">{doc.chamber}</p>
            </div>

            <div className="flex items-center gap-2 mt-auto">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <p className="text-xs text-emerald-600 font-semibold">{doc.available}</p>
            </div>

            <p className="text-center text-[10px] text-base-content/30 mt-3 tracking-wider uppercase">
              Tap to book →
            </p>
          </div>
        </div>

        {/* BACK */}
        <div
          className="absolute inset-0 rounded-2xl shadow-xl overflow-hidden flex flex-col"
          style={{
            backfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
            background: "linear-gradient(135deg, #0f172a 0%, #1e3a5f 80%, #0e7490 100%)",
          }}
        >
          <div className="p-6 flex flex-col h-full text-white">
            <div className="flex items-center gap-3 mb-5">
              <img
                src={doc.img || `https://ui-avatars.com/api/?name=${encodeURIComponent(doc.name)}&background=0891b2&color=fff&size=56`}
                alt={doc.name}
                className="w-14 h-14 rounded-xl object-cover ring-2 ring-cyan-400/50"
                onError={(e) => {
                  e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(doc.name)}&background=0891b2&color=fff&size=56`;
                }}
              />
              <div>
                <h3 className="font-bold text-sm">{doc.name}</h3>
                <p className="text-cyan-300 text-xs">{doc.specialty}</p>
              </div>
            </div>

            <div className="space-y-3 flex-1 overflow-y-auto max-h-[220px]">
              <BackRow icon="🩺" label="Specialty" value={doc.specialty} />
              <BackRow icon="🎓" label="Degree" value={doc.degree} />
              <BackRow icon="📅" label="Experience" value={`${doc.experience} Years`} />
              <BackRow icon="📍" label="Chamber" value={doc.chamber} />
              <BackRow icon="🕐" label="Online Hours" value={doc.available} />
              {doc.email && <BackRow icon="📧" label="Email" value={doc.email} />}
            </div>

            <button
              className="btn btn-sm mt-4 w-full text-white font-bold rounded-xl border-none disabled:opacity-50"
              style={{
                background: hasRequested 
                  ? "linear-gradient(90deg, #6b7280, #9ca3af)"
                  : "linear-gradient(90deg, #0891b2, #e11d48)",
              }}
              onClick={(e) => onBookAppointment(doc._id, e)}
              disabled={!user || hasRequested || bookingLoading === doc._id}
            >
              {bookingLoading === doc._id ? (
                <>
                  <span className="loading loading-spinner loading-xs"></span>
                  Booking...
                </>
              ) : hasRequested ? (
                "✓ Request Sent"
              ) : (
                "🗓️ Book Appointment"
              )}
            </button>

            {!user && (
              <p className="text-center text-[10px] text-yellow-300/70 mt-2">
                Please login to book appointment
              </p>
            )}

            <p className="text-center text-[10px] text-white/30 mt-2 uppercase tracking-wider">
              Tap to go back
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

const InfoPill = ({ icon, label }) => (
  <span className="flex items-center gap-1 bg-base-200 rounded-full px-2.5 py-1 text-xs text-base-content/70 font-medium">
    <span>{icon}</span> {label}
  </span>
);

const BackRow = ({ icon, label, value }) => (
  <div className="flex gap-2 items-start">
    <span className="text-sm mt-0.5">{icon}</span>
    <div>
      <p className="text-cyan-400/60 text-[10px] uppercase tracking-widest">{label}</p>
      <p className="text-white/90 text-xs font-medium leading-snug">{value}</p>
    </div>
  </div>
);

export default Doctors;