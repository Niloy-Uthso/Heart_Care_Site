
import React, { useContext, useEffect, useState } from "react";
import useAxiosSecure from "../api/axiosInstance";
import { authContext } from "../Components/AuthProvider";

const PatientRequests = () => {
  const { user } = useContext(authContext);
  const axiosSecure = useAxiosSecure();

  const [requests, setRequests] = useState([]);

  useEffect(() => {
    if (!user?.email) return;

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

  return (
    <div className="min-h-screen bg-base-200 p-6">
      <h2 className="text-2xl font-bold mb-6">Patient Requests</h2>

      {requests.length === 0 ? (
        <p>No requests found</p>
      ) : (
        <div className="space-y-4">
          {requests.map((req, index) => (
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

              {/* 🔥 Doctor Response Input */}
              <div className="mt-4 flex gap-2">
                <input
                  type="text"
                  placeholder="Send meet link..."
                  className="input input-bordered w-full"
                />
                <button className="btn btn-primary">
                  Send
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default PatientRequests;

