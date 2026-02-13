'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
// Adjust the path to where you saved FloatingLabelInput
import FloatingLabelInput from '../components/FloatingLabelInput';

export default function Login() {
  const [formData, setFormData] = useState({ email: '', pass: '' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="text-white flex flex-col items-center justify-center">
      <div className="w-full flex flex-col lg:flex-row items-center justify-center">
        {/* Left Side */}
        <div className="bg-[#0c1014] w-full border-b border-b-[#3d4f5c] lg:border-b-0 lg:border-r lg:border-r-[#3d4f5c] lg:min-h-screen flex lg:w-[53%] flex-col lg:pr-4">

          {/* Logo */}
          <div className="flex justify-center p-8 lg:block lg:pl-10 lg:pt-10 lg:mb-3 lg:mr-10 lg:p-0">
            <Image
              src='/svgs/instagram.svg'
              alt="Instagram"
              width={96}
              height={96}
              className='w-18 h-18 lg:w-24 lg:h-24'
            />
          </div>

          {/* Headline */}
          <div className="hidden lg:flex mx-auto max-w-150 flex-col items-center justify-center text-center font-sans">
            <h1 className="text-white text-4xl font-semibold tracking-tight leading-[1.8]">
              See everyday moments from your{' '}
              <span className="text-transparent bg-clip-text bg-linear-to-r from-[#FF4D00] to-[#D600BE]">
                close friends
              </span>
              <span>.</span>
            </h1>
          </div>

          {/* Image */}
          <div className="hidden lg:flex justify-center ">
            <img
              src="/images/login_desktop.png"
              alt="Instagram App"
              className="max-h-[45vh] object-contain"
            />
          </div>
        </div>

        {/* Right Side */}
        <div className="bg-[#152127] min-h-[calc(100vh-100px)] lg:min-h-screen flex-1 w-full flex flex-col items-center justify-center py-10 lg:py-0">
          <div className="w-[85%] flex flex-col mb-4 max-w-xl">
            <div className="font-semibold text-white mb-5 text-[18px]">Log in to Instagram</div>

            {/* Login Form */}
            <form className="w-full flex flex-col items-center" onSubmit={(e) => e.preventDefault()}>
              <FloatingLabelInput
                type="text"
                name="email"
                label="Mobile number, username or email address"
                value={formData.email}
                onChange={handleChange}
              />
              <FloatingLabelInput
                type="password"
                name="pass"
                label="Password"
                value={formData.pass}
                onChange={handleChange}
              />

              {/* Log in Button */}
              <button
                disabled={!formData.email && !formData.pass && formData.pass.length < 6}
                className={`w-full font-semibold text-[14px] py-3 rounded-full mt-4 transition-all duration-200 ease-in-out
                                    ${formData.email && formData.pass && formData.pass.length >= 6
                    ? "bg-[#0095f6] hover:bg-[#1877f2] text-white cursor-pointer shadow-md"
                    : "bg-[#0095f6]/50 text-white/50 cursor-default"
                  }`}
              >
                Log in
              </button>

              {/* Forgotten Password */}
              <Link
                href="/accounts/password/reset/"
                className="mb-5 block w-full text-center font-semibold text-[14px] py-3 rounded-full mt-4 text-white hover:bg-[#2d383d] transition-colors duration-200"
              >
                Forgotten password?
              </Link>
            </form>

            {/* Facebook Login */}
            <button className="mt-10 w-full border border-[#445664] hover:bg-white/10 flex items-center justify-center gap-2 font-semibold text-[14px] hover:text-white py-[7px] rounded-[20px] transition-colors mb-3">
              <Image src="/svgs/facebook.svg" alt="Facebook" width={16} height={16} className="w-4 h-4" />
              Log in with Facebook
            </button>

            {/* Create New Account */}
            <Link
              href="/accounts/emailsignup/"
              className="w-full border border-[#4599ff] hover:bg-white/10 text-[#4599ff] font-semibold text-[14px] py-[7px] rounded-[20px] text-center transition-colors block"
            >
              Create new account
            </Link>
          </div>

          {/* Meta Footer */}
          <Image src="/svgs/meta.svg" alt="Meta" width={60} height={30} className="w-[60px] mt-3" />
        </div>
      </div>
    </div>
  );
}