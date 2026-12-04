import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldAlert, Lock, LayoutDashboard } from 'lucide-react';

const AccessDenied = () => {
  return (
    <div className="portal-canvas min-h-screen bg-[#FAFAFA] flex flex-col justify-center py-12 px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center space-y-5">
        <div className="inline-flex items-center justify-center w-12 h-12 bg-rose-50 text-rose-600 rounded-xl border border-rose-200 mx-auto">
          <ShieldAlert size={24} />
        </div>

        <div>
          <h1 className="portal-h1">Access Restricted</h1>
          <p className="portal-subtitle">You do not have sufficient role permissions.</p>
        </div>

        <div className="portal-card bg-white border border-[#EAECEF] p-5 rounded-xl text-left">
          <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-2 flex items-center gap-1.5">
            <Lock size={13} className="text-rose-500" />
            Insufficient Permissions
          </p>
          <p className="text-[13px] text-zinc-600 leading-relaxed">
            Your current account role does not have permission to view or manage this section. Please contact a system administrator if you require access.
          </p>
        </div>

        <div className="flex items-center justify-center">
          <Link
            to="/dashboard"
            className="inline-flex items-center gap-2 px-4 py-2 bg-[#141517] text-white text-sm font-medium rounded-lg hover:bg-zinc-800 transition-colors"
          >
            <LayoutDashboard size={16} />
            Go to Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AccessDenied;
