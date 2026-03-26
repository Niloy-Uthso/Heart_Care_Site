import { useContext, useState, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { authContext } from "../Components/AuthProvider";
import { sendPasswordResetEmail, fetchSignInMethodsForEmail } from "firebase/auth";
import { auth } from "../Firebase/FirebaseInt";
import Swal from "sweetalert2";
import Lottie from 'lottie-react';
import loginLottie from '../assets/Lottie/login.json';

const ForgetPass = () => {
  const navigate = useNavigate();
  const emailRef = useRef();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleResetPassword = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const email = emailRef.current.value.trim();

    if (!email) {
      setError("Please enter your email address");
      setLoading(false);
      return;
    }

    try {
      // Check how the user signed up
      const signInMethods = await fetchSignInMethodsForEmail(auth, email);

      if (signInMethods.length === 0) {
        setError("No account found with this email address");
        setLoading(false);
        return;
      }

      // Check if user signed up with Google
      if (signInMethods.includes("google.com") && !signInMethods.includes("password")) {
        Swal.fire({
          title: "Google Account Detected",
          html: `<p>This email is linked to a Google account.</p><p style="margin-top: 10px; font-size: 14px;">To access your account:</p><p style="margin-top: 8px; font-size: 13px;"><strong>1.</strong> Go to Login page</p><p style="font-size: 13px;"><strong>2.</strong> Click "Sign in with Google"</p><p style="font-size: 13px;"><strong>3.</strong> Use your Google password to access</p>`,
          icon: "info",
          confirmButtonText: "Go to Login",
        }).then((result) => {
          if (result.isConfirmed) {
            navigate("/login");
          }
        });
        setLoading(false);
        return;
      }

      // Only password-based accounts can reset password
      if (!signInMethods.includes("password")) {
        setError("This account does not have password authentication enabled");
        setLoading(false);
        return;
      }

      // Send password reset email
      await sendPasswordResetEmail(auth, email);
      Swal.fire({
        title: "Success!",
        text: "Password reset link sent to your email. Please check your inbox and spam folder.",
        icon: "success",
        confirmButtonText: "Ok",
      });
      emailRef.current.value = "";
      setTimeout(() => navigate("/login"), 2000);
    } catch (err) {
      console.error("Error:", err);
      if (err.code === "auth/user-not-found") {
        setError("No account found with this email address");
      } else if (err.code === "auth/invalid-email") {
        setError("Please enter a valid email address");
      } else if (err.code === "auth/too-many-requests") {
        setError("Too many attempts. Please try again later.");
      } else {
        setError("Failed to send reset email. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-r from-blue-50 via-white to-indigo-50 flex items-center justify-center p-4">
      <div className="w-full max-w-6xl bg-white/90 rounded-3xl shadow-2xl border border-indigo-100 overflow-hidden grid md:grid-cols-2">
        <div className="hidden md:block p-8 bg-sky-100">
          <Lottie animationData={loginLottie} loop={true} />
        </div>

        <div className="p-8 md:p-12">
          <h1 className="text-[#1E2A47] text-4xl md:text-5xl font-extrabold mb-4">Forgot Password?</h1>
          <p className="text-[#334155] mb-8">No worries! Enter your email and we'll send you a link to reset your password.</p>

          <form onSubmit={handleResetPassword} className="space-y-5">
            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold text-sm">Email Address</span>
              </label>
              <input
                type="email"
                ref={emailRef}
                placeholder="you@example.com"
                className="input input-bordered w-full bg-white text-[#1E2A47]"
                required
              />
            </div>

            {error && (
              <div className="alert alert-error shadow-lg">
                <div>
                  <span className="text-sm">{error}</span>
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="btn w-full text-white font-bold rounded-xl border-none"
              style={{
                background: loading ? "#cbd5e1" : "linear-gradient(90deg, #0891b2, #0e7490)",
              }}
            >
              {loading ? "Sending..." : "Send Reset Link"}
            </button>

            <div className="alert alert-info shadow-lg text-sm">
              <div>
                <span>💡 <strong>Note:</strong> If you signed up with Google, sign in using the "Sign in with Google" button instead.</span>
              </div>
            </div>

            <div className="text-center mt-6">
              <p className="text-[#334155] text-sm">
                Remember your password?{" "}
                <Link to="/login" className="font-bold text-blue-600 hover:text-blue-700">
                  Sign In
                </Link>
              </p>
            </div>

            <div className="divider">OR</div>

            <p className="text-center text-[#334155] text-sm">
              Don't have an account?{" "}
              <Link to="/register" className="font-bold text-blue-600 hover:text-blue-700">
                Create One
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ForgetPass;