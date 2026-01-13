import React, { useContext, useEffect, useState } from "react"
import Login from "./component/Auth/Login"
import EmployDashboard from "./component/Dashboard/EmployDashboard"
import AdminDashboard from "./component/Dashboard/AdminDashboard"
import { AuthContext } from "./context/AuthProvider"



function App() {

  const [user, setuser] = useState(null)
  const [loggedInUserData, setloggedInUserData] = useState(null)
  const [userData, setUserData] = useContext(AuthContext)


  useEffect(() => {

    const loggedInUser = localStorage.getItem("loggedInUser")

    if (loggedInUser) {
      const userData = JSON.parse(loggedInUser)
      setuser(userData.role)
      setloggedInUserData(userData.data)
    }
  }, [])




  const handleLogin = (email, password) => {

    if (email === "admin@example.com" && password === "123") {
      setuser("admin")
      localStorage.setItem("loggedInUser", JSON.stringify({ role: "admin" }))
    }

    else if (userData) {
      const employee = userData.find(
        (e) => email === e.email && password === e.password
      )

      if (employee) {
        setuser("employees")
        setloggedInUserData(employee)
        localStorage.setItem("loggedInUser", JSON.stringify({ role: "employees", data: employee }))
      } else {
        alert("Email or Password is invalid")
      }
    }

    else {
      alert("Email or Password is invalid")
    }

  }


  return (
    <>

      {!user && <Login handleLogin={handleLogin} />}

      {user == 'admin' ? <AdminDashboard changeUser={setuser} /> : (user == 'employees' ? <EmployDashboard changeUser={setuser} data={loggedInUserData} /> : null)}

    </>
  )
}

export default App
