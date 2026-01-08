import { useState, useEffect, useRef } from 'react';
import type { Employee } from '../utils/storage';
import '../styles/main.css';

interface EmployeeTableProps {
  employees: Employee[];
  onEdit: (employee: Employee) => void;
  onDelete: (id: string) => void;
  onToggleActive: (id: string) => void;
  onPrint: () => void;
}

export const EmployeeTable = ({
  employees,
  onEdit,
  onDelete,
  onToggleActive,
  onPrint
}: EmployeeTableProps) => {
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const confirmRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!deleteConfirmId) {
      document.body.style.overflow = '';
      return;
    }

    document.body.style.overflow = 'hidden';

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDeleteConfirmId(null);
      }
    };

    document.addEventListener('keydown', handleEscape);

    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', handleEscape);
    };
  }, [deleteConfirmId]);

  const handleDeleteClick = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    e.stopPropagation();
    setDeleteConfirmId(id);
  };

  const handleDeleteConfirm = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      onDelete(id);
      setDeleteConfirmId(null);
    } catch (error) {
      console.error('Error deleting employee:', error);
    }
  };

  const handleDeleteCancel = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDeleteConfirmId(null);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  };

  if (employees.length === 0) {
    return (
      <div className="empty-state">
        <p>No employees found. Add a new employee to get started.</p>
      </div>
    );
  }

  const employeeToDelete = employees.find(emp => emp.id === deleteConfirmId);

  return (
    <>
      <div className="table-container">
        <div className="table-header">
          <h3>Employee List</h3>
          <button onClick={onPrint} className="btn btn-secondary">
            Print
          </button>
        </div>
        <div className="table-wrapper">
          <table className="employee-table">
            <thead>
              <tr>
                <th>Employee ID</th>
                <th>Profile Image</th>
                <th>Full Name</th>
                <th>Gender</th>
                <th>Date of Birth</th>
                <th>State</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {employees.map(employee => (
                <tr key={employee.id}>
                  <td>{employee.id}</td>
                  <td>
                    {employee.profileImage ? (
                      <img
                        src={employee.profileImage}
                        alt={employee.fullName}
                        className="profile-thumbnail"
                      />
                    ) : (
                      <div className="profile-placeholder">No Image</div>
                    )}
                  </td>
                  <td>{employee.fullName}</td>
                  <td>{employee.gender}</td>
                  <td>{formatDate(employee.dob)}</td>
                  <td>{employee.state}</td>
                  <td>
                    <label className="toggle-switch">
                      <input
                        type="checkbox"
                        checked={employee.isActive}
                        onChange={() => onToggleActive(employee.id)}
                      />
                      <span className="toggle-label">
                        {employee.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </label>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button
                        onClick={() => onEdit(employee)}
                        className="btn-icon btn-edit"
                        title="Edit"
                      >
                        ✏️
                      </button>
                      <button
                        onClick={(e) => handleDeleteClick(e, employee.id)}
                        className="btn-icon btn-delete"
                        title="Delete"
                      >
                        🗑️
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {deleteConfirmId && employeeToDelete && (
        <div className="modal-overlay" onClick={handleDeleteCancel}>
          <div 
            ref={confirmRef}
            className="delete-confirm-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <h3>Confirm Delete</h3>
            </div>
            <div className="modal-body">
              <p>Are you sure you want to delete <strong>{employeeToDelete.fullName}</strong>?</p>
              <p className="modal-warning">This action cannot be undone.</p>
            </div>
            <div className="modal-footer">
              <button
                type="button"
                onClick={handleDeleteCancel}
                className="btn btn-secondary"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={(e) => handleDeleteConfirm(e, employeeToDelete.id)}
                className="btn btn-danger"
              >
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

