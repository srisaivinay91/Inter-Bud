import React from 'react';
import { Mail, Phone, MapPin, Briefcase, Calendar, Trash2, Edit } from 'lucide-react';

const UserCard = ({ user, onSelect, onEdit, onDelete }) => {
  return (
    <div className="card animate-fade-in">
      <div className="relative h-32 bg-gradient-to-r from-primary-500 to-primary-600">
        <img
          src={user.avatar}
          alt={`${user.firstName} ${user.lastName}`}
          className="absolute -bottom-12 left-6 w-24 h-24 rounded-full border-4 border-white shadow-lg"
        />
      </div>
      <div className="pt-14 px-6 pb-6">
        <h3 className="text-xl font-bold text-gray-900 mb-1">
          {user.firstName} {user.lastName}
        </h3>
        <div className="flex items-center gap-2 text-primary-600 mb-4">
          <Briefcase className="w-4 h-4" />
          <span className="text-sm font-medium">{user.role}</span>
        </div>
        <div className="space-y-2 mb-4">
          <div className="flex items-center gap-2 text-gray-600">
            <Mail className="w-4 h-4" />
            <span className="text-sm truncate">{user.email}</span>
          </div>
          {user.phone && (
            <div className="flex items-center gap-2 text-gray-600">
              <Phone className="w-4 h-4" />
              <span className="text-sm">{user.phone}</span>
            </div>
          )}
        </div>
        <span className="inline-block px-3 py-1 bg-gray-100 text-gray-700 text-xs font-medium rounded-full mb-4">
          {user.department}
        </span>
        {user.skills && user.skills.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {user.skills.slice(0, 3).map((skill, index) => (
              <span key={index} className="px-2 py-1 bg-primary-50 text-primary-700 text-xs font-medium rounded">
                {skill}
              </span>
            ))}
          </div>
        )}
        <div className="flex gap-2 pt-4 border-t">
          <button onClick={() => onSelect(user)} className="flex-1 btn-primary text-sm">
            View Details
          </button>
          <button onClick={() => onEdit(user)} className="btn-secondary p-2">
            <Edit className="w-4 h-4" />
          </button>
          <button onClick={() => onDelete(user)} className="btn-danger p-2">
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default UserCard;