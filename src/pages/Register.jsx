import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "../store/useStore";

const Register = () => {
  const setUser = useStore((state) => state.setUser);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    username: "",
    email: "",
    mobile: "",
    agreed: false,
  });

  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const tempErrors = {};
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phonePattern = /^\d{10}$/;

    if (!formData.name.trim()) {
      tempErrors.name = "Field is required";
    }
    if (!formData.username.trim() || /\s/.test(formData.username)) {
      tempErrors.username = "Field is required";
    }
    if (!emailPattern.test(formData.email)) {
      tempErrors.email = "Field is required";
    }
    if (!phonePattern.test(formData.mobile)) {
      tempErrors.mobile = "Field is required";
    }
    if (!formData.agreed) {
      tempErrors.agreed = "Check this box if you want to proceed";
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleFormSubmission = (event) => {
    event.preventDefault();
    if (validateForm()) {
      setUser(formData);
      navigate("/categories");
    }
  };

  return (
    <div className="flex min-h-screen bg-black text-white font-sans">
      <div className="hidden md:flex md:w-1/2 relative bg-cover bg-center items-end p-12 bg-[url('/src/assets/registration_bg.png')]">
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
        <h1 className="text-5xl font-black tracking-tight leading-tight z-10 max-w-md">
          Discover new things on Superapp
        </h1>
      </div>

      <div className="w-full md:w-1/2 flex flex-col justify-center items-center px-6 py-12">
        <div className="w-full max-w-md space-y-8">
          <div className="text-center">
            <h2 className="text-4xl font-serif text-green-500 tracking-wider font-normal">
              Super app
            </h2>
            <p className="text-gray-400 mt-2 text-sm">Create your new account</p>
          </div>

          <form onSubmit={handleFormSubmission} className="space-y-4">
            <div>
              <input
                type="text"
                placeholder="Name"
                className={`w-full bg-neutral-800 border ${errors.name ? 'border-red-600' : 'border-transparent'} rounded-md p-3 text-white focus:outline-none focus:border-green-500`}
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
              {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
            </div>

            <div>
              <input
                type="text"
                placeholder="UserName"
                className={`w-full bg-neutral-800 border ${errors.username ? 'border-red-600' : 'border-transparent'} rounded-md p-3 text-white focus:outline-none focus:border-green-500`}
                value={formData.username}
                onChange={(e) => setFormData({ ...formData, username: e.target.value })}
              />
              {errors.username && <p className="text-red-500 text-xs mt-1">{errors.username}</p>}
            </div>

            <div>
              <input
                type="email"
                placeholder="Email"
                className={`w-full bg-neutral-800 border ${errors.email ? 'border-red-600' : 'border-transparent'} rounded-md p-3 text-white focus:outline-none focus:border-green-500`}
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
              {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
            </div>

            <div>
              <input
                type="text"
                placeholder="Mobile"
                className={`w-full bg-neutral-800 border ${errors.mobile ? 'border-red-600' : 'border-transparent'} rounded-md p-3 text-white focus:outline-none focus:border-green-500`}
                value={formData.mobile}
                onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
              />
              {errors.mobile && <p className="text-red-500 text-xs mt-1">{errors.mobile}</p>}
            </div>

            <div className="flex flex-col space-y-2">
              <label className="flex items-center text-xs text-neutral-400 cursor-pointer select-none">
                <input
                  type="checkbox"
                  className="mr-3 accent-green-500 h-4 w-4 rounded"
                  checked={formData.agreed}
                  onChange={(e) => setFormData({ ...formData, agreed: e.target.checked })}
                />
                Share my registration data with Superapp
              </label>
              {errors.agreed && <p className="text-red-500 text-xs">{errors.agreed}</p>}
            </div>

            <button
              type="submit"
              className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-3 rounded-full transition duration-200 mt-4 uppercase tracking-wider text-sm"
            >
              Sign Up
            </button>
          </form>

          <div className="text-xs text-neutral-500 space-y-3 leading-relaxed">
            <p>
              By clicking on Sign up, you agree to Superapp{" "}
              <span className="text-green-500 underline cursor-pointer">Terms and Conditions of Use</span>
            </p>
            <p>
              To learn more about how Superapp collects, uses, shares and protects your personal data please head Superapp{" "}
              <span className="text-green-500 underline cursor-pointer">Privacy Policy</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;