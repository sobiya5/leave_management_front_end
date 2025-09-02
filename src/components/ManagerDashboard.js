import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getAllEmployees, getLeaveHistory, verifyLeave, cancelLeave, withdrawLeave } from '../services/api';

const ManagerDashboard = () => {
    const { empId } = useParams(); // manager's empId
    const [employees, setEmployees] = useState([]);
    const [leaveRequests, setLeaveRequests] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    // Fetch all employees and leave requests on mount
    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
                const empRes = await getAllEmployees();
                setEmployees(empRes.data);

                // Collect leave requests for employees reporting to this manager
                let requests = [];
                for (const emp of empRes.data) {
                    if (emp.managerId === empId) {
                        const leaveRes = await getLeaveHistory(emp.empId);
                        requests = [...requests, ...leaveRes.data];
                    }
                }
                setLeaveRequests(requests);
            } catch (err) {
                console.error(err);
                setError("Failed to fetch data. Try again.");
            }
            setLoading(false);
        };
        fetchData();
    }, [empId]);

    const handleApproveReject = async (requestId, approved) => {
        const remarks = approved ? '' : prompt("Enter reason for rejection:");
        try {
            await verifyLeave(requestId, approved, remarks);
            alert(`Leave ${approved ? "approved" : "rejected"} successfully`);
            // Refresh leave requests
            setLeaveRequests(leaveRequests.map(req => 
                req.id === requestId ? { ...req, leaveStatus: approved ? "APPROVED" : "REJECTED", remarks } : req
            ));
        } catch (err) {
            console.error(err);
            alert("Failed to update leave status");
        }
    };

    const handleCancelWithdraw = async (requestId, action) => {
        try {
            if (action === "cancel") await cancelLeave(requestId);
            else await withdrawLeave(requestId);

            alert(`Leave ${action}ed successfully`);
            setLeaveRequests(leaveRequests.map(req =>
                req.id === requestId ? { ...req, leaveStatus: action.toUpperCase() } : req
            ));
        } catch (err) {
            console.error(err);
            alert(`Failed to ${action} leave`);
        }
    };

    if (loading) return <div className="container mt-5">Loading manager dashboard...</div>;

    return (
        <div className="container mt-5">
            <h3 className="mb-4">Team Leave Requests</h3>
            {error && <div className="alert alert-danger">{error}</div>}

            {leaveRequests.length === 0 ? (
                <div>No leave requests found.</div>
            ) : (
                <table className="table table-bordered">
                    <thead>
                        <tr>
                            <th>Employee</th>
                            <th>From</th>
                            <th>To</th>
                            <th>Type</th>
                            <th>Days</th>
                            <th>Remarks</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {leaveRequests.map((leave) => (
                            <tr key={leave.id}>
                                <td>{leave.employee?.firstName} {leave.employee?.lastName}</td>
                                <td>{leave.fromDate}</td>
                                <td>{leave.toDate}</td>
                                <td>{leave.leaveType}</td>
                                <td>{leave.numberOfDays}</td>
                                <td>{leave.remarks || "-"}</td>
                                <td>{leave.leaveStatus}</td>
                                <td>
                                    {leave.leaveStatus === "APPLIED" && (
                                        <>
                                            <button
                                                className="btn btn-success btn-sm me-2"
                                                onClick={() => handleApproveReject(leave.id, true)}
                                            >
                                                Approve
                                            </button>
                                            <button
                                                className="btn btn-danger btn-sm me-2"
                                                onClick={() => handleApproveReject(leave.id, false)}
                                            >
                                                Reject
                                            </button>
                                        </>
                                    )}
                                    {leave.leaveStatus === "APPROVED" && (
                                        <button
                                            className="btn btn-warning btn-sm me-2"
                                            onClick={() => handleCancelWithdraw(leave.id, "cancel")}
                                        >
                                            Cancel
                                        </button>
                                    )}
                                    {leave.leaveStatus === "APPLIED" && (
                                        <button
                                            className="btn btn-secondary btn-sm"
                                            onClick={() => handleCancelWithdraw(leave.id, "withdraw")}
                                        >
                                            Withdraw
                                        </button>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
};

export default ManagerDashboard;
