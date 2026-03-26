import React from 'react';
import { useContext, useState } from "react";
import { Link, useNavigate } from 'react-router-dom';
import { FcGoogle } from "react-icons/fc";
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import { authContext } from '../Components/AuthProvider';
import Lottie from 'lottie-react';
import registerLottie from '../assets/Lottie/register.json'
import Swal from 'sweetalert2'
const Register = () => {
    const {createUser,manageProfile,singInWithGoogle}=useContext(authContext)
    const [error,setError] = useState("")
    const [showPassword, setShowPassword] = useState(false);
    const navigate=useNavigate()
    const handleRegister=(e)=>{
        setError("")
        e.preventDefault();
        const name=e.target.name.value
        const email=e.target.email.value
        const password=e.target.password.value
        const image=e.target.image.value

      //  console.log(name,email,password,image);
       if(password.length < 6){
        setError("Password must contain at least 6 characters")
        return
    }
    if(!/[a-z]/.test(password)){
        setError("Password must contain at least one lowercase letter")
        return;
    }
    if(!/[A-Z]/.test(password)){
        setError("Password must contain at least one uppercase letter")
        return;
    }
        createUser(email,password)
        .then(result=>{
            return manageProfile(name,image)
        })
        .then(()=>{
            Swal.fire({
              title: 'Success!',
              text: 'Registration successful!!',
              icon: 'success',
              confirmButtonText: 'Ok'
          });
            navigate('/')
        })
        .catch(ero=>{
            // console.log("Error:",ero.message);
            if (ero.message.includes('auth/email-already-in-use')) {
                setError('User already in use'); 
            } else {
                setError('An error occurred. Please try again latter'); 
            }
        })
        
    }
    const HandleWithGoogle = () => {
        singInWithGoogle()
            .then(result => {
                Swal.fire({
                  title: 'Success!',
                  text: 'Registration successful!!',
                  icon: 'success',
                  confirmButtonText: 'Ok'
              });
                navigate('/')
            })
    }
    return (
        <div className="min-h-screen bg-gradient-to-r from-purple-50 via-white to-rose-50 flex items-center justify-center p-4">
            <div className="w-full max-w-6xl bg-white/90 rounded-3xl shadow-2xl border border-rose-100 overflow-hidden grid md:grid-cols-2">
                <div className="hidden md:block p-8 bg-rose-100">
                    <Lottie animationData={registerLottie} loop={true} />
                </div>

                <div className="p-8 md:p-12">
                    <h1 className="text-[#1E2A47] text-4xl md:text-5xl font-extrabold mb-4">Create an Account</h1>
                    <p className="text-[#334155] mb-8">Enter your details to get started with your free account.</p>

                    <form onSubmit={handleRegister} className="space-y-5">
                        <div className="form-control">
                            <label className="label">
                                <span className="label-text font-semibold text-sm">Name</span>
                            </label>
                            <input type="text" name="name" placeholder="Full name" className="input input-bordered w-full bg-white text-[#1E2A47]" required />
                        </div>

                        <div className="form-control">
                            <label className="label">
                                <span className="label-text font-semibold text-sm">Email</span>
                            </label>
                            <input type="email" name="email" placeholder="you@example.com" className="input input-bordered w-full bg-white text-[#1E2A47]" required />
                        </div>

                        <div className="form-control">
                            <label className="label">
                                <span className="label-text font-semibold text-sm">Photo URL</span>
                            </label>
                            <input type="text" name="image" placeholder="https://..." className="input input-bordered w-full bg-white text-[#1E2A47]" required />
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

                        {error && <p className="text-red-500 text-sm">{error}</p>}

                        <button className="btn w-full rounded-xl text-black border-none hover:text-white" style={{
                    background: "linear-gradient(90deg, #0891b2, #0e7490)",
                  }}>Register</button>

                        <p className="text-sm text-[#475569]">
                            Already have an account? <Link to='/login' className="text-[#1E2A47] font-semibold hover:underline">Login here</Link>
                        </p>
                    </form>

                    <div className="mt-6 border-t pt-6">
                        <div className="flex items-center justify-center gap-2 text-sm text-[#475569] mb-3">or sign in with</div>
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

export default Register;