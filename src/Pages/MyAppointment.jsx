// import React, { useMemo, useState } from 'react';
// import { useLocation, useNavigate } from 'react-router-dom';
// import { doctors } from './Doctors';

// const paymentMethods = ['Credit Card', 'Debit Card', 'Mobile Wallet', 'BNPL'];

// const MyAppointment = () => {
//   const location = useLocation();
//   const navigate = useNavigate();
//   const state = location.state || {};

//   const selectedDoctor = useMemo(
//     () => doctors.find((doc) => doc.id === state.doctorId),
//     [state.doctorId]
//   );

//   const [condition] = useState(state.conditionSummary || 'No report condition available. Please complete diagnosis first.');
//   const [riskLevel] = useState(state.riskLevel || 'Unknown');
//   const [paymentMethod, setPaymentMethod] = useState(paymentMethods[0]);
//   const [showPaymentModal, setShowPaymentModal] = useState(false);
//   const [paymentComplete, setPaymentComplete] = useState(null);

//   const handleConfirmPayment = () => {
//     const serial = `SV-${Math.floor(100000 + Math.random() * 900000)}`;
//     setPaymentComplete({
//       serial,
//       method: paymentMethod,
//       amount: 600,
//       doctor: selectedDoctor?.name || 'Unknown',
//       timestamp: new Date().toLocaleString(),
//     });
//     setShowPaymentModal(false);
//   };

//   if (!selectedDoctor) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-base-200 p-4">
//         <div className="bg-white rounded-3xl shadow-lg p-8 text-center border border-blue-100 max-w-md w-full">
//           <h2 className="text-xl font-bold text-blue-800 mb-3">Appointment Information Missing</h2>
//           <p className="text-sm text-slate-600">Doctor details were not found. Go back to the report page and choose a doctor first.</p>
//           <button onClick={() => navigate('/report')} className="btn btn-info btn-sm mt-5">Back to Report</button>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen" style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e3a5f 50%, #0e7490 100%)' }}>
//       <div className="max-w-5xl mx-auto px-4 py-10">
//         <div className="bg-white rounded-3xl shadow-2xl p-6 border border-blue-100">
//           <div className="grid md:grid-cols-3 gap-6">
//             <div className="md:col-span-1">
//               <img src={selectedDoctor.img} alt={selectedDoctor.name} className="w-full h-48 rounded-xl object-cover border-2 border-blue-200" />
//             </div>
//             <div className="md:col-span-2">
//               <h2 className="text-2xl font-bold mb-2">Book Consultation with {selectedDoctor.name}</h2>
//               <p className="text-sm font-semibold text-blue-700 mb-3">Specialty: {selectedDoctor.specialty}</p>
//               <p className="text-sm text-slate-600 mb-4">{selectedDoctor.degree} ({selectedDoctor.experience} yrs)</p>
//               <div className="mb-3">
//                 <span className="badge badge-secondary mr-2">{selectedDoctor.badge}</span>
//                 <span className="badge badge-info">Available: {selectedDoctor.available}</span>
//               </div>
//               <p className="text-base text-slate-700 mb-1">Chamber: {selectedDoctor.chamber}</p>
//               <p className="text-base text-slate-700 mb-1">Condition from report: <span className="font-semibold">{riskLevel}</span></p>
//               <p className="text-sm text-slate-600">{condition}</p>
//             </div>
//           </div>

//           <div className="mt-8 border-t pt-6">
//             <h3 className="text-xl font-semibold mb-3">Consultation Payment</h3>
//             <p className="text-sm text-slate-600 mb-4">Amount: <span className="font-bold">৳600</span></p>
//             <div className="flex flex-wrap gap-3">
//               {paymentMethods.map((method) => (
//                 <button
//                   key={method}
//                   className={`btn btn-sm ${paymentMethod === method ? 'btn-primary' : 'btn-outline'}`}
//                   onClick={() => setPaymentMethod(method)}
//                 >
//                   {method}
//                 </button>
//               ))}
//             </div>
//             <button
//               className="btn btn-success mt-5"
//               onClick={() => setShowPaymentModal(true)}
//             >
//               Pay Now
//             </button>

//             {paymentComplete && (
//               <div className="mt-6 p-4 rounded-xl bg-green-50 border border-green-200">
//                 <p className="text-sm text-green-800 font-semibold">Payment successful!</p>
//                 <p className="text-sm">Serial number: <span className="font-bold">{paymentComplete.serial}</span></p>
//                 <p className="text-sm">Method: {paymentComplete.method}</p>
//                 <p className="text-sm">Time: {paymentComplete.timestamp}</p>
//                 <button
//                   className="btn btn-accent btn-sm mt-3"
//                   onClick={() => navigate('/visit', { state: { appointment: paymentComplete, doctor: selectedDoctor, condition } })}
//                 >
//                   Go to Doctor Visit Page
//                 </button>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>

//       {showPaymentModal && (
//         <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
//           <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-2xl border border-blue-100">
//             <h3 className="text-xl font-bold mb-3">Confirm Payment</h3>
//             <p className="text-sm text-slate-600 mb-4">Pay ৳600 for your consultation with {selectedDoctor.name} by {paymentMethod}.</p>
//             <div className="form-control mb-4">
//               <label className="label">
//                 <span className="label-text">Name on Payment</span>
//               </label>
//               <input
//                 type="text"
//                 disabled
//                 value={selectedDoctor.name}
//                 className="input input-bordered w-full"
//               />
//             </div>
//             <div className="flex justify-end gap-2">
//               <button className="btn btn-sm btn-ghost" onClick={() => setShowPaymentModal(false)}>Cancel</button>
//               <button className="btn btn-sm btn-primary" onClick={handleConfirmPayment}>Confirm Payment</button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default MyAppointment;