import { useState } from 'react';
import { ChangeEvent, FormEvent} from "react";
import React from "react";
import { motion, AnimatePresence } from 'framer-motion';


type loginProp = {
  handleLoginClose : () => void;
  setLogin: (value: boolean) => void;
  setIsLoggedIn: (value: boolean) => void;
  setAlert: (value: boolean) => void;
}

type loginData = {
    email: string;
    password: string;
}

type loginError = {
    email?: string;
    password?: string;
}

export default function Login({handleLoginClose, setLogin, setIsLoggedIn, setAlert}: loginProp) {
    const [formData, setFormData] = useState<loginData>({
      email: "",
      password: ""
    });
    const [error, setError] = useState<loginError>({});
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [isLoggedIn, setIsLoggedInLocal] = useState(() => {
      return localStorage.getItem("isLoggedIn") === "true";
    });

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
      const { name, value } = e.target;
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    };

    const validate = (): loginError => {
      const newErrors: loginError = {};
      if (!formData.email.includes("@")) {
        newErrors.email = "Valid email is required";
      }
      if (!formData.password || formData.password.length < 6) {
        newErrors.password = "Password must be at least 6 characters";
      }
      return newErrors;
    };

    const handleSubmit = async (e: FormEvent) => {
      e.preventDefault();
      const validationErrors = validate();
      
      if (Object.keys(validationErrors).length > 0) {
        setError(validationErrors);
       return;
      }
      setLoading(true);
      await new Promise((resolve) => setTimeout(resolve, 2000));
      setIsLoggedInLocal(true);
        localStorage.setItem("isLoggedIn", "true");
        setIsLoggedIn(true);
        setLogin(false);
        setAlert(true);
    };

    return (
      <AnimatePresence>
      <motion.div 
      initial={{scale: 0.8, opacity: 0}}
      animate={{scale: 1, opacity: 1}}
      exit={{scale: 0.8, opacity: 0}}
      transition={{duration: 0.4}}
      className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 py-10 px-6 sm:px-8 md:px-10 bg-neutral-900 inset-shadow-sm rounded-lg inset-shadow-neutral-100 w-full max-w-md p-8 rounded-xl ">
          <div className="flex items-center mb-6">
            <button onClick={handleLoginClose} className="text-neutral-400 justify-self-start hover:text-neutral-600">
              <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" fill="currentColor" className="bi bi-arrow-left-short" viewBox="0 0 16 16">
                <path fillRule="evenodd" d="M12 8a.5.5 0 0 1-.5.5H5.707l2.147 2.146a.5.5 0 0 1-.708.708l-3-3a.5.5 0 0 1 0-.708l3-3a.5.5 0 1 1 .708.708L5.707 7.5H11.5a.5.5 0 0 1 .5.5" />
              </svg>
            </button>
            <h2 className="text-3xl font-bold text-neutral-200 text-center grow-1">Sign in to IvL</h2>
          </div>
          <form onSubmit={handleSubmit} className={`space-y-6 ${isLoggedIn}`}>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-neutral-200">Email address</label>
              <input
                type="email"
                name="email"
                placeholder='Email'
                id="email"
                autoComplete="email"
                value={formData.email}
                onChange={handleChange}
                className={`mt-1 block w-full px-3 py-2 border ${error.email ? 'border-red-500' : 'border-gray-300'} rounded-md shadow-neutral-400 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-transparent text-neutral-300`}
              />
              {error.email && <p className="text-red-500 text-xs mt-1">{error.email}</p>}
            </div>
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-neutral-200">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder='password'
                  id="password"
                  autoComplete="current-password"
                  value={formData.password}
                  onChange={handleChange}
                  className={`mt-1 block w-full px-3 py-2 border ${error.password ? 'border-red-500' : 'border-gray-300'} text-neutral-300 rounded-md shadow-neutral-400 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-2 top-2 text-neutral-200 hover:text-neutral-400"
                  tabIndex={-1}
                >
                  {showPassword ? (
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 16 16"><path d="M16 8s-3-5.5-8-5.5S0 8 0 8s3 5.5 8 5.5S16 8 16 8zM8 13c-4.418 0-7.364-4.052-7.938-4.857a.5.5 0 0 1 0-.286C.636 7.052 3.582 3 8 3c4.418 0 7.364 4.052 7.938 4.857a.5.5 0 0 1 0 .286C15.364 10.948 12.418 15 8 15z"/><path d="M8 5a3 3 0 1 0 0 6 3 3 0 0 0 0-6z"/></svg>
                  ) : (
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 16 16"><path d="M13.359 11.238l2.122 2.122a.5.5 0 0 1-.707.707l-2.122-2.122A7.013 7.013 0 0 1 8 13c-4.418 0-7.364-4.052-7.938-4.857a.5.5 0 0 1 0-.286C.636 7.052 3.582 3 8 3c1.306 0 2.55.418 3.641 1.238l-1.415 1.415A5.978 5.978 0 0 0 8 5c-3.314 0-6 3.134-6 3.134s2.686 3.134 6 3.134c.86 0 1.68-.172 2.415-.488l1.415 1.415z"/></svg>
                  )}
                </button>
              </div>
              {error.password && <p className="text-red-500 text-xs mt-1">{error.password}</p>}
            </div>
            <motion.button
            whileTap={{scale: 0.9}}
              type="submit"
              className="flex place-items-center justify-center w-full py-2 px-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-md shadow focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
             {loading && (
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" className="bi bi-arrow-clockwise animate-spin" viewBox="0 0 16 16">
            <path fillRule="evenodd" d="M8 3a5 5 0 1 0 4.546 2.914.5.5 0 0 1 .908-.417A6 6 0 1 1 8 2z"/>
           <path d="M8 4.466V.534a.25.25 0 0 1 .41-.192l2.36 1.966c.12.1.12.284 0 .384L8.41 4.658A.25.25 0 0 1 8 4.466"/>
             </svg>)}
             <span>
              {loading ? "Loading..." : "Login"}
             </span>
            </motion.button>
          </form>
          <div className="mt-6 text-center text-neutral-400 text-xs">
            <span>Demo: Use any email and password (min 6 chars)</span>
          </div>
        </motion.div>
        </AnimatePresence>
    );
}