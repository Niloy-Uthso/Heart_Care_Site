import React, { useState } from 'react';

const doctors = [
  {
    id: 1,
    name: "Dr. Md. Rafiqul Islam",
    age: 52,
    gender: "Male",
    specialty: "Interventional Cardiologist",
    degree: "MBBS, MD (Cardiology), FACC",
    experience: 24,
    chamber: "National Heart Foundation Hospital, Mirpur, Dhaka",
    available: "Sat – Thu | 10:00 AM – 2:00 PM",
    img: "https://randomuser.me/api/portraits/men/32.jpg",
    badge: "Senior Consultant",
    email:"kkk@gmai.com"
  },

  {
    id: 2,
    name: "Dr. Farhana Begum",
    age: 45,
    gender: "Female",
    specialty: "Pediatric Cardiologist",
    degree: "MBBS, DCH, MD (Cardiology)",
    experience: 16,
    chamber: "Dhaka Shishu Hospital, Sher-e-Bangla Nagar, Dhaka",
    available: "Sun – Thu | 9:00 AM – 1:00 PM",
    img: "https://randomuser.me/api/portraits/women/44.jpg",
    badge: "Specialist",
  },
  {
    id: 3,
    name: "Dr. Aminul Haque",
    age: 58,
    gender: "Male",
    specialty: "Cardiac Electrophysiologist",
    degree: "MBBS, FCPS (Medicine), MD (Cardiology)",
    experience: 30,
    chamber: "Bangladesh Specialized Hospital, Shyamoli, Dhaka",
    available: "Mon – Fri | 4:00 PM – 8:00 PM",
    img: "https://randomuser.me/api/portraits/men/65.jpg",
    badge: "Chief Consultant",
  },
  {
    id: 4,
    name: "Dr. Nasrin Sultana",
    age: 41,
    gender: "Female",
    specialty: "Non-Invasive Cardiologist",
    degree: "MBBS, MD (Cardiology), MRCP (UK)",
    experience: 13,
    chamber: "Square Hospital, Panthapath, Dhaka",
    available: "Sat – Wed | 2:00 PM – 6:00 PM",
    img: "https://randomuser.me/api/portraits/women/68.jpg",
    badge: "Consultant",
  },
  {
    id: 5,
    name: "Dr. Shafiqur Rahman",
    age: 49,
    gender: "Male",
    specialty: "Cardiothoracic Surgeon",
    degree: "MBBS, FCPS (Surgery), MCh (Cardiothoracic)",
    experience: 21,
    chamber: "Evercare Hospital, Bashundhara, Dhaka",
    available: "Sun – Thu | 6:00 PM – 9:00 PM",
    img: "https://randomuser.me/api/portraits/men/41.jpg",
    badge: "Senior Consultant",
  },
  {
    id: 6,
    name: "Dr. Sabrina Karim",
    age: 38,
    gender: "Female",
    specialty: "Heart Failure Specialist",
    degree: "MBBS, MD (Cardiology), FESC",
    experience: 10,
    chamber: "United Hospital, Gulshan, Dhaka",
    available: "Mon – Sat | 11:00 AM – 3:00 PM",
    img: "https://randomuser.me/api/portraits/women/26.jpg",
    badge: "Consultant",
  },
  {
    id: 7,
    name: "Dr. Zahirul Islam",
    age: 55,
    gender: "Male",
    specialty: "Coronary Artery Disease Specialist",
    degree: "MBBS, FCPS, MD (Cardiology), PhD",
    experience: 27,
    chamber: "CMH Dhaka, Dhaka Cantonment",
    available: "Sat – Thu | 8:00 AM – 12:00 PM",
    img: "https://randomuser.me/api/portraits/men/77.jpg",
    badge: "Professor",
  },
  {
    id: 8,
    name: "Dr. Tahmina Akter",
    age: 43,
    gender: "Female",
    specialty: "Echocardiographer",
    degree: "MBBS, MD (Cardiology), FASE",
    experience: 15,
    chamber: "Ibn Sina Hospital, Dhanmondi, Dhaka",
    available: "Sun – Thu | 3:00 PM – 7:00 PM",
    img: "https://randomuser.me/api/portraits/women/57.jpg",
    badge: "Specialist",
  },
  {
    id: 9,
    name: "Dr. Kawsar Ahmed",
    age: 47,
    gender: "Male",
    specialty: "Vascular Cardiologist",
    degree: "MBBS, FCPS, FRCP (Edinburgh)",
    experience: 19,
    chamber: "Chittagong Medical College Hospital, Chittagong",
    available: "Sat – Wed | 10:00 AM – 1:00 PM",
    img: "https://randomuser.me/api/portraits/men/55.jpg",
    badge: "Associate Professor",
  },
  {
    id: 10,
    name: "Dr. Shirin Akhter",
    age: 50,
    gender: "Female",
    specialty: "Congenital Heart Disease Specialist",
    degree: "MBBS, DCH, MD (Cardiology), FSCAI",
    experience: 22,
    chamber: "National Institute of Cardiovascular Diseases (NICVD), Dhaka",
    available: "Mon – Fri | 9:00 AM – 12:00 PM",
    img: "https://randomuser.me/api/portraits/women/33.jpg",
    badge: "Senior Specialist",
  },
  {
    id: 11,
    name: "Dr. Nurul Amin",
    age: 60,
    gender: "Male",
    specialty: "Cardiac Rehabilitation Specialist",
    degree: "MBBS, MD (Medicine), DM (Cardiology)",
    experience: 33,
    chamber: "BIRDEM General Hospital, Shahbagh, Dhaka",
    available: "Sat – Thu | 5:00 PM – 8:00 PM",
    img: "https://randomuser.me/api/portraits/men/90.jpg",
    badge: "Professor & Head",
  },
  {
    id: 12,
    name: "Dr. Laila Anjum",
    age: 36,
    gender: "Female",
    specialty: "Preventive Cardiologist",
    degree: "MBBS, MD (Cardiology), MPH",
    experience: 8,
    chamber: "Apollo Hospitals Dhaka, Bashundhara R/A",
    available: "Sun – Thu | 1:00 PM – 5:00 PM",
    img: "https://randomuser.me/api/portraits/women/18.jpg",
    badge: "Consultant",
  },
  {
    id: 13,
    name: "Dr. Monirul Islam",
    age: 44,
    gender: "Male",
    specialty: "Nuclear Cardiologist",
    degree: "MBBS, MD (Nuclear Medicine), PhD (Cardiology)",
    experience: 16,
    chamber: "Rajshahi Medical College Hospital, Rajshahi",
    available: "Sat – Wed | 9:00 AM – 1:00 PM",
    img: "https://randomuser.me/api/portraits/men/23.jpg",
    badge: "Specialist",
  },
  {
    id: 14,
    name: "Dr. Rokeya Sultana",
    age: 48,
    gender: "Female",
    specialty: "Cardiac Imaging Specialist",
    degree: "MBBS, FCPS (Radiology), MD (Cardiac Imaging)",
    experience: 20,
    chamber: "Sylhet MAG Osmani Medical College, Sylhet",
    available: "Mon – Fri | 10:00 AM – 2:00 PM",
    img: "https://randomuser.me/api/portraits/women/72.jpg",
    badge: "Associate Professor",
  },
  {
    id: 15,
    name: "Dr. James Thompson",
    age: 54,
    gender: "Male",
    specialty: "Structural Heart Disease Specialist",
    degree: "MBBS, MD (Cardiology), FACC, FSCAI",
    experience: 26,
    chamber: "Labaid Specialized Hospital, Dhanmondi, Dhaka",
    available: "Sun – Thu | 4:00 PM – 11:00 PM",
    img: "https://randomuser.me/api/portraits/men/14.jpg",
    badge: "Senior Consultant",
  },
];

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

  const filtered = doctors.filter((d) => {
    const q = search.toLowerCase();
    const matchSearch =
      d.name.toLowerCase().includes(q) ||
      d.specialty.toLowerCase().includes(q) ||
      d.chamber.toLowerCase().includes(q);
    const matchGender = gender === "All" || d.gender === gender;
    return matchSearch && matchGender;
  });

  return (
    <div className="min-h-screen bg-base-200 font-sans">
      {/* Hero Header */}
      <div
        className="relative overflow-hidden"
        style={{
          background: "linear-gradient(135deg, #0f172a 0%, #1e3a5f 50%, #0e7490 100%)",
        }}
      >
        {/* Decorative circles */}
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
                key={doc.id}
                doc={doc}
                isFlipped={flipped === doc.id}
                onFlip={() => setFlipped(flipped === doc.id ? null : doc.id)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

const DoctorCard = ({ doc, isFlipped, onFlip }) => {
  return (
    <div
      className="cursor-pointer"
      style={{ perspective: "1200px", height: "420px" }}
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
          {/* Top accent bar */}
          <div
            className="h-1.5 w-full"
            style={{
              background: "linear-gradient(90deg, #0891b2, #e11d48)",
            }}
          />

          <div className="p-6 flex flex-col h-full">
            {/* Avatar + badge */}
            <div className="flex items-start gap-4 mb-4">
              <div className="relative">
                <div
                  className="w-20 h-20 rounded-2xl overflow-hidden ring-2 ring-offset-2"
                  style={{ ringColor: "#0891b2" }}
                >
                  <img
                    src={doc.img}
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

            {/* Degree */}
            <div className="bg-base-200 rounded-xl px-3 py-2 mb-3">
              <p className="text-xs text-base-content/50 uppercase tracking-widest mb-0.5">Qualification</p>
              <p className="text-sm font-medium text-base-content/80">{doc.degree}</p>
            </div>

            {/* Info pills */}
            <div className="flex flex-wrap gap-2 mb-3">
              <InfoPill icon="🎂" label={`${doc.age} yrs`} />
              <InfoPill icon="⭐" label={`${doc.experience} yrs exp`} />
              <InfoPill icon={doc.gender === "Female" ? "♀️" : "♂️"} label={doc.gender} />
            </div>

            {/* Chamber */}
            <div className="flex items-start gap-2 mb-3">
              <span className="text-base mt-0.5">📍</span>
              <p className="text-xs text-base-content/60 leading-snug">{doc.chamber}</p>
            </div>

            {/* Availability */}
            <div className="flex items-center gap-2 mt-auto">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <p className="text-xs text-emerald-600 font-semibold">{doc.available}</p>
            </div>

            {/* Flip hint */}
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
                src={doc.img}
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

            <div className="space-y-3 flex-1">
              <BackRow icon="🩺" label="Specialty" value={doc.specialty} />
              <BackRow icon="🎓" label="Degree" value={doc.degree} />
              <BackRow icon="📅" label="Experience" value={`${doc.experience} Years`} />
              <BackRow icon="📍" label="Chamber" value={doc.chamber} />
              <BackRow icon="🕐" label="Online Hours" value={doc.available} />
            </div>

            <button
              className="btn btn-sm mt-5 w-full text-white font-bold rounded-xl border-none"
              style={{
                background: "linear-gradient(90deg, #0891b2, #e11d48)",
              }}
              onClick={(e) => e.stopPropagation()}
            >
              🗓️ Book Appointment
            </button>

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

export { doctors };
export default Doctors;