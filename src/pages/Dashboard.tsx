import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useEmployees } from '../hooks/useEmployees';
import { storage } from '../utils/storage';
import type { Employee } from '../utils/storage';
import { EmployeeTable } from '../components/EmployeeTable';
import { EmployeeForm } from '../components/EmployeeForm';
import { SearchFilter } from '../components/SearchFilter';
import '../styles/main.css';

export const Dashboard = () => {
  const navigate = useNavigate();
  const {
    employees: allEmployees,
    loading,
    addEmployee,
    updateEmployee,
    deleteEmployee,
    getEmployeeById
  } = useEmployees();

  const [showForm, setShowForm] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState<Employee | undefined>();
  const [searchTerm, setSearchTerm] = useState('');
  const [genderFilter, setGenderFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  const filteredEmployees = useMemo(() => {
    let filtered = [...allEmployees];

    if (searchTerm) {
      filtered = filtered.filter(emp =>
        emp.fullName.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (genderFilter) {
      filtered = filtered.filter(emp => emp.gender === genderFilter);
    }

    if (statusFilter) {
      const isActive = statusFilter === 'active';
      filtered = filtered.filter(emp => emp.isActive === isActive);
    }

    return filtered;
  }, [allEmployees, searchTerm, genderFilter, statusFilter]);

  const stats = useMemo(() => {
    const total = allEmployees.length;
    const active = allEmployees.filter(emp => emp.isActive).length;
    const inactive = total - active;
    return { total, active, inactive };
  }, [allEmployees]);

  const handleAddClick = () => {
    setEditingEmployee(undefined);
    setShowForm(true);
  };

  const handleEdit = (employee: Employee) => {
    setEditingEmployee(employee);
    setShowForm(true);
  };

  const handleFormSubmit = (employee: Employee) => {
    try {
      if (editingEmployee) {
        updateEmployee(employee);
      } else {
        addEmployee(employee);
      }
      setShowForm(false);
      setEditingEmployee(undefined);
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('Failed to save employee. Please try again.');
    }
  };

  const handleFormCancel = () => {
    setShowForm(false);
    setEditingEmployee(undefined);
  };

  const handleDelete = (id: string) => {
    deleteEmployee(id);
  };

  const handleToggleActive = (id: string) => {
    const employee = getEmployeeById(id);
    if (employee) {
      updateEmployee({ ...employee, isActive: !employee.isActive });
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleLogout = () => {
    storage.setAuth(false);
    navigate('/login');
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>Employee Management Dashboard</h1>
        <button onClick={handleLogout} className="btn btn-secondary">
          Logout
        </button>
      </header>

      <div className="dashboard-content">
        <div className="dashboard-summary">
          <div className="stat-card">
            <h3>Total Employees</h3>
            <p className="stat-number">{stats.total}</p>
          </div>
          <div className="stat-card">
            <h3>Active</h3>
            <p className="stat-number stat-active">{stats.active}</p>
          </div>
          <div className="stat-card">
            <h3>Inactive</h3>
            <p className="stat-number stat-inactive">{stats.inactive}</p>
          </div>
        </div>

        {showForm ? (
          <EmployeeForm
            employee={editingEmployee}
            onSubmit={handleFormSubmit}
            onCancel={handleFormCancel}
          />
        ) : (
          <>
            <div className="dashboard-actions">
              <button onClick={handleAddClick} className="btn btn-primary">
                + Add Employee
              </button>
            </div>

            <SearchFilter
              searchTerm={searchTerm}
              onSearchChange={setSearchTerm}
              genderFilter={genderFilter}
              onGenderFilterChange={setGenderFilter}
              statusFilter={statusFilter}
              onStatusFilterChange={setStatusFilter}
            />

            <EmployeeTable
              employees={filteredEmployees}
              onEdit={handleEdit}
              onDelete={handleDelete}
              onToggleActive={handleToggleActive}
              onPrint={handlePrint}
            />
          </>
        )}
      </div>
    </div>
  );
};

