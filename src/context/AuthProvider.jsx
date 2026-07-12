import React, { createContext, useState, useEffect } from 'react'
import { getData , setData } from "../util/LocalStorage"

export const AuthContext = createContext()

const AuthProvider = ({ children }) => {

  const [userData, setUserData] = useState(null)

  useEffect(() => {
    if (!localStorage.getItem("emp")) {
      setData();
    }

    const { employees } = getData();
    setUserData(employees);
  }, []);

  return (
    <AuthContext.Provider value={[userData, setUserData]}>
      {children}
    </AuthContext.Provider>
  )
}

export default AuthProvider
