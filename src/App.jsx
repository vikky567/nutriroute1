import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

import { Routes, Route } from "react-router-dom";
import { useState } from "react";
import React from "react";

import Layout from "./components/Layout";

import Home from "./pages/Home";
import Login from "../src/pages/Login"
import Registration from "./pages/Registration";
import TrackProgress from "./pages/TrackProgress";
import Dashboard from "./pages/Dashboard";
import ProfilePage from "./pages/ProfilePage";
import Subscription from "./pages/Subscription";

import ProtectedRoute from "./pages/ProtectedRoute";

function App() {

  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <Routes>
 {/* Layout wrapper */}
      <Route path="/" element={<Layout isLoggedIn={isLoggedIn} />}>

        {/* Public Routes */}
        <Route index element={<Home />} />

        <Route 
          path="login"
          element={<Login setIsLoggedIn={setIsLoggedIn} />}
        />

        <Route
          path="registration"
          element={<Registration />}
        />

        <Route
          path="subscription"
          element={<Subscription />}
        />

        <Route
          path="profile"
          element={<ProfilePage />}
        />

        <Route
          path="track-progress"
          element={<TrackProgress />}
        />

        {/* Protected dashboard */}
        <Route
          path="dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

      </Route>

    </Routes>
  );
}

export default App;