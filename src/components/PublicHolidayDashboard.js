import React, { useState, useEffect } from 'react';
import { getAllHolidays, addHoliday } from '../services/api';

const PublicHolidayDashboard = () => {
    const [date, setDate] = useState('');
    const [details, setDetails] = useState('');
    const [holidays, setHolidays] = useState([]);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchHolidays = async () => {
            try {
                const res = await getAllHolidays();
                setHolidays(res.data);
            } catch (err) {
                console.error(err);
                setError("Failed to fetch holidays");
            }
            setLoading(false);
        };
        fetchHolidays();
    }, []);

    const handleAddHoliday = async (e) => {
        e.preventDefault();
        setError('');
        if (!date || !details) {
            setError("Both date and details are required");
            return;
        }
        try {
            await addHoliday({ date, holidayDetails: details });
            alert("Holiday added successfully");
            setHolidays([...holidays, { date, holidayDetails: details }]);
            setDate('');
            setDetails('');
        } catch (err) {
            console.error(err);
            setError("Failed to add holiday");
        }
    };

    if (loading) return <div className="container mt-5">Loading holidays...</div>;

    return (
        <div className="container mt-5">
            <h3 className="mb-4">Public Holidays</h3>
            {error && <div className="alert alert-danger">{error}</div>}
            <div className="card p-4 mb-5 shadow-sm">
                <form onSubmit={handleAddHoliday}>
                    <div className="row mb-3">
                        <div className="col">
                            <label>Date</label>
                            <input type="date" className="form-control" value={date} onChange={(e) => setDate(e.target.value)} required />
                        </div>
                        <div className="col">
                            <label>Details</label>
                            <input type="text" className="form-control" value={details} onChange={(e) => setDetails(e.target.value)} required />
                        </div>
                    </div>
                    <button type="submit" className="btn btn-success">Add Holiday</button>
                </form>
            </div>
            <h4>Existing Holidays</h4>
            <table className="table table-bordered">
                <thead>
                    <tr>
                        <th>Date</th>
                        <th>Details</th>
                    </tr>
                </thead>
                <tbody>
                    {holidays.map((h, index) => (
                        <tr key={index}>
                            <td>{h.date}</td>
                            <td>{h.holidayDetails}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default PublicHolidayDashboard;

