import React from "react";
// import Homepage from "./pages/HomePage";
import { Outlet } from "@tanstack/react-router";
import Navbar from "./components/NavBar";
// import LoginForm from "./components/LoginForm";
// import AuthPage from "./pages/AuthPage";

const RootLayout = () => {
  return (
    <>
      {/* <Homepage /> */}
      {/* <LoginForm /> */}
      {/* <AuthPage /> */}
      <Navbar />
      <Outlet />
    </>
  );
};

export default RootLayout;
