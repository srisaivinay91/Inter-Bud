export const STORAGE_KEY = 'user_profiles_data';

export const USER_ROLES = [
  'Developer', 'Designer', 'Manager', 'Product Manager',
  'Marketing', 'Sales', 'HR', 'Finance', 'Other'
];

export const DEPARTMENTS = [
  'Engineering', 'Design', 'Product', 'Marketing',
  'Sales', 'Human Resources', 'Finance', 'Operations', 'Customer Support'
];

export const INITIAL_USERS = [
  {
    id: '1',
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@company.com',
    phone: '+1 (555) 123-4567',
    role: 'Developer',
    department: 'Engineering',
    bio: 'Full-stack developer with 5+ years of experience',
    avatar: 'https://ui-avatars.com/api/?name=John+Doe&background=3b82f6&color=fff&size=200',
    location: 'San Francisco, CA',
    joinDate: '2020-01-15',
    status: 'active',
    skills: ['React', 'Node.js', 'TypeScript', 'MongoDB']
  },
  {
    id: '2',
    firstName: 'Jane',
    lastName: 'Smith',
    email: 'jane.smith@company.com',
    phone: '+1 (555) 234-5678',
    role: 'Designer',
    department: 'Design',
    bio: 'UI/UX designer passionate about creating beautiful interfaces',
    avatar: 'https://ui-avatars.com/api/?name=Jane+Smith&background=ec4899&color=fff&size=200',
    location: 'New York, NY',
    joinDate: '2021-03-22',
    status: 'active',
    skills: ['Figma', 'Adobe XD', 'Sketch', 'Prototyping']
  }
];

export const ERROR_MESSAGES = {
  REQUIRED_FIELD: 'This field is required',
  INVALID_EMAIL: 'Please enter a valid email address',
  INVALID_PHONE: 'Please enter a valid phone number',
  USER_EXISTS: 'A user with this email already exists'
};

export const SUCCESS_MESSAGES = {
  USER_CREATED: 'User profile created successfully',
  USER_UPDATED: 'User profile updated successfully',
  USER_DELETED: 'User profile deleted successfully'
};