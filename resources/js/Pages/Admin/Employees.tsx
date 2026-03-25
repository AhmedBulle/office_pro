import { Head, useForm, usePage, router } from '@inertiajs/react';
import AdminLayout from '../../Components/Layout/AdminLayout';
import { useState, useRef } from 'react';
import {
  Users,
  Search,
  Filter,
  Plus,
  Mail,
  Phone,
  Calendar,
  Edit,
  Trash2,
  UserCheck,
  UserX,
  X,
  Upload,
  Camera,
  Eye,
  EyeOff,
} from 'lucide-react';

interface Employee {
  id: number;
  name: string;
  email: string;
  phone: string;
  role: string;
  department: string;
  joinDate: string;
  status: 'active' | 'inactive' | 'on-leave';
  avatar?: string;
}

interface EmployeesPageProps {
  employees: Employee[];
}

export default function Employees({ employees = [] }: EmployeesPageProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [showPasswordConfirmation, setShowPasswordConfirmation] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { flash } = usePage<{ flash: { success?: string; error?: string } }>().props;

  const { data, setData, processing, errors, reset } = useForm({
    name: '',
    email: '',
    password: '',
    password_confirmation: '',
    phone: '',
    department: '',
    position: '',
    join_date: '',
    status: 'active' as 'active' | 'inactive' | 'on-leave',
    avatar: null as File | null,
    remove_avatar: false,
  });

  const filteredEmployees = employees.filter((emp) => {
    const matchesSearch =
      emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.department.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || emp.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'inactive':
        return 'bg-red-500/20 text-red-400 border-red-500/30';
      case 'on-leave':
        return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      default:
        return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const stats = {
    total: employees.length,
    active: employees.filter((e) => e.status === 'active').length,
    onLeave: employees.filter((e) => e.status === 'on-leave').length,
    inactive: employees.filter((e) => e.status === 'inactive').length,
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    
    console.log('File selected:', file); // DEBUG
    
    if (file) {
      // Validate file type
      if (!file.type.startsWith('image/')) {
        alert('Please select an image file');
        return;
      }

      // Validate file size (max 2MB)
      if (file.size > 2 * 1024 * 1024) {
        alert('Image size must be less than 2MB');
        return;
      }

      console.log('Setting avatar file:', file.name, file.size, 'bytes'); // DEBUG
      setData('avatar', file);
      setData('remove_avatar', false);

      // Create preview
      const reader = new FileReader();
      reader.onloadend = () => {
        console.log('Preview created'); // DEBUG
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveImage = () => {
    console.log('Removing image'); // DEBUG
    setData('avatar', null);
    setData('remove_avatar', true);
    setImagePreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    console.log('Form submitted', { // DEBUG
      name: data.name,
      hasAvatar: !!data.avatar,
      removeAvatar: data.remove_avatar,
      editing: !!editingEmployee
    });
    
    // Create FormData for file upload
    const formData = new FormData();
    formData.append('name', data.name);
    formData.append('email', data.email);
    formData.append('phone', data.phone);
    formData.append('department', data.department);
    formData.append('position', data.position);
    formData.append('join_date', data.join_date);
    formData.append('status', data.status);
    
    // Add password fields only for new employees
    if (!editingEmployee) {
      formData.append('password', data.password);
      formData.append('password_confirmation', data.password_confirmation);
    }
    
    // Add avatar if selected
    if (data.avatar) {
      console.log('Appending avatar to FormData:', data.avatar.name); // DEBUG
      formData.append('avatar', data.avatar);
    }
    
    // Add remove_avatar flag
    if (data.remove_avatar) {
      console.log('Setting remove_avatar flag'); // DEBUG
      formData.append('remove_avatar', '1');
    }

    // Submit the form
    if (editingEmployee) {
      // For update, we need to use POST with _method=PUT
      formData.append('_method', 'PUT');
      console.log('Updating employee ID:', editingEmployee.id); // DEBUG
      
      router.post(`/admin/employees/${editingEmployee.id}`, formData, {
        forceFormData: true,
        preserveScroll: true,
        onSuccess: () => {
          console.log('Employee updated successfully'); // DEBUG
          closeModal();
        },
        onError: (errors) => {
          console.error('Update errors:', errors); // DEBUG
        },
      });
    } else {
      // For create
      console.log('Creating new employee'); // DEBUG
      
      router.post('/admin/employees', formData, {
        forceFormData: true,
        preserveScroll: true,
        onSuccess: () => {
          console.log('Employee created successfully'); // DEBUG
          closeModal();
        },
        onError: (errors) => {
          console.error('Create errors:', errors); // DEBUG
        },
      });
    }
  };

  const handleEdit = (employee: Employee) => {
    console.log('Editing employee:', employee.id); // DEBUG
    setEditingEmployee(employee);
    setData({
      name: employee.name,
      email: employee.email,
      password: '',
      password_confirmation: '',
      phone: employee.phone || '',
      department: employee.department,
      position: employee.role,
      join_date: employee.joinDate,
      status: employee.status,
      avatar: null,
      remove_avatar: false,
    });
    
    // Set preview to existing avatar
    if (employee.avatar) {
      console.log('Setting existing avatar preview:', employee.avatar); // DEBUG
      setImagePreview(employee.avatar);
    } else {
      setImagePreview(null);
    }
    
    setShowAddModal(true);
  };

  const handleDelete = (id: number, name: string) => {
    if (confirm(`Are you sure you want to delete ${name}? This action cannot be undone.`)) {
      console.log('Deleting employee ID:', id); // DEBUG
      router.delete(`/admin/employees/${id}`, {
        preserveScroll: true,
        onSuccess: () => {
          console.log('Employee deleted successfully'); // DEBUG
        },
        onError: () => {
          alert('Failed to delete employee. Please try again.');
        },
      });
    }
  };

  const closeModal = () => {
    console.log('Closing modal'); // DEBUG
    setShowAddModal(false);
    setEditingEmployee(null);
    setImagePreview(null);
    setShowPassword(false);
    setShowPasswordConfirmation(false);
    reset();
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <AdminLayout>
      <Head title="Employees Management" />

      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Employees</h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1">
              Manage your organization's workforce
            </p>
          </div>
          <button
            onClick={() => {
              console.log('Opening add modal'); // DEBUG
              setShowAddModal(true);
            }}
            className="flex items-center gap-2 bg-primary hover:bg-steel text-white px-6 py-3 rounded-lg transition"
          >
            <Plus className="w-5 h-5" />
            Add Employee
          </button>
        </div>

        {/* Success/Error Messages */}
        {flash?.success && (
          <div className="bg-green-500/20 border border-green-500/50 text-green-400 px-4 py-3 rounded-lg">
            {flash.success}
          </div>
        )}

        {flash?.error && (
          <div className="bg-red-500/20 border border-red-500/50 text-red-400 px-4 py-3 rounded-lg">
            {flash.error}
          </div>
        )}

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white dark:bg-navy p-6 rounded-lg border border-gray-200 dark:border-steel">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Total Employees</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{stats.total}</p>
              </div>
              <Users className="w-10 h-10 text-primary opacity-20" />
            </div>
          </div>

          <div className="bg-white dark:bg-navy p-6 rounded-lg border border-gray-200 dark:border-steel">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Active</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{stats.active}</p>
              </div>
              <UserCheck className="w-10 h-10 text-green-400 opacity-20" />
            </div>
          </div>

          <div className="bg-white dark:bg-navy p-6 rounded-lg border border-gray-200 dark:border-steel">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">On Leave</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{stats.onLeave}</p>
              </div>
              <Calendar className="w-10 h-10 text-yellow-400 opacity-20" />
            </div>
          </div>

          <div className="bg-white dark:bg-navy p-6 rounded-lg border border-gray-200 dark:border-steel">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Inactive</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{stats.inactive}</p>
              </div>
              <UserX className="w-10 h-10 text-red-400 opacity-20" />
            </div>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="bg-white dark:bg-navy p-6 rounded-lg border border-gray-200 dark:border-steel">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search employees..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-gray-50 dark:bg-midnight border border-gray-200 dark:border-steel rounded-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div className="flex gap-2">
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-4 py-2 bg-gray-50 dark:bg-midnight border border-gray-200 dark:border-steel rounded-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="on-leave">On Leave</option>
                <option value="inactive">Inactive</option>
              </select>

              <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 dark:border-steel rounded-lg text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-steel transition">
                <Filter className="w-5 h-5" />
                More Filters
              </button>
            </div>
          </div>
        </div>

        {/* Employees Table */}
        <div className="bg-white dark:bg-navy rounded-lg border border-gray-200 dark:border-steel overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 dark:bg-steel/30 border-b border-gray-200 dark:border-steel">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 dark:text-gray-400 uppercase tracking-wider">
                    Employee
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 dark:text-gray-400 uppercase tracking-wider">
                    Department
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 dark:text-gray-400 uppercase tracking-wider">
                    Contact
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 dark:text-gray-400 uppercase tracking-wider">
                    Join Date
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 dark:text-gray-400 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-600 dark:text-gray-400 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-steel">
                {filteredEmployees.map((employee) => (
                  <tr
                    key={employee.id}
                    className="hover:bg-gray-50 dark:hover:bg-steel/20 transition-colors"
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        {employee.avatar ? (
                          <img
                            src={employee.avatar}
                            alt={employee.name}
                            className="w-10 h-10 rounded-full object-cover border-2 border-gray-200 dark:border-steel"
                            onError={(e) => {
                              console.error('Image failed to load:', employee.avatar);
                              e.currentTarget.style.display = 'none';
                            }}
                          />
                        ) : (
                          <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-medium">
                            {employee.name.charAt(0).toUpperCase()}
                          </div>
                        )}
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900 dark:text-white">
                            {employee.name}
                          </div>
                          <div className="text-sm text-gray-500 dark:text-gray-400">
                            {employee.role}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900 dark:text-white">{employee.department}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900 dark:text-white flex items-center gap-2">
                        <Mail className="w-4 h-4 text-gray-400" />
                        {employee.email}
                      </div>
                      <div className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-2 mt-1">
                        <Phone className="w-4 h-4 text-gray-400" />
                        {employee.phone}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900 dark:text-white">
                        {new Date(employee.joinDate).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric',
                        })}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getStatusColor(
                          employee.status
                        )}`}
                      >
                        {employee.status.replace('-', ' ')}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => handleEdit(employee)}
                          className="text-primary hover:text-steel transition-colors p-2"
                          title="Edit employee"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(employee.id, employee.name)}
                          className="text-red-400 hover:text-red-300 transition-colors p-2"
                          title="Delete employee"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredEmployees.length === 0 && (
            <div className="text-center py-12">
              <Users className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500 dark:text-gray-400">No employees found</p>
            </div>
          )}
        </div>

        {/* Add/Edit Employee Modal */}
        {showAddModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white dark:bg-navy rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6 border-b border-gray-200 dark:border-steel flex items-center justify-between">
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                  {editingEmployee ? 'Edit Employee' : 'Add New Employee'}
                </h2>
                <button
                  onClick={closeModal}
                  className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="p-6">
                {/* Avatar Upload Section */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                    Profile Picture
                  </label>
                  <div className="flex items-center gap-6">
                    <div className="relative">
                      {imagePreview ? (
                        <img
                          src={imagePreview}
                          alt="Preview"
                          className="w-24 h-24 rounded-full object-cover border-2 border-gray-200 dark:border-steel"
                        />
                      ) : (
                        <div className="w-24 h-24 rounded-full bg-primary/20 flex items-center justify-center text-primary text-2xl font-medium border-2 border-gray-200 dark:border-steel">
                          {data.name ? data.name.charAt(0).toUpperCase() : <Camera className="w-8 h-8" />}
                        </div>
                      )}
                    </div>
                    
                    <div className="flex-1">
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handleImageChange}
                        className="hidden"
                        id="avatar-upload"
                      />
                      <div className="flex gap-2">
                        <label
                          htmlFor="avatar-upload"
                          className="cursor-pointer inline-flex items-center gap-2 px-4 py-2 bg-gray-50 dark:bg-midnight border border-gray-200 dark:border-steel rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-steel transition"
                        >
                          <Upload className="w-4 h-4" />
                          {imagePreview ? 'Change Photo' : 'Upload Photo'}
                        </label>
                        
                        {imagePreview && (
                          <button
                            type="button"
                            onClick={handleRemoveImage}
                            className="inline-flex items-center gap-2 px-4 py-2 bg-red-500/20 border border-red-500/30 rounded-lg text-red-400 hover:bg-red-500/30 transition"
                          >
                            <Trash2 className="w-4 h-4" />
                            Remove
                          </button>
                        )}
                      </div>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                        JPG, PNG or GIF. Max size 2MB.
                      </p>
                      {errors.avatar && (
                        <p className="text-red-400 text-xs mt-1">{errors.avatar}</p>
                      )}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      value={data.name}
                      onChange={(e) => setData('name', e.target.value)}
                      className="w-full px-4 py-2 bg-gray-50 dark:bg-midnight border border-gray-200 dark:border-steel rounded-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
                      required
                    />
                    {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      value={data.email}
                      onChange={(e) => setData('email', e.target.value)}
                      className="w-full px-4 py-2 bg-gray-50 dark:bg-midnight border border-gray-200 dark:border-steel rounded-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
                      required
                    />
                    {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
                  </div>

                  {!editingEmployee && (
                    <>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          Password *
                        </label>
                        <div className="relative">
                          <input
                            type={showPassword ? 'text' : 'password'}
                            value={data.password}
                            onChange={(e) => setData('password', e.target.value)}
                            className="w-full px-4 py-2 pr-10 bg-gray-50 dark:bg-midnight border border-gray-200 dark:border-steel rounded-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
                            required={!editingEmployee}
                          />
                          <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                          >
                            {showPassword ? (
                              <EyeOff className="w-5 h-5" />
                            ) : (
                              <Eye className="w-5 h-5" />
                            )}
                          </button>
                        </div>
                        {errors.password && <p className="text-red-400 text-xs mt-1">{errors.password}</p>}
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          Confirm Password *
                        </label>
                        <div className="relative">
                          <input
                            type={showPasswordConfirmation ? 'text' : 'password'}
                            value={data.password_confirmation}
                            onChange={(e) => setData('password_confirmation', e.target.value)}
                            className="w-full px-4 py-2 pr-10 bg-gray-50 dark:bg-midnight border border-gray-200 dark:border-steel rounded-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
                            required={!editingEmployee}
                          />
                          <button
                            type="button"
                            onClick={() => setShowPasswordConfirmation(!showPasswordConfirmation)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                          >
                            {showPasswordConfirmation ? (
                              <EyeOff className="w-5 h-5" />
                            ) : (
                              <Eye className="w-5 h-5" />
                            )}
                          </button>
                        </div>
                      </div>
                    </>
                  )}

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Phone
                    </label>
                    <input
                      type="text"
                      value={data.phone}
                      onChange={(e) => setData('phone', e.target.value)}
                      className="w-full px-4 py-2 bg-gray-50 dark:bg-midnight border border-gray-200 dark:border-steel rounded-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                    {errors.phone && <p className="text-red-400 text-xs mt-1">{errors.phone}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Department *
                    </label>
                    <input
                      type="text"
                      value={data.department}
                      onChange={(e) => setData('department', e.target.value)}
                      className="w-full px-4 py-2 bg-gray-50 dark:bg-midnight border border-gray-200 dark:border-steel rounded-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
                      required
                    />
                    {errors.department && <p className="text-red-400 text-xs mt-1">{errors.department}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Position *
                    </label>
                    <input
                      type="text"
                      value={data.position}
                      onChange={(e) => setData('position', e.target.value)}
                      className="w-full px-4 py-2 bg-gray-50 dark:bg-midnight border border-gray-200 dark:border-steel rounded-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
                      required
                    />
                    {errors.position && <p className="text-red-400 text-xs mt-1">{errors.position}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Join Date *
                    </label>
                    <input
                      type="date"
                      value={data.join_date}
                      onChange={(e) => setData('join_date', e.target.value)}
                      className="w-full px-4 py-2 bg-gray-50 dark:bg-midnight border border-gray-200 dark:border-steel rounded-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
                      required
                    />
                    {errors.join_date && <p className="text-red-400 text-xs mt-1">{errors.join_date}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Status *
                    </label>
                    <select
                      value={data.status}
                      onChange={(e) => setData('status', e.target.value as any)}
                      className="w-full px-4 py-2 bg-gray-50 dark:bg-midnight border border-gray-200 dark:border-steel rounded-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
                      required
                    >
                      <option value="active">Active</option>
                      <option value="inactive">Inactive</option>
                      <option value="on-leave">On Leave</option>
                    </select>
                    {errors.status && <p className="text-red-400 text-xs mt-1">{errors.status}</p>}
                  </div>
                </div>

                <div className="flex gap-3 mt-6">
                  <button
                    type="submit"
                    disabled={processing}
                    className="flex-1 bg-primary hover:bg-steel text-white px-6 py-2 rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {processing ? 'Saving...' : editingEmployee ? 'Update Employee' : 'Add Employee'}
                  </button>
                  <button
                    type="button"
                    onClick={closeModal}
                    disabled={processing}
                    className="px-6 py-2 border border-gray-200 dark:border-steel text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-steel transition disabled:opacity-50"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}