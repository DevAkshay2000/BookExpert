export interface Employee {
  id: string;
  fullName: string;
  gender: 'Male' | 'Female' | 'Other';
  dob: string;
  state: string;
  isActive: boolean;
  profileImage: string;
}

const STORAGE_KEY = 'employees';
const AUTH_KEY = 'isAuthenticated';

export const storage = {
  getEmployees: (): Employee[] => {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  },

  saveEmployee: (employee: Employee): void => {
    try {
      const employees = storage.getEmployees();
      const index = employees.findIndex(emp => emp.id === employee.id);
      
      if (index >= 0) {
        employees[index] = employee;
      } else {
        employees.push(employee);
      }
      
      localStorage.setItem(STORAGE_KEY, JSON.stringify(employees));
    } catch (error) {
      console.error('Error saving employee:', error);
      throw error;
    }
  },

  deleteEmployee: (id: string): void => {
    try {
      const employees = storage.getEmployees();
      const filtered = employees.filter(emp => emp.id !== id);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
    } catch (error) {
      console.error('Error deleting employee:', error);
      throw error;
    }
  },

  setAuth: (isAuthenticated: boolean): void => {
    localStorage.setItem(AUTH_KEY, JSON.stringify(isAuthenticated));
  },

  getAuth: (): boolean => {
    const data = localStorage.getItem(AUTH_KEY);
    return data ? JSON.parse(data) : false;
  }
};

