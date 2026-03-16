import React, { createContext, useContext } from "react";

const UserContext = createContext();


function Profile() {
  const user = useContext(UserContext);

  return (
    <div>
      <h2>Profile Component</h2>
      <p>Name: {user.name}</p>
      <p>Email: {user.email}</p>
    </div>
  );
}

function Dashboard() {
  const user = useContext(UserContext);

  return (
    <div>
      <h2>Dashboard Component</h2>
      <p>Welcome, {user.name}!</p>
    </div>
  );
}

function Contact() {
  const user = useContext(UserContext);

  return (
    <div>
      <h2>Contact Component</h2>
      <p>Contact Email: {user.email}</p>
    </div>
  );
}


export default function A3() {
  const userData = {
    name: "Rucha",
    email: "rucha@gmail.com"
  };

  return (
    <UserContext.Provider value={userData}>
      <div>
        <h1>User Context Example</h1>
        <Profile />
        <Dashboard />
        <Contact />
      </div>
    </UserContext.Provider>
  );
}