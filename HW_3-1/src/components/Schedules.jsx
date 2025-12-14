import React from 'react';
import './Schedules.css';

const Schedules = ({ children, date }) => {

    const processDate = (inputDate) => {
    let dateObj = new Date(inputDate);

    if (isNaN(dateObj.getTime())) {
      console.warn("Некоректна дата, використовуємо поточну дату.");
      dateObj = new Date();
    }
    const dayName = new Intl.DateTimeFormat('uk-UA', { weekday: 'long' }).format(dateObj);
    const capitalizedDayName = dayName.charAt(0).toUpperCase() + dayName.slice(1);

    const formattedDate = new Intl.DateTimeFormat('uk-UA', { 
      day: '2-digit', 
      month: 'long', 
      year: 'numeric' 
    }).format(dateObj);

    return { dayTitle: `Rozklad na ${capitalizedDayName}`.replace("Rozklad na ", "Розклад на "), dateText: formattedDate, rawDay: capitalizedDayName };
  };

  const { rawDay, dateText } = processDate(date);

  return (
    <div className="schedules-container">
      <div className="schedules-header">
        <h1>Розклад на {rawDay}</h1>
        <p className="date-subtitle">{dateText}</p>
      </div>
      <div className="schedules-list">
        {children}
      </div>
    </div>
  );
};

export default Schedules;