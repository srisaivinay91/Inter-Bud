import React, { useState } from 'react';
import { UserProvider, useUsers } from './context/UserContext';
import { Plus, CheckCircle, XCircle } from 'lucide-react';
import SearchBar from './components/SearchBar';
import UserList from './components/UserList';
import UserForm from './components/UserForm';
import UserDetails from './components/UserDetails';
import ConfirmDialog from './components/ConfirmDialog';
import Loader from './components/Loader';
import ErrorMessage from './components/ErrorMessage';

const Toast = ({ toast }) => {
  if (!toast.show) return null;
  return (
    <div className="fixed top-4 right-4 z-50 animate-slide-in">
      <div className={`flex items-center gap-3 px-6 py-4 rounded-lg shadow-lg ${
        toast.type === 'success' ? 'bg-green-50 text-green-800 border border-green-200' : 'bg-red-50 text-red-800 border border-red-200'
      }`}>
        {toast.type === 'success' ? <CheckCircle className="w-5 h-5" /> : <XCircle className="w-5 h-5" />}
        <span className="font-medium">{toast.message}</span>
      </div>
    </div>
  );
};

const AppContent = () => {
  const {
    loading, error, selectedUser, setSelectedUser, searchQuery, setSearchQuery,
    filterRole, setFilterRole, addUser, updateUser, deleteUser, getFilteredUsers, toast
  } = useUsers();
  const [showForm, setShowForm] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState({ show: false, user: null });

  const filteredUsers = getFilteredUsers();

  const handleAddUser = () => {
    setEditingUser(null);
    setShowForm(true);
  };

  const handleEditUser = (user) => {
    setEditingUser(user);
    setShowForm(true);
  };

  const handleFormSubmit = async (formData) => {
    return editingUser ? await updateUser(editingUser.id, formData) : await addUser(formData);
  };

  const handleDeleteClick = (user) => {
    setDeleteConfirm({ show: true, user });
  };

  const handleDeleteConfirm = async () => {
    if (deleteConfirm.user) {
      await deleteUser(deleteConfirm.user.id);
      setDeleteConfirm({ show: false, user: null });
    }
  };

  if (loading) return <Loader fullScreen message="Loading user profiles..." />;
  if (error) return <ErrorMessage fullScreen message={error} onRetry={() => window.location.reload()} />;

  return (
    <div className="min-h-screen bg-gray-50">
      <Toast toast={toast} />
      <header className="bg-white shadow-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">User Profiles Management</h1>
              <p className="text-gray-600 mt-1">Manage your team members</p>
            </div>
            <button onClick={handleAddUser} className="btn-primary flex items-center gap-2 shadow-lg">
              <Plus className="w-5 h-5" />
              Add New User
            </button>
          </div>
        </div>
      </header>
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} filterRole={filterRole} setFilterRole={setFilterRole} />
        <p className="text-gray-600 mb-6">
          Showing <span className="font-semibold text-gray-900">{filteredUsers.length}</span> user{filteredUsers.length !== 1 ? 's' : ''}
        </p>
        <UserList users={filteredUsers} onSelect={setSelectedUser} onEdit={handleEditUser} onDelete={handleDeleteClick} />
      </main>
      {showForm && <UserForm user={editingUser} onSubmit={handleFormSubmit} onClose={() => setShowForm(false)} />}
      {selectedUser && <UserDetails user={selectedUser} onClose={() => setSelectedUser(null)} onEdit={handleEditUser} onDelete={handleDeleteClick} />}
      <ConfirmDialog
        isOpen={deleteConfirm.show}
        onClose={() => setDeleteConfirm({ show: false, user: null })}
        onConfirm={handleDeleteConfirm}
        title="Delete User"
        message={`Are you sure you want to delete ${deleteConfirm.user?.firstName} ${deleteConfirm.user?.lastName}?`}
        confirmText="Delete"
      />
      <footer className="bg-white border-t mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-gray-600 text-sm">User Profiles Management © 2025 | Frontend Interview Project</p>
        </div>
      </footer>
    </div>
  );
};

function App() {
  return (
    <UserProvider>
      <AppContent />
    </UserProvider>
  );
}

export default App;