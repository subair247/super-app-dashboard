import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "../store/useStore";

const RegistrationForm = () => {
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
    <form onSubmit={handleFormSubmission} className="space-y-4 w-full">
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
  );
};

export default RegistrationForm;