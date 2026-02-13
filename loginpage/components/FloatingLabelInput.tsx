'use client';

import { useState } from "react";
import EyeIcon from "./EyeIcon";
import EyeSlashIcon from "./EyeSlashIcon";

interface FloatingLabelInputProps {
    type: string;
    name: string;
    label: string;
    value: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const FloatingLabelInput = ({ type, name, label, value, onChange }: FloatingLabelInputProps) => {
    const [isFocused, setIsFocused] = useState(false);
    const [isPasswordVisible, setIsPasswordVisible] = useState(false);

    const hasValue = value && value.length > 0;
    const isPasswordType = type === 'password';
    // Logic to toggle between 'text' and 'password' type for visibility
    const inputType = isPasswordType ? (isPasswordVisible ? 'text' : 'password') : type;

    return (
        <div className={`overflow-hidden relative w-full mb-3 bg-[#152127] border border-[#445664] rounded-[12px] focus-within:border-gray-400 hover:border-[#a4b0bc] transition-colors`}>
            <input
                type={inputType}
                name={name}
                className={`block w-full bg-transparent text-white text-[14px] pl-4 pr-10 outline-none h-[50px] leading-normal ${hasValue || isFocused ? 'pt-[20px] pb-[6px]' : 'py-[14px]'}`}
                onChange={onChange}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                value={value}
            />
            <span
                className={`absolute left-4 text-[#a8a8a8] pointer-events-none transition-all duration-200 ease-out origin-left truncate max-w-[calc(100%-45px)] ${hasValue || isFocused
                    ? 'top-[8px] text-[10px] transform scale-100'
                    : 'top-[16px] text-[14px]'
                    }`}
            >
                {label}
            </span>

            {/* Password Toggle Icon */}
            {isPasswordType && hasValue && (
                <button
                    type="button"
                    onClick={() => setIsPasswordVisible(!isPasswordVisible)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white cursor-pointer outline-none flex items-center justify-center p-1"
                >
                    {isPasswordVisible ? (
                        // Eye Slash (Hide)
                        <EyeSlashIcon className="w-4 h-4" />
                    ) : (
                        // Eye (Show)
                        <EyeIcon className="w-4 h-4" />
                    )}
                </button>
            )}
        </div>
    );
};

export default FloatingLabelInput;