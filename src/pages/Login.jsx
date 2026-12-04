import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Users } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { LoginView } from '../shared';

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async ({ email, password }) => {
    await login(email, password);
    navigate('/');
  };

  return (
    <LoginView
      portalName="Central User Portal"
      subtitle="Identity, RBAC & Single Sign-On Control Center"
      icon={Users}
      onSubmit={handleSubmit}
      authModeHint="Central Identity Provider (DB-backed RBAC)"
    />
  );
};

export default Login;
