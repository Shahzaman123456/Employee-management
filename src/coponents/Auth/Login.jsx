import React, { useState } from "react";

const Login = ({ handleLogin }) => {

  // console.log(handleLogin)
  // two way binding
  const [email,setEmail]=useState('')
  const [password,setpassword]=useState('')
  //
  const submitHandler = (e) => {
    e.preventDefault();
    //  console.log("Email is",email)
   //      console.log('Password is ',password)
    handleLogin(email,password);
  setEmail("");
 setpassword("");
  };

  return (
    <div className="flex h-screen w-screen justify-center items-center ">
      <div className="border-2 border-emerald-600 rounded-xl  ">
        <form 
         onSubmit={(e) => {
              submitHandler(e);
            }}
             autoComplete="off"
        className="flex flex-col items-center justify-center p-20 ">
          <input
          value={email}
          onChange={(e)=>{
           setEmail(e.target.value)
          }}
            required
            className="border-2 border-r-emerald-600 rounded-full py-3 px-5 text-xl outline-none bg-transparent  mt-4  "
            type="email"
            placeholder="Enter your email"
          />
          <input
          value={password}
          onChange={(e)=>{
            setpassword(e.target.value)
          }}
            required
            className="border-2 border-r-emerald-600 rounded-full py-3 px-5 text-xl outline-none bg-transparent  mt-5   "
            type="password"
            placeholder="Enter your password "
             autoComplete="new-password"
          />
          <button
           
            className=" mt-5  bg-emerald-600 border-none text-white border-2 outline-none py-3 px-30 rounded-full  "
          >
            Log in{" "}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
