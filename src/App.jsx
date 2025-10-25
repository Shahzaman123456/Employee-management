import React, { useContext, useEffect, useState } from "react";
import Login from "./coponents/Auth/Login";
import EmployeeDashboard from './coponents/Dashboard/EmployeeDashboard'
import AdimDashboard from "./coponents/Dashboard/AdimDashboard";
import { getLocalStorage, setLocalStorage } from "./utils/LocalStorage";
import { AuthContext } from "./context/ContextProvider";
import { data } from "react-router-dom";

const App = () => {
  // localStorage.clear() 
const [user,setUser]=useState(null)
 const [loggedInUserData,setloggedInUserData]=useState(null)
const authData=useContext(AuthContext)


useEffect(()=>{
  const loggedInUser=localStorage.getItem('loggedInUser')
  if(loggedInUser){
    const userData=JSON.parse(loggedInUser);
    setUser(userData.role)
    setloggedInUserData(userData.data)
  }

},[])

const handleLogin =(email ,password)=>{
 if(email == "admin@gmail.com" && password == "123"){
    setUser('admin')
    localStorage.setItem('loggedInUser',JSON.stringify({role:'admin'}))
 } else if(authData ){
 const employee=authData.employees.find((e)=> email ==e.email  && e.password ==password )
    if(employee){
       setUser('employee')
       setloggedInUserData(employee)
      localStorage.setItem('loggedInUser',JSON.stringify({role:'employee',data:employee}))
    }
 }else{
  alert("Invalid ");
 }
}



// handleLogin('user@.gmail.com',123);
  return (
   <>
      {!user ? (
        <Login handleLogin={handleLogin} />
      ) : user === "admin" ? (
        <AdimDashboard />
      ) : user === "employee" ? (
        <EmployeeDashboard data={loggedInUserData} />
      ) : null}
    </>
  );
};

export default App;
