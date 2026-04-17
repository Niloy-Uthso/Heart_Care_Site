import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FcGoogle } from "react-icons/fc";
import { FaEye, FaEyeSlash } from 'react-icons/fa';
 
import Lottie from 'lottie-react';
import registerLottie from '../assets/Lottie/register.json';
import Swal from 'sweetalert2';
import axios from "axios";
import useAxiosSecure from '../api/axiosInstance';
import { AuthContext } from '../context/AuthContext';

const Register = () => {
    const { createUser, manageProfile, singInWithGoogle ,setRole} = useContext(AuthContext);

    const [error, setError] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    const navigate = useNavigate();
    const axiosSecure = useAxiosSecure();
    // ✅ FIXED (proper async function)
    const handleRegister = async (e) => {
        e.preventDefault();
        setError("");

        const name = e.target.name.value;
        const email = e.target.email.value;
        const password = e.target.password.value;
        const image = e.target.image.value;

        // 🔒 Validation
        if (password.length < 6) {
            setError("Password must contain at least 6 characters");
            return;
        }
        if (!/[a-z]/.test(password)) {
            setError("Password must contain at least one lowercase letter");
            return;
        }
        if (!/[A-Z]/.test(password)) {
            setError("Password must contain at least one uppercase letter");
            return;
        }

        try {
            // ✅ Firebase create user
            await createUser(email, password);

            // ✅ Update profile
            await manageProfile(name, image);

            // 🔥 Send to backend (AXIOS)
            const userData = {
                name,
                email,
                image,
                createdAt: new Date()
            };

            const res = await axiosSecure.post(
                "/users/create",
                userData
            );

            console.log("Backend response:", res.data);

            if (!res.data.inserted) {
                console.log("User already exists in DB");
            }

            // ✅ Success alert
            Swal.fire({
                title: 'Success!',
                text: 'Registration successful!!',
                icon: 'success',
                confirmButtonText: 'Ok'
            });
              setRole("user");
            navigate('/');

        } catch (ero) {
            console.error("Error:", ero.message);

            if (ero.message.includes('auth/email-already-in-use')) {
                setError('User already exists');
            } else {
                setError('Something went wrong. Try again.');
            }
        }
    };

    const HandleWithGoogle = async () => {
        try {
            const result = await singInWithGoogle();

            const user = result.user;

            // 🔥 Save Google user to backend
            await axiosSecure.post("/users/create", {
                name: user.displayName,
                email: user.email,
                image: user.photoURL,
                createdAt: new Date()
            });

            Swal.fire({
                title: 'Success!',
                text: 'Registration successful!!',
                icon: 'success',
                confirmButtonText: 'Ok'
            });
                setRole("user");
            navigate('/');

        } catch (error) {
            console.log(error);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-r from-purple-50 via-white to-rose-50 flex items-center justify-center p-4">
            <div className="w-full max-w-6xl bg-white/90 rounded-3xl shadow-2xl border border-rose-100 overflow-hidden grid md:grid-cols-2">

                <div className="hidden md:block p-8 bg-rose-100">
                    <Lottie animationData={registerLottie} loop={true} />
                </div>

                <div className="p-8 md:p-12">
                    <h1 className="text-[#1E2A47] text-4xl md:text-5xl font-extrabold mb-4">
                        Create an Account
                    </h1>

                    <p className="text-[#334155] mb-8">
                        Enter your details to get started with your free account.
                    </p>

                    <form onSubmit={handleRegister} className="space-y-5">

                        <input type="text" name="name" placeholder="Full name"
                            className="input input-bordered w-full" required />

                        <input type="email" name="email" placeholder="you@example.com"
                            className="input input-bordered w-full" required />

                        <input type="text" name="image" placeholder="Photo URL"
                            className="input input-bordered w-full" required />

                        <div className="relative">
                            <input
                                type={showPassword ? 'text' : 'password'}
                                name="password"
                                placeholder="********"
                                className="input input-bordered w-full pr-10"
                                required
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-2 top-2"
                            >
                                {showPassword ? <FaEye /> : <FaEyeSlash />}
                            </button>
                        </div>

                        {error && <p className="text-red-500">{error}</p>}

                        <button className="btn w-full bg-cyan-600 text-white">
                            Register
                        </button>

                        <p>
                            Already have an account?
                            <Link to="/login" className="text-blue-600 ml-1">
                                Login
                            </Link>
                        </p>
                    </form>

                    <div className="mt-6">
                        <button onClick={HandleWithGoogle} className="btn w-full">
                            <FcGoogle className="mr-2" /> Google Sign In
                        </button>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Register;