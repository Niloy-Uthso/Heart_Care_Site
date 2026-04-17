import React from 'react';
import { useContext, useRef, useState } from "react";
 
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { FcGoogle } from "react-icons/fc";
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import Lottie from 'lottie-react';
import loginLottie from '../assets/Lottie/login.json'
import Swal from 'sweetalert2'
import useAxiosSecure from '../api/axiosInstance';
import { AuthContext } from '../context/AuthContext';
const Login = () => {
    const { singInUser, singInWithGoogle,setRole } = useContext(AuthContext)
    const navigate = useNavigate()
    const location = useLocation()
    const [error, setError] = useState("")
    const [success, setSuccess] = useState(false);
    const [loginError, setLoginError] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const emailRef = useRef();
    const axiosSecure=useAxiosSecure()
    const handleLogin = (e) => {

        e.preventDefault()
        const email = e.target.email.value
        const password = e.target.password.value
        // console.log(email, password);
        setSuccess(false);
        setLoginError('');

        singInUser(email, password)
            .then(result => {
                // console.log(result.user);
                Swal.fire({
                    title: 'Success!',
                    text: 'Login successful!!',
                    icon: 'success',
                    confirmButtonText: 'Ok'
                });
                e.target.reset()
                navigate(location.state?.from || '/')

            })
            .catch(error => {
                setError({ message: 'User email & password is not valid!!' });
            })

    }
    // const HandleWithGoogle = () => {
    //     singInWithGoogle()
    //         .then(result => {
    //             Swal.fire({
    //                 title: 'Success!',
    //                 text: 'Login successful!!',
    //                 icon: 'success',
    //                 confirmButtonText: 'Ok'
    //             });
    //             navigate(location.state?.from || '/')
    //         })
    // }
//     const HandleWithGoogle = async () => {
//   try {
//     const result = await singInWithGoogle();
//     const user = result.user;

//     // 🔥 Prepare payload
//     const userPayload = {
//       name: user.displayName,
//       email: user.email,
//       image: user.photoURL,
//       createdAt: new Date()
//     };

//     // 🔥 Save user to backend (with duplicate check handled in backend)
//     const res = await axiosSecure.post("/create/users", userPayload);

//     // Optional: you can check response
//     if (res.data?.inserted) {
//       console.log("New user created");
//     } else {
//       console.log("User already exists");
//     }

//     // ✅ Success alert
//     Swal.fire({
//       title: "Success!",
//       text: "Login successful!",
//       icon: "success",
//       confirmButtonText: "Ok"
//     });

//     navigate(location.state?.from || "/");

//   } catch (error) {
//     console.error(error);

//     Swal.fire({
//       title: "Error!",
//       text: "Login failed",
//       icon: "error",
//       confirmButtonText: "Ok"
//     });
//   }
// };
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
        <div className="min-h-screen bg-gradient-to-r from-blue-50 via-white to-indigo-50 flex items-center justify-center p-4">
            <div className="w-full max-w-6xl bg-white/90 rounded-3xl shadow-2xl border border-indigo-100 overflow-hidden grid md:grid-cols-2">
                <div className="hidden md:block p-8 bg-sky-100">
                    <Lottie animationData={loginLottie} loop={true} />
                </div>

                <div className="p-8 md:p-12">
                    <h1 className="text-[#1E2A47] text-4xl md:text-5xl font-extrabold mb-4">Welcome Back</h1>
                    <p className="text-[#334155] mb-8">Sign in to continue to your app dashboard.</p>

                    <form onSubmit={handleLogin} className="space-y-5">
                        <div className="form-control">
                            <label className="label">
                                <span className="label-text font-semibold text-sm">Email</span>
                            </label>
                            <input type="email" name="email" ref={emailRef} placeholder="you@example.com" className="input input-bordered w-full bg-white text-[#1E2A47]" required />
                        </div>

                        <div className="form-control relative">
                            <label className="label">
                                <span className="label-text font-semibold text-sm">Password</span>
                            </label>
                            <input type={showPassword ? 'text' : 'password'} name="password" placeholder="********" className="input input-bordered w-full bg-white text-[#1E2A47] pr-10" required />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="btn btn-xs absolute right-2 top-8 bg-white text-[#1E2A47] hover:bg-[#1E2A47] hover:text-white">
                                {showPassword ? <FaEye /> : <FaEyeSlash />}
                            </button>
                        </div>

                        <div onClick={() => navigate('/forgetpass')} className="flex justify-between items-center">
                            <label className="text-sm text-[#475569] hover:text-[#1E2A47] cursor-pointer">Forgot Password?</label>
                        </div>

                        <button className="btn w-full rounded-xl text-black border-none hover:text-white" style={{
                    background: "linear-gradient(90deg, #0891b2, #0e7490)",
                  }}>Login Now</button>

                        {error && <p className="text-red-500 text-sm">{error.message}</p>}

                        <p className="text-sm text-[#475569]">
                            New here? <Link to='/register' className="text-[#1E2A47] font-semibold hover:underline">Create an account</Link>
                        </p>
                    </form>

                    <div className="mt-6 border-t pt-6">
                        <div className="flex items-center justify-center gap-2 text-sm text-[#475569] mb-3">or continue with</div>
                        <div className="flex justify-center gap-3">
                            <FcGoogle className="h-8 w-8" />
                            <button onClick={HandleWithGoogle} className="btn btn-sm rounded-full border hover:bg-[#1E2A47] hover:text-white" style={{
                    background: "linear-gradient(90deg, #0891b2, #0e7490)",
                  }}>Google Sign In</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;