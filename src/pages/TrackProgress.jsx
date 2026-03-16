import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import 'bootstrap/dist/css/bootstrap.min.css';

// Mock Data (In a real app, this comes from your MySQL/PostgreSQL via API)
const weightData = [
  { day: 'Mon', weight: 80 },
  { day: 'Tue', weight: 79.5 },
  { day: 'Wed', weight: 79.2 },
  { day: 'Thu', weight: 79.8 },
  { day: 'Fri', weight: 79.0 },
  { day: 'Sat', weight: 78.5 },
  { day: 'Sun', weight: 78.2 },
];

const calorieData = [
  { day: 'Mon', consumed: 2100, target: 2000 },
  { day: 'Tue', consumed: 1900, target: 2000 },
  { day: 'Wed', consumed: 2200, target: 2000 },
  { day: 'Thu', consumed: 1800, target: 2000 },
  { day: 'Fri', consumed: 2050, target: 2000 },
  { day: 'Sat', consumed: 2500, target: 2000 },
  { day: 'Sun', consumed: 1950, target: 2000 },
];

const TrackProgress = () => {
  return (
    <div className="container mt-4">
      <h2 className="mb-4 fw-bold text-success">Your Progress Dashboard</h2>

      {/* KPI Cards Row */}
      <div className="row mb-4">
        <div className="col-md-4">
          <div className="card shadow-sm border-0 bg-light p-3">
            <h6>Current BMI</h6>
            <h3 className="text-primary">24.2</h3>
            <small className="text-muted">Status: Healthy</small>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card shadow-sm border-0 bg-light p-3">
            <h6>Weight Lost</h6>
            <h3 className="text-success">-1.8 kg</h3>
            <small className="text-muted">Last 7 days</small>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card shadow-sm border-0 bg-light p-3">
            <h6>Goal Reach</h6>
            <h3 className="text-warning">65%</h3>
            <div className="progress" style={{ height: '10px' }}>
              <div className="progress-bar bg-warning" style={{ width: '65%' }}></div>
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        {/* Weight Trend Chart */}
        <div className="col-lg-6 mb-4">
          <div className="card shadow-sm p-3 border-0">
            <h5 className="mb-3">Weight Trend (kg)</h5>
            <div style={{ width: '100%', height: 300 }}>
              <ResponsiveContainer>
                <LineChart data={weightData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="day" />
                  <YAxis domain={['dataMin - 1', 'dataMax + 1']} />
                  <Tooltip />
                  <Line type="monotone" dataKey="weight" stroke="#198754" strokeWidth={3} dot={{ r: 6 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Calorie Intake Chart */}
        <div className="col-lg-6 mb-4">
          <div className="card shadow-sm p-3 border-0">
            <h5 className="mb-3">Calorie Intake vs Target</h5>
            <div style={{ width: '100%', height: 300 }}>
              <ResponsiveContainer>
                <BarChart data={calorieData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="day" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="consumed" fill="#0d6efd" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrackProgress;