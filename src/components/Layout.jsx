// components/Layout.jsx
import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";

const Layout = ({ isLoggedIn }) => {
  return (
    <>
      <Navbar isLoggedIn={isLoggedIn} />

      <main className="container mt-4">
        <Outlet />
      </main>
    </>
  );
};

export default Layout;
