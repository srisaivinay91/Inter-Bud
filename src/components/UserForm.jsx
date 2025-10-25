import React, { useState, useEffect } from 'react';
import { X, Save, User, Mail, Phone, MapPin, Briefcase, Building2, FileText, Tag } from 'lucide-react';
import { USER_ROLES, DEPARTMENTS } from '../utils/constants';

const UserForm = ({ user, onSubmit, onClose }) => {
  const [formData, setFormData] = useState({
    firstName: '', lastName: '', email: '', phone: '',
    role: '', department: '', location: '', bio: '', skills: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (user) {
      setFormData({
        firstName: user.firstName || '', lastName: user.lastName || '', email: user.email || '',
        phone: user.phone || '', role: user.role || '', department: user.department || '',
        location: user.location || '', bio: user.bio || '', skills: user.skills ? user.skills.join(', ') : ''
      });
    }
  }, [user]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    const submitData = { ...formData, skills: formData.skills.split(',').map(s => s.trim()).filter(Boolean) };
    const result = await onSubmit(submitData);
    if (result.success) {
      onClose();
    } else if (result.errors) {
      setErrors(result.errors);
    }
    setIsSubmitting(false);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 overflow-y-auto">
      <div className="bg-white rounded-xl shadow-2xl max-w-3xl w-full my-8">
        <div className="flex items-center justify-between p-6 border-b bg-gradient-to-r from-primary-500 to-primary-600">
          <h2 className="text-2xl font-bold text-white">{user ? 'Edit User' : 'Create User'}</h2>
          <button onClick={onClose} className="text-white hover:bg-white hover:bg-opacity-20 p-2 rounded-full">
            <X className="w-5 h-5" />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="label">First Name *</label>
              <input type="text" name="firstName" value={formData.firstName} onChange={handleChange}
                className={`input-field ${errors.firstName ? 'border-red-500' : ''}`} required />
              {errors.firstName && <p className="text-red-500 text-xs mt-1">{errors.firstName}</p>}
            </div>
            <div>
              <label className="label">Last Name *</label>
              <input type="text" name="lastName" value={formData.lastName} onChange={handleChange}
                className={`input-field ${errors.lastName ? 'border-red-500' : ''}`} required />
              {errors.lastName && <p className="text-red-500 text-xs mt-1">{errors.lastName}</p>}
            </div>
            <div>
              <label className="label">Email *</label>
              <input type="email" name="email" value={formData.email} onChange={handleChange}
                className={`input-field ${errors.email ? 'border-red-500' : ''}`} required />
              {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
            </div>
            <div>
              <label className="label">Phone</label>
              <input type="tel" name="phone" value={formData.phone} onChange={handleChange} className="input-field" />
            </div>
            <div>
              <label className="label">Role *</label>
              <select name="role" value={formData.role} onChange={handleChange} className="input-field" required>
                <option value="">Select role</option>
                {USER_ROLES.map(role => <option key={role} value={role}>{role}</option>)}
              </select>
            </div>
            <div>
              <label className="label">Department *</label>
              <select name="department" value={formData.department} onChange={handleChange} className="input-field" required>
                <option value="">Select department</option>
                {DEPARTMENTS.map(dept => <option key={dept} value={dept}>{dept}</option>)}
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="label">Location</label>
              <input type="text" name="location" value={formData.location} onChange={handleChange} className="input-field" />
            </div>
            <div className="md:col-span-2">
              <label className="label">Bio</label>
              <textarea name="bio" value={formData.bio} onChange={handleChange} rows="3" className="input-field resize-none" maxLength="500" />
              <p className="text-xs text-gray-500 mt-1">{formData.bio.length}/500</p>
            </div>
            <div className="md:col-span-2">
              <label className="label">Skills (comma-separated)</label>
              <input type="text" name="skills" value={formData.skills} onChange={handleChange} className="input-field" placeholder="React, Node.js" />
            </div>
          </div>
          <div className="flex gap-3 mt-8 pt-6 border-t">
            <button type="button" onClick={onClose} className="btn-secondary flex-1" disabled={isSubmitting}>Cancel</button>
            <button type="submit" className="btn-primary flex-1" disabled={isSubmitting}>
              {isSubmitting ? 'Saving...' : user ? 'Update' : 'Create'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UserForm;