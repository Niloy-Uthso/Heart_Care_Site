// import React from 'react';

// const Diagnosis = () => {
//     return (
//         <div>
//             <H3>Take a test.This test will help us to make your heart report and suggest doctors for further medical check up and diagnosis</H3>
//         </div>
//     );
// };

// export default Diagnosis;

import React, { useContext, useState } from "react";
import { useForm } from "react-hook-form";
import useAxiosSecure from "../api/axiosInstance";
import { authContext } from "../Components/AuthProvider";

// ─── Field Definitions (derived from CSV columns) ────────────────────────────
const fields = [
  
  {
    name: "BMI",
    label: "What is your BMI (Body Mass Index)?",
    hint: "Enter a decimal value, e.g. 24.5",
    type: "number",
    icon: "⚖️",
    min: 10,
    max: 100,
    step: 0.01,
  },
  {
    name: "Smoking",
    label: "Have you smoked at least 100 cigarettes in your entire life?",
    type: "radio",
    options: ["Yes", "No"],
    icon: "🚬",
  },
  {
    name: "AlcoholDrinking",
    label: "Do you drink alcohol heavily?",
    hint: "14+ drinks/week for men, 7+ for women",
    type: "radio",
    options: ["Yes", "No"],
    icon: "🍷",
  },
  {
    name: "Stroke",
    label: "Have you ever had a stroke?",
    type: "radio",
    options: ["Yes", "No"],
    icon: "🧠",
  },
  {
    name: "PhysicalHealth",
    label: "In the past 30 days, how many days was your physical health not good?",
    hint: "Enter a number from 0 to 30",
    type: "number",
    icon: "💪",
    min: 0,
    max: 30,
    step: 1,
  },
  {
    name: "MentalHealth",
    label: "In the past 30 days, how many days was your mental health not good?",
    hint: "Enter a number from 0 to 30",
    type: "number",
    icon: "🧘",
    min: 0,
    max: 30,
    step: 1,
  },
  {
    name: "DiffWalking",
    label: "Do you have serious difficulty walking or climbing stairs?",
    type: "radio",
    options: ["Yes", "No"],
    icon: "🚶",
  },
  {
    name: "Sex",
    label: "What is your biological sex?",
    type: "radio",
    options: ["Male", "Female"],
    icon: "🧬",
  },
  {
    name: "AgeCategory",
    label: "What is your age group?",
    type: "select",
    icon: "🎂",
    options: [
      "18-24", "25-29", "30-34", "35-39", "40-44",
      "45-49", "50-54", "55-59", "60-64", "65-69",
      "70-74", "75-79", "80 or older",
    ],
  },
  {
    name: "Race",
    label: "How do you identify your race / ethnicity?",
    type: "select",
    icon: "🌍",
    options: [
      "White", "Black", "Asian", "Hispanic",
      "American Indian/Alaskan Native", "Other",
    ],
  },
  {
    name: "Diabetic",
    label: "Have you been told you have diabetes?",
    type: "select",
    icon: "🩸",
    options: ["Yes", "No", "No, borderline diabetes", "Yes (during pregnancy)"],
  },
  {
    name: "PhysicalActivity",
    label: "Did you do any physical activity or exercise in the past 30 days (outside your job)?",
    type: "radio",
    options: ["Yes", "No"],
    icon: "🏃",
  },
  {
    name: "GenHealth",
    label: "How would you rate your general health?",
    type: "select",
    icon: "❤️‍🩹",
    options: ["Excellent", "Very good", "Good", "Fair", "Poor"],
  },
  {
    name: "SleepTime",
    label: "On average, how many hours of sleep do you get in a 24-hour period?",
    hint: "Enter a number from 1 to 24",
    type: "number",
    icon: "😴",
    min: 1,
    max: 24,
    step: 1,
  },
  {
    name: "Asthma",
    label: "Do you have asthma?",
    type: "radio",
    options: ["Yes", "No"],
    icon: "🫁",
  },
  {
    name: "KidneyDisease",
    label: "Do you have kidney disease (not including kidney stones, bladder infection, or incontinence)?",
    type: "radio",
    options: ["Yes", "No"],
    icon: "🫘",
  },
  {
    name: "SkinCancer",
    label: "Have you been told you have skin cancer?",
    type: "radio",
    options: ["Yes", "No"],
    icon: "🔬",
  },
];

const STEPS_PER_PAGE = 3;
const totalPages = Math.ceil(fields.length / STEPS_PER_PAGE);

function buildReportSummary(data) {
  const riskItems = [];
  if (data.HeartDisease === 'Yes') riskItems.push('existing heart disease');
  if (data.Stroke === 'Yes') riskItems.push('history of stroke');
  if (data.Smoking === 'Yes') riskItems.push('smoking');
  if (data.AlcoholDrinking === 'Yes') riskItems.push('heavy drinking');
  if (data.DiffWalking === 'Yes') riskItems.push('mobility difficulty');
  if (data.Diabetic && data.Diabetic !== 'No') riskItems.push('diabetes');
  if (data.PhysicalHealth > 15) riskItems.push('poor physical health');
  if (data.MentalHealth > 15) riskItems.push('poor mental health');

  let riskLevel = 'Low risk';
  if (riskItems.length >= 5) riskLevel = 'High risk';
  else if (riskItems.length >= 2) riskLevel = 'Moderate risk';

  const conditionText = `Based on your inputs, ${riskLevel} (${riskItems.join(', ') || 'no strong risk factors'}).`;

  return {
    summary: conditionText,
    riskLevel,
    factors: riskItems,
    age: data.AgeCategory,
    generalHealth: data.GenHealth,
  };
}

export default function Diagnosis() {
  const {
    register,
    handleSubmit,
    trigger,
    watch,
    formState: { errors },
  } = useForm({ mode: "onTouched" });
   const axiosSecure =useAxiosSecure();
  const [page, setPage] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [submittedData, setSubmittedData] = useState(null);
   const { user,  } = useContext(authContext);
  const startIdx = page * STEPS_PER_PAGE;
  const currentFields = fields.slice(startIdx, startIdx + STEPS_PER_PAGE);
  const currentFieldNames = currentFields.map((f) => f.name);
// console.log(user)

  const onSubmit = async (data) => {
    // Data is ready to POST to your backend/DB
    // e.g. fetch('/api/health-records', { method: 'POST', body: JSON.stringify(data) })
    console.log("Form Data (ready for DB):", data);
     const res = await axiosSecure.post("/api/ml/predict", data);

      const diagnosisPayload = {
      userInfo: {
        name: user.displayName
,   // 🔥 replace with real user
        email:  user.email

      },
      inputData: data,
      mlResult: res.data,
      createdAt: new Date()
    };

    // 🔥 3. Send to backend (NEW API)
    await axiosSecure.post("/api/patient/diagnosis", diagnosisPayload);


    
    const report = buildReportSummary(data);
    localStorage.setItem('latestHeartReport', JSON.stringify(report));
    setSubmittedData(data);
    setSubmitted(true);
  };

  const handleNext = async () => {
    const valid = await trigger(currentFieldNames);
    if (valid) setPage((p) => p + 1);
  };

  const handleBack = () => setPage((p) => p - 1);

  const progress = Math.round(((page) / totalPages) * 100);

  if (submitted) {
    return <SuccessScreen data={submittedData} onReset={() => { setSubmitted(false); setPage(0); }} />;
  }

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ background: "#f8fafc" }}
    >
      {/* Header */}
      <div
        className="py-10 px-4 text-center relative overflow-hidden"
        style={{
          background: "linear-gradient(135deg, #0f172a 0%, #1e3a5f 50%, #0e7490 100%)",
        }}
      >
        <div
          className="absolute -top-12 -left-12 w-56 h-56 rounded-full opacity-10"
          style={{ background: "radial-gradient(circle, #38bdf8, transparent)" }}
        />
        <div
          className="absolute -bottom-8 -right-8 w-72 h-72 rounded-full opacity-10"
          style={{ background: "radial-gradient(circle, #e11d48, transparent)" }}
        />
        <div className="relative z-10">
          <span className="text-4xl mb-3 block animate-pulse">🫀</span>
          <h1
            className="text-3xl md:text-4xl font-extrabold text-white tracking-tight"
            style={{ fontFamily: "'Georgia', serif" }}
          >
            Heart Health Assessment
          </h1>
          <p className="text-cyan-200 mt-2 text-sm max-w-md mx-auto">
            Please answer all questions honestly. Your responses help us understand your heart health risk factors.
          </p>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="bg-white border-b border-slate-100 px-4 py-3 sticky top-0 z-20 shadow-sm">
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-xs text-slate-500 font-medium">
              Section {page + 1} of {totalPages}
            </span>
            <span className="text-xs font-semibold" style={{ color: "#0891b2" }}>
              {progress}% complete
            </span>
          </div>
          <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
            <div
              className="h-1.5 rounded-full transition-all duration-500"
              style={{
                width: `${progress}%`,
                background: "linear-gradient(90deg, #0891b2, #e11d48)",
              }}
            />
          </div>
          {/* Step dots */}
          <div className="flex justify-between mt-2">
            {Array.from({ length: totalPages }).map((_, i) => (
              <div
                key={i}
                className="h-1.5 rounded-full flex-1 mx-0.5 transition-all duration-300"
                style={{
                  background: i < page ? "#0891b2" : i === page ? "#0e7490" : "#e2e8f0",
                }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Form Body */}
      <div className="flex-1 flex items-start justify-center py-8 px-4">
        <div className="w-full max-w-2xl">
          <form onSubmit={handleSubmit(onSubmit)} noValidate>
            <div className="space-y-5">
              {currentFields.map((field, idx) => (
                <FormField
                  key={field.name}
                  field={field}
                  register={register}
                  errors={errors}
                  watch={watch}
                  animDelay={idx * 80}
                />
              ))}
            </div>

            {/* Navigation Buttons */}
            <div className="flex gap-3 mt-8">
              {page > 0 && (
                <button
                  type="button"
                  onClick={handleBack}
                  className="btn flex-1 bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 rounded-xl font-semibold"
                >
                  ← Back
                </button>
              )}
              {page < totalPages - 1 ? (
                <button
                  type="button"
                  onClick={handleNext}
                  className="btn flex-1 text-white font-bold rounded-xl border-none shadow-md"
                  style={{
                    background: "linear-gradient(90deg, #0891b2, #0e7490)",
                  }}
                >
                  Continue →
                </button>
              ) : (
                <button
                  type="submit"
                  className="btn flex-1 text-white font-bold rounded-xl border-none shadow-md"
                  style={{
                    background: "linear-gradient(90deg, #0891b2, #e11d48)",
                  }}
                >
                  🫀 Submit Assessment
                </button>
              )}
            </div>

            <p className="text-center text-xs text-slate-400 mt-4">
              All fields are required to submit.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}

// ─── Individual Field Renderer ────────────────────────────────────────────────
function FormField({ field, register, errors, watch, animDelay }) {
  const error = errors[field.name];

  const validationRules = {
    required: "This field is required.",
    ...(field.type === "number" && {
      min: { value: field.min, message: `Minimum value is ${field.min}` },
      max: { value: field.max, message: `Maximum value is ${field.max}` },
      valueAsNumber: true,
    }),
  };

  return (
    <div
      className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5 transition-all duration-200 hover:shadow-md hover:border-cyan-100"
      style={{
        animationDelay: `${animDelay}ms`,
      }}
    >
      <div className="flex items-start gap-3 mb-3">
        <span className="text-xl mt-0.5">{field.icon}</span>
        <div>
          <label className="font-semibold text-slate-700 text-sm leading-snug block">
            {field.label}
          </label>
          {field.hint && (
            <p className="text-xs text-slate-400 mt-0.5">{field.hint}</p>
          )}
        </div>
      </div>

      {/* Radio */}
      {field.type === "radio" && (
        <div className="flex gap-3 flex-wrap ml-8">
          {field.options.map((opt) => {
            const checked = watch(field.name) === opt;
            return (
              <label
                key={opt}
                className={`flex items-center gap-2 cursor-pointer px-4 py-2 rounded-xl border text-sm font-medium transition-all duration-150 select-none ${
                  checked
                    ? "border-cyan-500 bg-cyan-50 text-cyan-700"
                    : "border-slate-200 bg-slate-50 text-slate-600 hover:border-cyan-300 hover:bg-cyan-50/40"
                }`}
              >
                <input
                  type="radio"
                  value={opt}
                  className="hidden"
                  {...register(field.name, { required: "This field is required." })}
                />
                <span
                  className={`w-3.5 h-3.5 rounded-full border-2 flex items-center justify-center transition-all ${
                    checked ? "border-cyan-500" : "border-slate-300"
                  }`}
                >
                  {checked && (
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 block" />
                  )}
                </span>
                {opt}
              </label>
            );
          })}
        </div>
      )}

      {/* Select */}
      {field.type === "select" && (
        <div className="ml-8">
          <select
            className={`select w-full border rounded-xl text-sm bg-slate-50 text-slate-700 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition-all ${
              error ? "border-red-300 bg-red-50" : "border-slate-200"
            }`}
            defaultValue=""
            {...register(field.name, { required: "This field is required." })}
          >
            <option value="" disabled>
              — Select an option —
            </option>
            {field.options.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      )}

      {/* Number */}
      {field.type === "number" && (
        <div className="ml-8">
          <input
            type="number"
            step={field.step}
            min={field.min}
            max={field.max}
            placeholder={`${field.min} – ${field.max}`}
            className={`input w-full border rounded-xl text-sm bg-slate-50 text-slate-700 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition-all ${
              error ? "border-red-300 bg-red-50" : "border-slate-200"
            }`}
            {...register(field.name, {
              required: "This field is required.",
              min: { value: field.min, message: `Minimum is ${field.min}` },
              max: { value: field.max, message: `Maximum is ${field.max}` },
              valueAsNumber: true,
            })}
          />
        </div>
      )}

      {/* Error */}
      {error && (
        <p className="text-xs text-red-500 mt-2 ml-8 flex items-center gap-1">
          <span>⚠️</span> {error.message}
        </p>
      )}
    </div>
  );
}

// ─── Success Screen ───────────────────────────────────────────────────────────
function SuccessScreen({ data, onReset }) {
  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center px-4"
      style={{ background: "#f8fafc" }}
    >
      <div className="bg-white rounded-3xl shadow-lg border border-slate-100 p-10 max-w-lg w-full text-center">
        <div className="text-6xl mb-4 animate-bounce">🫀</div>
        <h2
          className="text-2xl font-extrabold text-slate-800 mb-2"
          style={{ fontFamily: "'Georgia', serif" }}
        >
          Assessment Submitted!
        </h2>
        <p className="text-slate-500 text-sm mb-6">
          Thank you for completing the heart health assessment. Your responses have been recorded and you can view your result in My Report section.
        </p>

        {/* Preview of submitted data */}
        <div className="bg-slate-50 rounded-2xl p-4 text-left mb-6 border border-slate-100 max-h-60 overflow-y-auto">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">
            Submitted Data (DB Payload)
          </p>
          <div className="space-y-1.5">
            {Object.entries(data).map(([key, val]) => (
              <div key={key} className="flex justify-between text-xs">
                <span className="text-slate-500 font-medium">{key}</span>
                <span className="text-slate-700 font-semibold">{String(val)}</span>
              </div>
            ))}
          </div>
        </div>

        <button
          onClick={onReset}
          className="btn w-full text-white font-bold rounded-xl border-none"
          style={{ background: "linear-gradient(90deg, #0891b2, #0e7490)" }}
        >
          ↩ Submit Another Response
        </button>
      </div>
    </div>
  );
}