// import React, { useState } from "react";
// import { registerUser } from "../api/authApi";

// const Register = () => {
//   const [fromState, setFormState] = useState({
//     username: "",
//     email: "",
//     password: "",
//   });
//   const handleOnChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     setFormState({
//       ...fromState,
//       [e.target.name]: e.target.value,
//     });
//   };
//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     try {
//       const res = await registerUser(fromState);
//       console.log(res.data);
//     } catch (error) {
//       console.log(error);
//     }
//   };
//   return (
//     <form onSubmit={handleSubmit}>
//       <input
//         type="text"
//         name="username"
//         placeholder="User Name"
//         onChange={handleOnChange}
//       />
//       <input
//         type="text"
//         name="email"
//         placeholder="Email"
//         onChange={handleOnChange}
//       />
//       <input
//         type="text"
//         name="password"
//         placeholder="password"
//         onChange={handleOnChange}
//       />
//       <button type="submit">Register</button>
//     </form>
//   );
// };

// export default Register;


import AuthLayout from "../components/auth/AuthLayout";
import RegisterForm from "../components/auth/RegistrationForm";


const Register = () => {
  return (
    <AuthLayout
      title="Create your account 🚀"
      subtitle="Join ChatApp today and start connecting with the people who matter most."
    >

      <RegisterForm/>

    </AuthLayout>
  );
};

export default Register;