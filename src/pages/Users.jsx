import React, { useState, useEffect, useCallback, useRef } from 'react';
import api from '../services/api';
import { 
  Users as UsersIcon, 
  UserPlus, 
  Search, 
  Filter,
  Mail, 
  Trash2, 
  Edit,
  X,
  Check,
  Loader2,
  Lock,
  User as UserIcon,
  Eye,
  Cpu
} from 'lucide-react';

import { cn } from '../utils/cn';
import { useNavigate } from 'react-router-dom';
import { PaginationBar, useToast } from '../shared';

const UserModal = ({ isOpen, onClose, onSubmit, availableRoles, editingUser }) => {
  const [formData, setFormData] = useState(() =>
    editingUser
      ? {
          full_name: editingUser.full_name || '',
          email: editingUser.email || '',
          password: '',
          roles: editingUser.roles?.map(r => r.id) || []
        }
      : { full_name: '', email: '', password: '', roles: [] }
  );
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await onSubmit(formData);
    setLoading(false);
    setFormData({ full_name: '', email: '', password: '', roles: [] });
  };

  const toggleRole = (roleId) => {
    setFormData(prev => ({
      ...prev,
      roles: prev.roles.includes(roleId) 
        ? prev.roles.filter(id => id !== roleId)
        : [...prev.roles, roleId]
    }));
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 z-50">
      <div className="bg-white p-6 rounded-xl border border-[#EAECEF] w-full max-w-lg">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-[#F4F5F6] border border-[#EAECEF] text-gray-700 rounded-lg flex items-center justify-center">
              {editingUser ? <Edit size={18} /> : <UserPlus size={18} />}
            </div>
            <h3 className="text-lg font-semibold text-gray-900">
              {editingUser ? 'Edit User' : 'Create User'}
            </h3>
          </div>
          <button onClick={onClose} className="p-1.5 text-gray-400 hover:text-gray-700 hover:bg-[#F4F5F6] rounded-lg transition-colors">
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Full Name</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
                  <UserIcon size={18} />
                </div>
                <input
                  type="text"
                  required
                  placeholder="John Doe"
                  className="w-full bg-gray-50 border border-[#EAECEF] pl-11 pr-4 py-3 rounded-xl focus:ring-2 focus:ring-primary-500 focus:bg-white focus:outline-none transition-all placeholder:text-gray-400 font-medium text-sm text-gray-900"
                  value={formData.full_name}
                  onChange={e => setFormData({...formData, full_name: e.target.value})}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Email Address</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
                  <Mail size={18} />
                </div>
                <input
                  type="email"
                  required
                  placeholder="john@example.com"
                  className="w-full bg-gray-50 border border-[#EAECEF] pl-11 pr-4 py-3 rounded-xl focus:ring-2 focus:ring-primary-500 focus:bg-white focus:outline-none transition-all placeholder:text-gray-400 font-medium text-sm text-gray-900"
                  value={formData.email}
                  onChange={e => setFormData({...formData, email: e.target.value})}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">
                {editingUser ? 'New Password' : 'Initial Password'}
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
                  <Lock size={18} />
                </div>
                <input
                  type="password"
                  required={!editingUser}
                  placeholder={editingUser ? 'Leave blank to keep current' : '••••••••'}
                  className="w-full bg-gray-50 border border-[#EAECEF] pl-11 pr-4 py-3 rounded-xl focus:ring-2 focus:ring-primary-500 focus:bg-white focus:outline-none transition-all placeholder:text-gray-400 font-medium text-sm text-gray-900"
                  value={formData.password}
                  onChange={e => setFormData({...formData, password: e.target.value})}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">
                Assign Roles {editingUser && <span className="text-xs text-gray-400 font-normal">(Cannot edit roles for existing users)</span>}
              </label>
              <div className="flex flex-wrap gap-2">
                {availableRoles.map(role => (
                  <button
                    key={role.id}
                    type="button"
                    onClick={() => toggleRole(role.id)}
                    disabled={!!editingUser}
                    className={cn(
                      "px-3 py-1.5 rounded-lg text-xs font-medium transition-colors border",
                      formData.roles.includes(role.id)
                        ? "bg-[#141517] border-[#141517] text-white"
                        : "bg-white border-[#EAECEF] text-gray-600 hover:border-gray-300 hover:text-gray-900",
                      editingUser && "opacity-60 cursor-not-allowed"
                    )}
                  >
                    {role.name}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-2.5 pt-4 border-t border-[#EAECEF]">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-[#EAECEF] text-gray-700 font-medium hover:bg-gray-50 rounded-lg transition-colors text-sm"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-5 py-2 bg-[#141517] text-white font-medium rounded-lg hover:bg-zinc-800 transition-colors text-sm disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {loading ? <Loader2 className="animate-spin" size={18} /> : (editingUser ? <Edit size={18} /> : <Check size={18} />)}
              {loading ? (editingUser ? 'Saving...' : 'Creating...') : (editingUser ? 'Save Changes' : 'Create User')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );

};

const Users = () => {
  const navigate = useNavigate();
  const toast = useToast();
  const toastRef = useRef(toast);
  toastRef.current = toast;
  const [users, setUsers] = useState([]);
  const [totalUsers, setTotalUsers] = useState(0);
  const [availableRoles, setAvailableRoles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('');
  const [sourceFilter, setSourceFilter] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm.trim());
    }, 250);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  useEffect(() => {
    api.get('/rbac/roles')
      .then((res) => setAvailableRoles(res.data || []))
      .catch((error) => console.error('Failed to fetch roles', error));
  }, []);

  const fetchUsers = useCallback(async () => {
    setLoading(true);
    try {
      const params = {
        skip: (currentPage - 1) * itemsPerPage,
        limit: itemsPerPage,
      };
      if (debouncedSearch) params.search = debouncedSearch;
      if (roleFilter) params.role = roleFilter;
      if (sourceFilter) params.creation_source = sourceFilter;

      const usersRes = await api.get('/users/', { params });
      const items = usersRes.data || [];
      const headerTotal = Number(usersRes.headers?.['x-total-count']);
      setUsers(items);
      setTotalUsers(Number.isFinite(headerTotal) ? headerTotal : items.length);
    } catch (error) {
      console.error('Failed to fetch users', error);
      toastRef.current.error('Failed to fetch users');
    } finally {
      setLoading(false);
    }
  }, [currentPage, itemsPerPage, debouncedSearch, roleFilter, sourceFilter]);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const handleSubmitUser = async (formData) => {
    try {
      if (editingUser) {
        // Edit User Flow
        const updatePayload = {
          email: formData.email,
          full_name: formData.full_name,
          is_active: true
        };
        if (formData.password) {
          updatePayload.password = formData.password;
        }

        await api.put(`/users/${editingUser.id}`, updatePayload);
        setIsModalOpen(false);
        setEditingUser(null);
        toast.success('User updated successfully');
        fetchUsers();
      } else {
        // Create User Flow
        const userResponse = await api.post('/users/', {
          email: formData.email,
          password: formData.password,
          full_name: formData.full_name,
          is_active: true
        });

        const userId = userResponse.data.id;

        // Assign Roles
        if (formData.roles.length > 0) {
          await Promise.all(formData.roles.map(roleId => 
            api.post('/rbac/assignments/user-role', {
              user_id: userId,
              role_id: roleId
            })
          ));
        }

        setIsModalOpen(false);
        toast.success('User created successfully');
        fetchUsers();
      }
    } catch (error) {
      const detail = error.response?.data?.detail;
      const msg = typeof detail === 'string'
        ? detail
        : Array.isArray(detail)
          ? detail.map((d) => d?.msg || String(d)).join('; ')
          : 'Failed to save user';
      toast.error(msg);
    }
  };

  const openEditModal = (user) => {
    setEditingUser(user);
    setIsModalOpen(true);
  };

  const deleteUser = async (userId) => {
    if (!window.confirm('Are you sure you want to delete this user?')) return;
    try {
      await api.delete(`/users/${userId}`);
      toast.success('User deleted');
      fetchUsers();
    } catch {
      toast.error('Failed to delete user');
    }
  };

  const hasActiveFilters = Boolean(searchTerm || roleFilter || sourceFilter);

  const resetFilters = () => {
    setSearchTerm('');
    setDebouncedSearch('');
    setRoleFilter('');
    setSourceFilter('');
    setCurrentPage(1);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-6rem)] lg:h-[calc(100vh-6.5rem)] gap-4 overflow-hidden">
      <div className="shrink-0 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="portal-h1">Registered Users</h1>
          <p className="portal-subtitle">Manage organization members, credentials, and access roles.</p>
        </div>
        <button 
          onClick={() => {
            setEditingUser(null);
            setIsModalOpen(true);
          }}
          className="bg-[#141517] text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 hover:bg-zinc-800 transition-colors self-start sm:self-auto"
        >
          <UserPlus size={16} />
          <span>Add New User</span>
        </button>
      </div>

      <div className="flex-1 min-h-0 flex flex-col bg-white rounded-xl border border-[#EAECEF] overflow-hidden">
        <div className="shrink-0 p-4 border-b border-[#EAECEF] flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-md group">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
            <input 
              type="text" 
              placeholder="Search users by name or email..."
              className="w-full pl-10 pr-4 py-2 bg-white border border-[#EAECEF] rounded-lg text-sm focus:border-[#141517] transition-colors outline-none"
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1.5 text-xs text-gray-500">
              <Filter size={14} className="text-gray-400" />
            </div>
            <select
              value={roleFilter}
              onChange={(e) => {
                setRoleFilter(e.target.value);
                setCurrentPage(1);
              }}
              aria-label="Filter by role"
              className="bg-white border border-[#EAECEF] text-gray-700 text-xs font-medium rounded-lg px-3 py-2 focus:border-[#141517] outline-none cursor-pointer"
            >
              <option value="">All Roles</option>
              {availableRoles.map((r) => (
                <option key={r.id} value={r.name}>
                  Role: {r.name}
                </option>
              ))}
              <option value="none">No Role Assigned</option>
            </select>

            <select
              value={sourceFilter}
              onChange={(e) => {
                setSourceFilter(e.target.value);
                setCurrentPage(1);
              }}
              aria-label="Filter by source"
              className="bg-white border border-[#EAECEF] text-gray-700 text-xs font-medium rounded-lg px-3 py-2 focus:border-[#141517] outline-none cursor-pointer"
            >
              <option value="">All Sources</option>
              <option value="PORTAL_ADMIN">Portal Admin</option>
              <option value="EXTERNAL_API">External API</option>
            </select>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1 px-2.5 py-2 text-xs font-medium text-gray-600 hover:text-gray-900 bg-[#F4F5F6] hover:bg-gray-200/70 rounded-lg transition-colors"
              >
                <X size={13} />
                <span>Clear</span>
              </button>
            )}
          </div>
        </div>

        <div className="flex-1 min-h-0 overflow-auto custom-scrollbar">
          <table className="min-w-full divide-y divide-[#EAECEF]">
            <thead className="sticky top-0 z-10 bg-[#FAFAFA] border-b border-[#EAECEF]">
              <tr>
                <th className="px-5 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User Details</th>
                <th className="px-5 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Roles</th>
                <th className="px-5 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Created Via</th>
                <th className="px-5 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-[#EAECEF]">
              {loading ? (
                <tr>
                   <td colSpan="4" className="px-6 py-12 text-center text-gray-400 font-medium italic">Loading user data...</td>
                </tr>
              ) : users.length === 0 ? (
                <tr>
                  <td colSpan="4" className="px-6 py-12 text-center text-gray-400 font-medium italic">No users found matching your filters.</td>
                </tr>
              ) : (
                users.map(user => (
                  <tr key={user.id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-lg bg-[#F4F5F6] text-gray-800 flex items-center justify-center font-semibold border border-[#EAECEF] shrink-0 text-sm">
                           {user.full_name?.[0]?.toUpperCase()}
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-900 leading-snug">{user.full_name}</p>
                          <div className="flex items-center gap-1 text-xs text-gray-500">
                            <Mail size={12} />
                            <span>{user.email}</span>
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex flex-wrap gap-1.5">
                        {user.roles?.map(role => (
                          <span key={role.id} className="px-2.5 py-0.5 bg-[#F4F5F6] text-gray-800 text-xs font-medium rounded-md border border-[#EAECEF]">
                            {role.name}
                          </span>
                        )) || <span className="text-gray-400 text-xs">No roles</span>}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {user.creation_source === 'EXTERNAL_API' || user.created_by_app_id ? (
                        <div className="flex items-center gap-1.5 px-3 py-1 bg-amber-50 text-amber-700 text-xs font-bold rounded-full border border-amber-200/60 w-fit">
                          <Cpu size={14} className="text-amber-600 shrink-0" />
                          <span>{user.created_by_app_name || 'External API'}</span>
                        </div>
                      ) : (
                        <div className="flex items-center gap-1.5 px-3 py-1 bg-gray-100 text-gray-700 text-xs font-bold rounded-full border border-[#EAECEF] w-fit">
                          <UsersIcon size={14} className="text-gray-500 shrink-0" />
                          <span>Portal Admin</span>
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center">
                       <div className="flex items-center justify-center gap-2">
                          <button 
                            onClick={() => navigate(`/users/${user.id}`)}
                            className="p-2 text-gray-400 hover:text-primary-600 hover:bg-gray-100 rounded-lg transition-all"
                            title="View Details"
                          >
                            <Eye size={18} />
                          </button>
                          <button 
                            onClick={() => openEditModal(user)}
                            className="p-2 text-gray-400 hover:text-primary-600 hover:bg-gray-100 rounded-lg transition-all"
                            title="Edit User"
                          >
                            <Edit size={18} />
                          </button>
                          <button 
                            onClick={() => deleteUser(user.id)}
                            className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                            title="Delete User"
                          >
                            <Trash2 size={18} />
                          </button>
                       </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <PaginationBar
          currentPage={currentPage}
          totalItems={totalUsers}
          itemsPerPage={itemsPerPage}
          onPageChange={setCurrentPage}
          onItemsPerPageChange={(n) => {
            setItemsPerPage(n);
            setCurrentPage(1);
          }}
          itemLabel="users"
          loading={loading}
        />
      </div>

      {isModalOpen && (
        <UserModal 
          key={editingUser?.id || 'new-user'}
          isOpen={isModalOpen} 
          onClose={() => {
            setIsModalOpen(false);
            setEditingUser(null);
          }} 
          onSubmit={handleSubmitUser}
          availableRoles={availableRoles}
          editingUser={editingUser}
        />
      )}
    </div>
  );
};

export default Users;

