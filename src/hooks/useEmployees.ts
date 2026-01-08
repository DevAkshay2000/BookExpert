import { useState, useEffect } from 'react';
import { storage } from '../utils/storage';
import type { Employee } from '../utils/storage';

export const useEmployees = () => {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadEmployees();
  }, []);

  const loadEmployees = () => {
    setLoading(true);
    const data = storage.getEmployees();
    setEmployees(data);
    setLoading(false);
  };

  const addEmployee = (employee: Employee) => {
    storage.saveEmployee(employee);
    loadEmployees();
  };

  const updateEmployee = (employee: Employee) => {
    storage.saveEmployee(employee);
    loadEmployees();
  };

  const deleteEmployee = (id: string) => {
    storage.deleteEmployee(id);
    loadEmployees();
  };

  const getEmployeeById = (id: string): Employee | undefined => {
    return employees.find(emp => emp.id === id);
  };

  return {
    employees,
    loading,
    addEmployee,
    updateEmployee,
    deleteEmployee,
    getEmployeeById,
    refreshEmployees: loadEmployees
  };
};

