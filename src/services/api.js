import axios from 'axios';

const API_URL = 'http://localhost:8080';

// Login a user (Employee)
export const loginUser = (empId, email) => {
    return axios.post(`${API_URL}/employee/login`, { empId, email });
};

// Get employee details by empId
export const getEmployeeDetails = (empId) => {
    return axios.get(`${API_URL}/employee/${empId}`);
};

// Submit a leave request
export const submitLeave = (leaveRequest, empId, managerId) => {
  return axios.post(
    `${API_URL}/leaves/applyleaverequest`, // Corrected the base URL
    leaveRequest,
    {
      params: { empId, managerId }
    }
  );
};

// Get leave history for a specific employee
export const getLeaveHistory = (empId) => {
    return axios.get(`${API_URL}/leaves/viewleavehistory/${empId}`);
};

// Get all employees (for manager to see team members)
export const getAllEmployees = () => {
    return axios.get(`${API_URL}/employee/all`);
};

// Get all holidays from the system
export const getAllHolidays = () => {
    return axios.get(`${API_URL}/holidays/viewholidaylist`);
};

// Add holiday details (admin functionality)
export const addHoliday = (holidayData) => {
    return axios.post(`${API_URL}/holidays/addholidaydetails`, holidayData);
};

// Verify a leave request (approve/reject)
export const verifyLeave = (id, approved, remarks) => {
    return axios.put(`${API_URL}/leaves/verifyleaverequest/${id}?approved=${approved}&remarks=${remarks || ''}`);
};

// Cancel a leave request (when approved)
export const cancelLeave = (id) => {
    return axios.put(`${API_URL}/leaves/cancelleave/${id}`);
};

// Withdraw a leave request (when applied, but not yet approved)
export const withdrawLeave = (id) => {
    return axios.put(`${API_URL}/leaves/withdrawleave/${id}`);
};

// Get leave balance (remaining leave days for employee)
export const getLeaveBalance = (empId) => {
    return axios.get(`${API_URL}/leaves/leavebalance/${empId}`);
};

// Get pending leave requests (manager-specific feature)
export const getPendingLeaveRequests = (managerId) => {
    return axios.get(`${API_URL}/leaves/pendingleaverequests/${managerId}`);
};

// Get leave approval/rejection history (for auditing purposes)
export const getLeaveRequestAuditHistory = (leaveId) => {
    return axios.get(`${API_URL}/leaves/leaveaudit/${leaveId}`);
};

// Get holiday details by year (admin-specific)
export const getHolidaysByYear = (year) => {
    return axios.get(`${API_URL}/holidays/yearlyholidays/${year}`);
};
