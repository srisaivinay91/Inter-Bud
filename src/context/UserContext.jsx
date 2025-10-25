import React, { createContext, useContext, useState } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { STORAGE_KEY, INITIAL_USERS, SUCCESS_MESSAGES, ERROR_MESSAGES } from '../utils/constants';
import { validateUserForm } from '../utils/validators';

const UserContext = createContext();

export const useUsers = () => {
  const context = useContext(UserContext);
  if (!context) throw new Error('useUsers must be used within UserProvider');
  return context;
};

export const UserProvider = ({ children }) => {
  const [users, setUsers, loading, error] = useLocalStorage(STORAGE_KEY, INITIAL_USERS);
  const [selectedUser, setSelectedUser] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterRole, setFilterRole] = useState('all');
  const [toast, setToast] = useState({ show: false, message: '', type: '' });

  const showToast = (message, type = 'success') => {
    setToast({ show: true, message, type });
    setTimeout(() => setToast({ show: false, message: '', type: '' }), 3000);
  };

  const addUser = async (userData) => {
    const validation = validateUserForm(userData);
    if (!validation.isValid) return { success: false, errors: validation.errors };

    const emailExists = users.some(u => u.email.toLowerCase() === userData.email.toLowerCase());
    if (emailExists) return { success: false, errors: { email: ERROR_MESSAGES.USER_EXISTS } };

    const newUser = {
      ...userData,
      id: Date.now().toString(),
      avatar: `https://ui-avatars.com/api/?name=${userData.firstName}+${userData.lastName}&background=random&color=fff&size=200`,
      joinDate: new Date().toISOString().split('T')[0],
      status: 'active',
      skills: userData.skills || []
    };

    setUsers([...users, newUser]);
    showToast(SUCCESS_MESSAGES.USER_CREATED, 'success');
    return { success: true, user: newUser };
  };

  const updateUser = async (id, userData) => {
    const validation = validateUserForm(userData);
    if (!validation.isValid) return { success: false, errors: validation.errors };

    const emailExists = users.some(u => u.id !== id && u.email.toLowerCase() === userData.email.toLowerCase());
    if (emailExists) return { success: false, errors: { email: ERROR_MESSAGES.USER_EXISTS } };

    setUsers(users.map(u => (u.id === id ? { ...u, ...userData } : u)));
    showToast(SUCCESS_MESSAGES.USER_UPDATED, 'success');
    return { success: true };
  };

  const deleteUser = async (id) => {
    setUsers(users.filter(u => u.id !== id));
    setSelectedUser(null);
    showToast(SUCCESS_MESSAGES.USER_DELETED, 'success');
    return { success: true };
  };

  const getFilteredUsers = () => {
    return users.filter(user => {
      const matchesSearch = 
        user.firstName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        user.lastName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
        user.department.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesRole = filterRole === 'all' || user.role === filterRole;
      return matchesSearch && matchesRole;
    });
  };

  const value = {
    users, loading, error, selectedUser, setSelectedUser,
    searchQuery, setSearchQuery, filterRole, setFilterRole,
    addUser, updateUser, deleteUser, getFilteredUsers, toast, showToast
  };

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
};