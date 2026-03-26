import React from 'react';
import logo2 from '../assets/logo/FooterLogo.gif'
import { FaSquareXTwitter } from "react-icons/fa6";
const Footer = () => {
    return (
        <div className='bg-gradient-to-b from-blue-800 via-blue-700 to-blue-800 text-white'>
            <div className="max-w-7xl mx-auto px-6 py-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Logo and Contact */}
                    <div className="text-center md:text-left">
                        <div className="flex items-center justify-center md:justify-start gap-3 mb-4">
                            <img className='w-16 h-16 rounded-full border-2 border-white' src={logo2} alt="Logo" />
                            <h1 className="font-bold text-xl">Heart Care</h1>
                        </div>
                        <p className="text-sm text-blue-200 mb-4">
                            39/2 Muktijoddha sarak, Narayanganj<br />
                            Phone: +8801644898184<br />
                            Email: ShafiSiyam674@gmail.com
                        </p>
                        <div className="flex justify-center md:justify-start gap-3">
                            <a href="https://www.facebook.com/ShafiSiyam674/" target="_blank" rel="noopener noreferrer" className="hover:scale-110 transition-transform">
                                <img src="https://img.icons8.com/?size=32&id=uLWV5A9vXIPu&format=png" alt="Facebook" />
                            </a>
                            <a href="https://x.com/SiyamShafi7025" target="_blank" rel="noopener noreferrer" className="hover:scale-110 transition-transform">
                                <FaSquareXTwitter size={32} className="text-white" />
                            </a>
                            <a href="https://www.youtube.com/@NadirOnTheGoBangla" target="_blank" rel="noopener noreferrer" className="hover:scale-110 transition-transform">
                                <img src="https://img.icons8.com/?size=32&id=19318&format=png" alt="YouTube" />
                            </a>
                            <a href="https://www.instagram.com/shafi_siyam/" target="_blank" rel="noopener noreferrer" className="hover:scale-110 transition-transform">
                                <img src="https://img.icons8.com/?size=32&id=Xy10Jcu1L2Su&format=png" alt="Instagram" />
                            </a>
                        </div>
                    </div>

                    {/* Useful Links */}
                    <div className="hidden md:block text-center md:text-left">
                        <h3 className="text-lg font-semibold mb-4">Useful Links</h3>
                        <ul className="space-y-2 text-sm">
                            <li><a href="#" className="hover:text-blue-200 transition-colors">Home</a></li>
                            <li><a href="#" className="hover:text-blue-200 transition-colors">About Us</a></li>
                            <li><a href="#" className="hover:text-blue-200 transition-colors">Doctors</a></li>
                            <li><a href="#" className="hover:text-blue-200 transition-colors">Contact</a></li>
                        </ul>
                    </div>

                    {/* Drop a Message */}
                    <div className="text-center md:text-left">
                        <h3 className="text-lg font-semibold mb-4">Drop a Message</h3>
                        <input
                            className="w-full max-w-xs px-3 py-2 rounded-md text-black mb-3"
                            placeholder="Enter your message"
                            type="text"
                        />
                        <button className="w-full max-w-xs bg-white text-blue-800 hover:bg-blue-100 transition-colors py-2 rounded-md font-medium">
                            Send
                        </button>
                    </div>
                </div>

                <hr className="my-6 border-blue-600" />
                <p className="text-center text-sm text-blue-200">© 2026 Heart Care. All rights reserved.</p>
            </div>
        </div>
    );
};

export default Footer;