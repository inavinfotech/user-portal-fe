import React from 'react';
import {
  Activity,
  Key,
  LayoutDashboard,
  Lock,
  Settings,
  Shield,
  Users,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { PortalShell } from '../shared';

const Layout = ({ children }) => {
  const { user, logout } = useAuth();
  const isAdmin = user?.roles?.some((r) => (typeof r === 'string' ? r : r.name) === 'admin');

  const navGroups = [
    {
      label: 'Overview',
      items: isAdmin
        ? [{ label: 'Dashboard', to: '/dashboard', icon: LayoutDashboard }]
        : [],
    },
    {
      label: 'Operations',
      items: [
        ...(isAdmin
          ? [
              { label: 'Users', to: '/users', icon: Users },
              { label: 'Roles', to: '/roles', icon: Shield },
              { label: 'Permissions', to: '/permissions', icon: Lock },
            ]
          : []),
        { label: 'Sessions', to: '/sessions', icon: Activity },
      ],
    },
    {
      label: 'Platform',
      items: isAdmin
        ? [
            { label: 'Apps & API Keys', to: '/apps', icon: Key },
            { label: 'Settings', to: '/settings', icon: Settings },
          ]
        : [],
    },
  ];

  return (
    <PortalShell
      portalName="CENTRAL USER"
      portalSubtitle="IDENTITY PORTAL"
      systemTitle="User & Identity Management"
      portalIcon={Users}
      navGroups={navGroups}
      user={user}
      onLogout={logout}
      versionLabel="Portal User v2.0"
    >
      {children}
    </PortalShell>
  );
};

export default Layout;
