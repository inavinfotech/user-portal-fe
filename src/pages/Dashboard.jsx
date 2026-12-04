import React from 'react';
import { Link } from 'react-router-dom';
import {
  Users,
  ShieldCheck,
  Key,
  Activity,
  ArrowRight,
  UserPlus,
} from 'lucide-react';
import api from '../services/api';
import { StatCard } from '../shared';

const Dashboard = () => {
  const [stats, setStats] = React.useState(null);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await api.get('/dashboard/summary');
        setStats(response.data);
      } catch (error) {
        console.error('Failed to fetch dashboard stats:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div className="lg:col-span-5 h-36 rounded-xl bg-gray-100 animate-pulse" />
          <div className="lg:col-span-7 h-36 rounded-xl bg-gray-100 animate-pulse" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <StatCard key={i} title="" value="" loading />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="portal-h1">Identity Overview</h1>
        <p className="portal-subtitle">
          Directory metrics, active roles, and connected OAuth client applications
        </p>
      </div>

      {/* Top Section Label & Pastel Summary Banners (Reference Image Top Strip) */}
      <section className="space-y-3">
        <h2 className="portal-h2 text-gray-500">Identity Hub</h2>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <Link
            to="/users"
            className="lg:col-span-5 banner-pastel-lavender rounded-xl p-5 flex flex-col justify-between min-h-[144px] hover:border-gray-300 transition-colors group"
          >
            <div className="w-8 h-8 rounded-lg bg-white/80 border border-[#EAECEF] flex items-center justify-center text-gray-700">
              <UserPlus className="w-4 h-4" />
            </div>
            <div className="pt-4 flex items-end justify-between gap-3">
              <p className="text-sm font-medium text-gray-900 leading-snug">
                Manage Users, RBAC Roles, and Directory Access
              </p>
              <ArrowRight className="w-4 h-4 text-gray-500 group-hover:translate-x-0.5 transition-transform shrink-0" />
            </div>
          </Link>

          <Link
            to="/apps"
            className="lg:col-span-7 banner-pastel-sand rounded-xl p-5 flex flex-col justify-between min-h-[144px] hover:border-gray-300 transition-colors group"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-base font-semibold text-gray-900">
                  Issue Client API Keys & SSO Tokens
                </h2>
                <p className="text-xs text-gray-600 mt-1 max-w-md">
                  Connect external portals and standalone services with scoped `x-api-key` credentials and RS256 single sign-on.
                </p>
              </div>
              <div className="w-9 h-9 rounded-full bg-white/75 border border-[#E6D7B7] flex items-center justify-center text-gray-800 shrink-0">
                <Key className="w-4 h-4" />
              </div>
            </div>
            <div className="pt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-gray-900">
              <span>Manage API Keys</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </div>
          </Link>
        </div>
      </section>

      {/* Editorial Heading */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-gray-900">
            Directory Overview &amp; Active Access
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Real-time user counts, assigned roles, and live authentication sessions.
          </p>
        </div>
        <Link
          to="/users"
          className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#141517] text-white text-xs font-medium rounded-lg hover:bg-zinc-800 transition-colors self-start sm:self-auto"
        >
          <span>Open User Directory</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Flat Monochrome Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Users"
          value={(stats?.total_users ?? 0).toLocaleString()}
          icon={Users}
          subtitle="Registered directory accounts"
        />
        <StatCard
          title="Active Roles"
          value={(stats?.total_roles ?? 0).toLocaleString()}
          icon={ShieldCheck}
          subtitle="Configured RBAC tiers"
        />
        <StatCard
          title="App Integrations"
          value={(stats?.total_applications ?? 0).toLocaleString()}
          icon={Key}
          subtitle="Connected API clients"
        />
        <StatCard
          title="Active Sessions"
          value={(stats?.active_sessions ?? 0).toLocaleString()}
          icon={Activity}
          subtitle="Live JWT tokens issued"
        />
      </div>

      {/* Bottom Split: Quick Directory Links & Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-5 bg-white border border-[#EAECEF] rounded-xl p-5 flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-semibold text-gray-900">Access Control Modules</h3>
            <p className="text-xs text-gray-500 mt-0.5">
              Inspect roles, permissions, or revoke device sessions.
            </p>
            <div className="mt-4 divide-y divide-[#EAECEF]">
              {[
                { to: '/users', label: 'Registered Users', meta: `${stats?.total_users ?? 0} total`, icon: Users },
                { to: '/roles', label: 'System Roles', meta: `${stats?.total_roles ?? 0} defined`, icon: ShieldCheck },
                { to: '/sessions', label: 'Active Sessions', meta: `${stats?.active_sessions ?? 0} live`, icon: Activity },
                { to: '/apps', label: 'Apps & API Keys', meta: `${stats?.total_applications ?? 0} apps`, icon: Key },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className="py-3 flex items-center justify-between text-sm hover:bg-gray-50/70 -mx-2 px-2 rounded-lg transition-colors group"
                  >
                    <div className="flex items-center gap-2.5 text-gray-800 font-medium">
                      <Icon className="w-4 h-4 text-gray-400 group-hover:text-gray-700" />
                      <span>{item.label}</span>
                    </div>
                    <span className="text-xs text-gray-500 tabular-nums">{item.meta}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 bg-white border border-[#EAECEF] rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-gray-900">Recent Activity</h3>
            <span className="text-xs text-gray-400">Latest events</span>
          </div>
          <div className="divide-y divide-[#EAECEF]">
            {stats?.recent_activity?.length > 0 ? (
              stats.recent_activity.map((activity) => (
                <div key={activity.id} className="py-3 flex items-start gap-3 first:pt-0 last:pb-0">
                  <div className="w-8 h-8 rounded-lg bg-[#F4F5F6] border border-[#EAECEF] flex items-center justify-center text-gray-600 shrink-0 mt-0.5">
                    <Activity className="w-4 h-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-gray-900 leading-snug">
                      {activity.description}
                    </p>
                    <p className="text-xs text-gray-400 mt-0.5 tabular-nums">
                      {new Date(activity.timestamp).toLocaleString()}
                    </p>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-gray-400 text-sm text-center py-8">
                No recent activity detected.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
