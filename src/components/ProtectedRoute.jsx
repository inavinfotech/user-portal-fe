import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LoadingScreen } from '../shared';

const ProtectedRoute = ({ children, adminOnly = false }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <LoadingScreen
        fullScreen
        label="Authenticating session"
        sublabel="Verifying access permissions..."
      />
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (adminOnly && !user.roles?.some(role => role.name === 'admin')) {
    return <Navigate to="/access-denied" replace />; 
  }


  return children;
};


export default ProtectedRoute;
