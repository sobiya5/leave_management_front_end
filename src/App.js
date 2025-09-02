import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Login from './components/Login';
import EmployeeDashboard from './components/EmployeeDashboard';
import PublicHolidayDashboard from './components/PublicHolidayDashboard';
import ManagerDashboard from './components/ManagerDashboard';

const App = () => {
    return (
        <Routes>
            {/* Login route */}
            <Route path="/" element={<Login />} />
            
            {/* Employee Dashboard */}
            <Route path="/employee-dashboard/:empId" element={<EmployeeDashboard />} />
            
            {/* Manager Dashboard */}
            <Route path="/manager-dashboard/:empId" element={<ManagerDashboard />} />
            
            {/* Public Holiday Dashboard */}
            <Route path="/holidays" element={<PublicHolidayDashboard />} />
        </Routes>
    );
};

export default App;
