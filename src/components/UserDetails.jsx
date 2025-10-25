import React from 'react';
import { X, Mail, Phone, MapPin, Briefcase, Calendar, Building2, Edit, Trash2 } from 'lucide-react';

const UserDetails = ({ user, onClose, onEdit, onDelete }) => {
  if (!user) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-3xl w-full animate-slide-in max-h-[90vh] overflow-y-auto">
        <div className="relative h-40 bg-gradient-to-r from-primary-500 to-primary-600 rounded-t-xl">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 bg-white bg-opacity-20 hover:bg-opacity-30 text-white p-2 rounded-full"
          >
            <X className="w-5 h-5" />
          </button>
          <img
            src={user.avatar}
            alt={`${user.firstName} ${user.lastName}`}
            className="absolute -bottom-16 left-8 w-32 h-32 rounded-full border-4 border-white shadow-lg"
          />
        </div>
        <div className="pt-20 px-8 pb-8">
          <div className="flex justify-between mb-6">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                {user.firstName} {user.lastName}
              </h2>
              <div className="flex items-center gap-2 text-primary-600">
                <Briefcase className="w-5 h-5" />
                <span className="text-lg font-medium">{user.role}</span>
              </div>
            </div>
            <div className="flex gap-2">
              <button onClick={() => { onEdit(user); onClose(); }} className="btn-primary flex items-center gap-2">
                <Edit className="w-4 h-4" />
                Edit
              </button>
              <button onClick={() => { onDelete(user); onClose(); }} className="btn-danger flex items-center gap-2">
                <Trash2 className="w-4 h-4" />
                Delete
              </button>
            </div>
          </div>
          {user.bio && (
            <div className="mb-6 p-4 bg-gray-50 rounded-lg">
              <p className="text-gray-700">{user.bio}</p>
            </div>
          )}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-sm font-semibold text-gray-500 uppercase mb-3">Contact</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-primary-600" />
                  <div>
                    <p className="text-xs text-gray-500">Email</p>
                    <p className="text-sm font-medium">{user.email}</p>
                  </div>
                </div>
                {user.phone && (
                  <div className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-primary-600" />
                    <div>
                      <p className="text-xs text-gray-500">Phone</p>
                      <p className="text-sm font-medium">{user.phone}</p>
                    </div>
                  </div>
                )}
                {user.location && (
                  <div className="flex items-center gap-3">
                    <MapPin className="w-5 h-5 text-primary-600" />
                    <div>
                      <p className="text-xs text-gray-500">Location</p>
                      <p className="text-sm font-medium">{user.location}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-gray-500 uppercase mb-3">Work Info</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Building2 className="w-5 h-5 text-primary-600" />
                  <div>
                    <p className="text-xs text-gray-500">Department</p>
                    <p className="text-sm font-medium">{user.department}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Calendar className="w-5 h-5 text-primary-600" />
                  <div>
                    <p className="text-xs text-gray-500">Join Date</p>
                    <p className="text-sm font-medium">
                      {new Date(user.joinDate).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {user.skills && user.skills.length > 0 && (
            <div className="mt-6">
              <h3 className="text-sm font-semibold text-gray-500 uppercase mb-3">Skills</h3>
              <div className="flex flex-wrap gap-2">
                {user.skills.map((skill, index) => (
                  <span key={index} className="px-4 py-2 bg-primary-50 text-primary-700 text-sm font-medium rounded-lg">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserDetails;