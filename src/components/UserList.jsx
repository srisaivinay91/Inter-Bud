import React from 'react';
import { Users } from 'lucide-react';
import UserCard from './UserCard';

const UserList = ({ users, onSelect, onEdit, onDelete }) => {
  if (users.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 px-4">
        <div className="bg-gray-100 p-6 rounded-full mb-4">
          <Users className="w-16 h-16 text-gray-400" />
        </div>
        <h3 className="text-xl font-semibold text-gray-900 mb-2">No Users Found</h3>
        <p className="text-gray-600 text-center max-w-md">
          No users match your search criteria. Try adjusting your filters or create a new user.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {users.map(user => (
        <UserCard
          key={user.id}
          user={user}
          onSelect={onSelect}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};

export default UserList;