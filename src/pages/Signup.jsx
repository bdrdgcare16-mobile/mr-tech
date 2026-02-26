// import React, { useState } from "react";
// import "./Signup.css";

// export default function Signup() {
//   const [formData, setFormData] = useState({
//     fullName: "",
//     email: "",
//     phone: "",
//     password: "",
//     confirmPassword: "",
//   });

//   const handleChange = (e) => {
//     setFormData((prev) => ({
//       ...prev,
//       [e.target.name]: e.target.value,
//     }));
//   };

//   // Dummy OTP functions (later backend connect pannalam)
//   const handleEmailOtp = () => {
//     alert("Email OTP button clicked!");
//   };

//   const handlePhoneOtp = () => {
//     alert("Phone OTP button clicked!");
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     if (formData.password !== formData.confirmPassword) {
//       alert("Password and Confirm Password do not match!");
//       return;
//     }

//     alert("Signup clicked!");
//   };

//   return (
//     <div className="auth-container">
//       {/* LEFT SIDE */}
//       <div className="auth-left">
//         <div className="left-content">
//           <div className="logo-circle">
//             <img
//               src="https://via.placeholder.com/80"
//               alt="Logo"
//               className="logo-img"
//             />
//           </div>

//           <h2 className="brand-title">Myth Reality Technologies</h2>
//           <p className="brand-subtitle">
//             AI-Powered Innovation for Healthcare & Agriculture
//           </p>

//           <div className="features">
//             <div className="feature-item">
//               <span className="tick">✔</span>
//               <p>Easy Registration</p>
//             </div>

//             <div className="feature-item">
//               <span className="tick">✔</span>
//               <p>Secure Account</p>
//             </div>

//             <div className="feature-item">
//               <span className="tick">✔</span>
//               <p>Exclusive Offers</p>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* RIGHT SIDE */}
//       <div className="auth-right">
//         <div className="form-box">
//           <h1 className="form-title">Create Account</h1>
//           <p className="form-subtitle">Sign up as a customer</p>

//           <form onSubmit={handleSubmit}>
//             {/* FULL NAME */}
//             <div className="input-group">
//               <label>Full Name</label>
//               <input
//                 type="text"
//                 name="fullName"
//                 placeholder="Enter your full name"
//                 value={formData.fullName}
//                 onChange={handleChange}
//                 required
//               />
//             </div>

//             {/* EMAIL + OTP */}
//             <div className="input-group">
//               <label>Email Address</label>

//               <div className="otp-row">
//                 <input
//                   type="email"
//                   name="email"
//                   placeholder="Enter your email"
//                   value={formData.email}
//                   onChange={handleChange}
//                   required
//                 />

//                 <button
//                   type="button"
//                   className="otp-btn"
//                   onClick={handleEmailOtp}
//                 >
//                   Send OTP
//                 </button>
//               </div>
//             </div>

//             {/* PHONE + OTP */}
//             <div className="input-group">
//               <label>Phone Number</label>

//               <div className="otp-row">
//                 <input
//                   type="text"
//                   name="phone"
//                   placeholder="Enter your phone number"
//                   value={formData.phone}
//                   onChange={handleChange}
//                   required
//                 />

//                 <button
//                   type="button"
//                   className="otp-btn"
//                   onClick={handlePhoneOtp}
//                 >
//                   Send OTP
//                 </button>
//               </div>
//             </div>

//             {/* PASSWORD */}
//             <div className="input-group">
//               <label>Password</label>
//               <input
//                 type="password"
//                 name="password"
//                 placeholder="Create a password (min 6 characters)"
//                 value={formData.password}
//                 onChange={handleChange}
//                 required
//               />
//             </div>

//             {/* CONFIRM PASSWORD */}
//             <div className="input-group">
//               <label>Confirm Password</label>
//               <input
//                 type="password"
//                 name="confirmPassword"
//                 placeholder="Re-enter your password"
//                 value={formData.confirmPassword}
//                 onChange={handleChange}
//                 required
//               />
//             </div>

//             <button type="submit" className="signup-btn">
//               Sign Up
//             </button>

//             <p className="bottom-text">
//               Already have an account? <a href="/login">Login</a>
//             </p>
//           </form>
//         </div>
//       </div>
//     </div>
//   );
// }




import React, { useState } from "react";
import "./Signup.css";

export default function Signup() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleEmailOtp = () => {
    alert("Email OTP button clicked!");
  };

  const handlePhoneOtp = () => {
    alert("Phone OTP button clicked!");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Password and Confirm Password do not match!");
      return;
    }

    alert("Signup clicked!");
  };

  return (
    <div className="auth-container">
      {/* LEFT SIDE */}
      <div className="auth-left">
        <div className="left-content">
          <div className="logo-circle">
            <img
              src="https://via.placeholder.com/80"
              alt="Logo"
              className="logo-img"
            />
          </div>

          <h2 className="brand-title">Myth Reality Technologies</h2>
          <p className="brand-subtitle">
            AI-Powered Innovation for Healthcare & Agriculture
          </p>

          <div className="features">
            <div className="feature-item">
              <span className="tick">✔</span>
              <p>Easy Registration</p>
            </div>

            <div className="feature-item">
              <span className="tick">✔</span>
              <p>Secure Account</p>
            </div>

            <div className="feature-item">
              <span className="tick">✔</span>
              <p>Exclusive Offers</p>
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="auth-right">
        <div className="form-box">
          <h1 className="form-title">Create Account</h1>
          <p className="form-subtitle">Sign up as a customer</p>

          <form onSubmit={handleSubmit}>
            {/* FULL NAME */}
            <div className="input-group">
              <label>Full Name</label>
              <input
                type="text"
                name="fullName"
                placeholder="Enter your full name"
                value={formData.fullName}
                onChange={handleChange}
                required
              />
            </div>

            {/* EMAIL + OTP */}
            <div className="input-group">
              <label>Email Address</label>

              <div className="otp-row">
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />

                <button
                  type="button"
                  className="otp-btn"
                  onClick={handleEmailOtp}
                >
                  Send OTP
                </button>
              </div>
            </div>

            {/* PHONE + OTP */}
            <div className="input-group">
              <label>Phone Number</label>

              <div className="otp-row">
                <input
                  type="text"
                  name="phone"
                  placeholder="Enter your phone number"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />

                <button
                  type="button"
                  className="otp-btn"
                  onClick={handlePhoneOtp}
                >
                  Send OTP
                </button>
              </div>
            </div>

            {/* PASSWORD */}
            <div className="input-group">
              <label>Password</label>
              <input
                type="password"
                name="password"
                placeholder="Create a password (min 6 characters)"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>

            {/* CONFIRM PASSWORD */}
            <div className="input-group">
              <label>Confirm Password</label>
              <input
                type="password"
                name="confirmPassword"
                placeholder="Re-enter your password"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" className="signup-btn">
              Sign Up
            </button>

            <p className="bottom-text">
              Already have an account? <a href="/login">Login</a>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}