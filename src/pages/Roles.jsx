import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { 
  ShieldCheck, 
  Plus, 
  Trash2, 
  ShieldAlert, 
  ChevronRight,
  Zap,
  Lock,
  X,
  Check,
  Loader2,
  FileText
} from 'lucide-react';
import { cn } from '../utils/cn';
import { useConfirm, useToast } from '../shared';

const RoleModal = ({ isOpen, onClose, onSubmit, availablePermissions }) => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    permissions: []
  });
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await onSubmit(formData);
    setLoading(false);
    setFormData({ name: '', description: '', permissions: [] });
  };

  const togglePermission = (permId) => {
    setFormData(prev => ({
      ...prev,
      permissions: prev.permissions.includes(permId) 
        ? prev.permissions.filter(id => id !== permId)
        : [...prev.permissions, permId]
    }));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
      <div className="bg-white w-full max-w-lg rounded-xl border border-[#EAECEF] overflow-hidden">
        <div className="p-5 border-b border-[#EAECEF] flex items-center justify-between bg-[#FAFAFA]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-[#141517] rounded-lg flex items-center justify-center text-white">
              <Plus size={18} />
            </div>
            <h2 className="text-lg font-semibold text-gray-900 tracking-tight">Create New Role</h2>
          </div>
          <button onClick={onClose} className="p-1.5 text-gray-400 hover:text-gray-700 hover:bg-[#F4F5F6] rounded-lg transition-colors">
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          <div className="space-y-4">
            <div className="space-y-1">
              <label className="text-xs font-medium text-gray-700">Role Name</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                  <Lock size={16} />
                </div>
                <input
                  type="text"
                  required
                  placeholder="e.g. Editor, Moderator"
                  className="block w-full pl-10 pr-4 py-2.5 bg-white border border-[#EAECEF] focus:border-[#141517] rounded-lg text-sm transition-colors outline-none"
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-medium text-gray-700">Description</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3.5 pt-2.5 flex items-start pointer-events-none text-gray-400">
                  <FileText size={16} />
                </div>
                <textarea
                  placeholder="What can this role do?"
                  rows="3"
                  className="block w-full pl-10 pr-4 py-2.5 bg-white border border-[#EAECEF] focus:border-[#141517] rounded-lg text-sm transition-colors outline-none resize-none"
                  value={formData.description}
                  onChange={e => setFormData({...formData, description: e.target.value})}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-medium text-gray-700">Assign Permissions</label>
              <div className="max-h-48 overflow-y-auto pr-1 space-y-1.5 custom-scrollbar">
                {availablePermissions.map(perm => (
                  <button
                    key={perm.id}
                    type="button"
                    onClick={() => togglePermission(perm.id)}
                    className={cn(
                      "w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-xs font-medium transition-colors border group",
                      formData.permissions.includes(perm.id)
                        ? "bg-[#F4F5F6] border-[#141517] text-gray-900"
                        : "bg-white border-[#EAECEF] text-gray-600 hover:border-gray-300"
                    )}
                  >
                    <span>{perm.resource}:{perm.action}</span>
                    <div className={cn(
                      "w-4 h-4 rounded-full flex items-center justify-center transition-colors border",
                      formData.permissions.includes(perm.id)
                        ? "bg-[#141517] border-[#141517] text-white"
                        : "bg-white border-gray-300"
                    )}>
                      {formData.permissions.includes(perm.id) && <Check size={10} />}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex gap-2.5 pt-2 border-t border-[#EAECEF]">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 px-4 border border-[#EAECEF] rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-2 py-2.5 px-6 bg-[#141517] text-white rounded-lg text-sm font-medium hover:bg-zinc-800 disabled:opacity-50 transition-colors flex items-center justify-center gap-2"
            >
              {loading ? <Loader2 className="animate-spin" size={16} /> : <Check size={16} />}
              {loading ? 'Creating...' : 'Create Role'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const Roles = () => {
  const [roles, setRoles] = useState([]);
  const [availablePermissions, setAvailablePermissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const confirm = useConfirm();
  const toast = useToast();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [rolesRes, permsRes] = await Promise.all([
        api.get('/rbac/roles'),
        api.get('/rbac/permissions')
      ]);
      setRoles(rolesRes.data);
      setAvailablePermissions(permsRes.data);
    } catch (error) {
      console.error('Failed to fetch initial data', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateRole = async (formData) => {
    try {
      // 1. Create Role
      const roleResponse = await api.post('/rbac/roles', {
        name: formData.name,
        description: formData.description
      });

      const roleId = roleResponse.data.id;

      // 2. Assign Permissions
      if (formData.permissions.length > 0) {
        await Promise.all(formData.permissions.map(permId => 
          api.post('/rbac/assignments/role-permission', {
            role_id: roleId,
            permission_id: permId
          })
        ));
      }

      setIsModalOpen(false);
      fetchData();
    } catch (error) {
      alert(error.response?.data?.detail || 'Failed to create role');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="portal-h1">System Roles</h1>
          <p className="portal-subtitle">Configure user role tiers and assigned resource permissions.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-[#141517] text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 hover:bg-zinc-800 transition-colors self-start sm:self-auto"
        >
          <Plus size={16} />
          <span>Create New Role</span>
        </button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        {loading ? (
          <div className="col-span-full py-16 text-center text-gray-400 text-sm">
             Loading role configuration data...
          </div>
        ) : roles.length === 0 ? (
          <div className="col-span-full bg-white rounded-xl p-12 text-center border border-dashed border-[#EAECEF] flex flex-col items-center">
             <ShieldAlert className="text-gray-300 mb-3" size={40} />
             <p className="text-gray-700 font-medium">No roles defined in the system</p>
             <p className="text-gray-400 text-sm mt-1">Start by creating a system role.</p>
          </div>
        ) : (
          roles.map(role => (
            <div key={role.id} className="bg-white rounded-xl p-5 border border-[#EAECEF] hover:border-gray-300 transition-colors">
              <div className="flex items-center justify-between mb-3">
                 <div className="flex items-center gap-3">
                   <div className="w-9 h-9 bg-[#F4F5F6] border border-[#EAECEF] rounded-lg flex items-center justify-center text-gray-700">
                      <Lock size={17} />
                   </div>
                   <h3 className="text-base font-semibold text-gray-900 tracking-tight">{role.name}</h3>
                 </div>
                 <div className="flex gap-1">
                    <button
                      type="button"
                      onClick={async () => {
                        const ok = await confirm({
                          title: 'Delete Role',
                          message: `Delete role "${role.name}"?`,
                          confirmLabel: 'Delete',
                        });
                        if (!ok) return;
                        try {
                          await api.delete(`/rbac/roles/${role.id}`);
                          toast.success('Role deleted');
                          fetchData();
                        } catch (err) {
                          toast.error(err?.response?.data?.detail || 'Failed to delete role');
                        }
                      }}
                      className="p-2 text-gray-400 hover:text-red-600 transition-colors"
                      title="Delete Role"
                    >
                      <Trash2 size={18} />
                    </button>
                 </div>
              </div>
              
              <p className="text-sm font-medium text-gray-500 mb-6 italic">{role.description || 'No description provided.'}</p>
              
              <div className="space-y-3">
                 <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider flex items-center gap-2">
                   Active Permissions
                   <div className="flex-1 h-px bg-gray-100" />
                 </h4>
                 <div className="flex flex-wrap gap-1.5">
                    {role.permissions?.length > 0 ? (
                      role.permissions.map(perm => (
                        <div key={perm.id} className="flex items-center gap-1 px-3 py-1 bg-gray-50 text-gray-700 rounded-lg border border-[#EAECEF] text-xs font-semibold">
                          <span>{perm.resource}:{perm.action}</span>
                        </div>
                      ))
                    ) : (
                      <span className="text-xs text-gray-400 italic">No permissions assigned</span>
                    )}
                 </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#EAECEF] flex items-center justify-between">
                 <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                    Tier: {role.name === 'admin' ? 'Root Administrator' : 'Standard User'}
                 </span>
              </div>
            </div>
          ))
        )}
      </div>

      <RoleModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSubmit={handleCreateRole}
        availablePermissions={availablePermissions}
      />
    </div>
  );
};

export default Roles;


