import React from 'react';
import './Schedule.css';

const Schedule = ({ time, duration, subject, classroom, teacher, color }) => {
  return (
    <div className="schedule-card" style={{ borderLeft: `5px solid ${color}` }}>
      <div className="schedule-time">
        <span className="time-start">{time}</span>
        <span className="time-duration">{duration}</span>
      </div>
      
      <div className="schedule-details">
        <h3 className="subject-title">{subject}</h3>
        <p className="classroom">{classroom}</p>
        {teacher && <p className="teacher">{teacher}</p>}
      </div>
    </div>
  );
};

export default Schedule;