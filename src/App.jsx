import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Layout from './components/Layout';
import { PortalProviders, LoadingScreen } from './shared';

const Login = lazy(() => import('./pages/Login'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const Users = lazy(() => import('./pages/Users'));
const Roles = lazy(() => import('./pages/Roles'));
const Permissions = lazy(() => import('./pages/Permissions'));
const Applications = lazy(() => import('./pages/Applications'));
const Sessions = lazy(() => import('./pages/Sessions'));
const Settings = lazy(() => import('./pages/Settings'));
const AccessDenied = lazy(() => import('./pages/AccessDenied'));
const UserDetailsPage = lazy(() => import('./pages/UserDetailsPage'));

const App = () => {
  return (
    <PortalProviders>
      <BrowserRouter basename="/users">
        <AuthProvider>
          <Suspense fallback={<LoadingScreen fullScreen label="Loading User Portal" />}>
            <Routes>
              <Route path="/login" element={<Login />} />

              <Route
                path="/dashboard"
                element={
                  <ProtectedRoute adminOnly={true}>
                    <Layout>
                      <Dashboard />
                    </Layout>
                  </ProtectedRoute>
                }
              />

              <Route
                path="/users"
                element={
                  <ProtectedRoute adminOnly={true}>
                    <Layout>
                      <Users />
                    </Layout>
                  </ProtectedRoute>
                }
              />

              <Route
                path="/users/:userId"
                element={
                  <ProtectedRoute adminOnly={true}>
                    <Layout>
                      <UserDetailsPage />
                    </Layout>
                  </ProtectedRoute>
                }
              />

              <Route
                path="/roles"
                element={
                  <ProtectedRoute adminOnly={true}>
                    <Layout>
                      <Roles />
                    </Layout>
                  </ProtectedRoute>
                }
              />

              <Route
                path="/permissions"
                element={
                  <ProtectedRoute adminOnly={true}>
                    <Layout>
                      <Permissions />
                    </Layout>
                  </ProtectedRoute>
                }
              />

              <Route
                path="/apps"
                element={
                  <ProtectedRoute adminOnly={true}>
                    <Layout>
                      <Applications />
                    </Layout>
                  </ProtectedRoute>
                }
              />
              <Route path="/applications" element={<Navigate to="/apps" replace />} />

              <Route
                path="/settings"
                element={
                  <ProtectedRoute adminOnly={true}>
                    <Layout>
                      <Settings />
                    </Layout>
                  </ProtectedRoute>
                }
              />

              <Route
                path="/sessions"
                element={
                  <ProtectedRoute adminOnly={true}>
                    <Layout>
                      <Sessions />
                    </Layout>
                  </ProtectedRoute>
                }
              />

              <Route path="/access-denied" element={<AccessDenied />} />
              <Route path="*" element={<Navigate to="/dashboard" replace />} />
            </Routes>
          </Suspense>
        </AuthProvider>
      </BrowserRouter>
    </PortalProviders>
  );
};

export default App;
