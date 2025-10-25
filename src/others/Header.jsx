import React, { useState, useEffect } from "react";
import { setLocalStorage } from "../utils/LocalStorage";

const Header = ({ data }) => {
  const [username, setUsername] = useState("Admin");
   const [department, setDepartment] = useState("Department");

    useEffect(() => {
    if (data) {
      setUsername(data.name);
      setDepartment(data.department);
    }
  }, [data]);


  const logout = ( )=> {
localStorage.setItem('loggedInUser','');
window.location.reload();
  }
  return (
    <div className="flex items-center justify-between">
      <h1 className="text-2xl font-medium">
        {username} <br />
        <span className="text-3xl font-semibold">
          {department} ❤
        </span>
      </h1>
      <button
      onClick={logout}
      className="px-3 py-1 bg-red-600 md:px-5 md:py-2 rounded-xl md:text-lg font-medium hover:bg-red-400">
        Log out
      </button>
    </div>
  );
};

export default Header;
