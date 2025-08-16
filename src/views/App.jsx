import React, { useEffect, useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./Login";
import UserDashboard from "./UserDashboard";
import Users from "./Users";
import Ganaderia from "../modules/ganaderia/Ganaderia";
import Ordenes from "./Ordenes";
import Notificaciones from "./Notificaciones";
import Dashboard from "./Dashboard";
import Frutales from "./Frutales";
import { AuthProvider, AuthContext } from "../context/AuthContext";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebase/config";
import MainLayout from "../layouts/MainLayout";

function PrivateRoute({ children, rolesPermitidos, areasPermitidas }) {
  const { session, loading } = React.useContext(AuthContext);

  if (loading) return <div className="p-12 text-center">Cargando…</div>;
  if (!session) return <Navigate to="/login" />;

  if (rolesPermitidos && !rolesPermitidos.includes(session.role)) {
    return <div className="p-12 text-red-500 text-center">Acceso denegado (rol)</div>;
  }
  if (areasPermitidas && !(session.areas || []).some(a => areasPermitidas.includes(a))) {
    return <div className="p-12 text-red-500 text-center">Acceso denegado (área)</div>;
  }

  return children;
}

function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <MainLayout>
                <Dashboard />
              </MainLayout>
            </PrivateRoute>
          }
        />
        <Route
          path="/panel"
          element={
            <PrivateRoute>
              <MainLayout>
                <UserDashboard />
              </MainLayout>
            </PrivateRoute>
          }
        />
        <Route
          path="/usuarios"
          element={
            <PrivateRoute rolesPermitidos={["admin"]} areasPermitidas={["Administración"]}>
              <MainLayout>
                <Users />
              </MainLayout>
            </PrivateRoute>
          }
        />
        <Route
          path="/ganaderia"
          element={
            <PrivateRoute areasPermitidas={["Ganadería"]}>
              <MainLayout>
                <Ganaderia />
              </MainLayout>
            </PrivateRoute>
          }
        />
        <Route
          path="/frutales"
          element={
            <PrivateRoute areasPermitidas={["Frutales"]}>
              <MainLayout>
                <Frutales />
              </MainLayout>
            </PrivateRoute>
          }
        />
        <Route
          path="/ordenes"
          element={
            <PrivateRoute areasPermitidas={["Administración", "Ganadería", "Frutales", "Riego", "Taller"]}>
              <MainLayout>
                <Ordenes />
              </MainLayout>
            </PrivateRoute>
          }
        />
        <Route
          path="/notificaciones"
          element={
            <PrivateRoute>
              <MainLayout>
                <Notificaciones />
              </MainLayout>
            </PrivateRoute>
          }
        />
        <Route path="*" element={<Navigate to="/dashboard" />} />
      </Routes>
    </AuthProvider>
  );
}

export default App;
