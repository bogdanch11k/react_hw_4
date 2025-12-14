import React, { useState } from 'react';
import './App.css';
import Schedules from './components/Schedules';
import Schedule from './components/Schedule';
import { schedulesData } from './mocks/schedulesData';

function App() {
  const [currentDate, setCurrentDate] = useState("2025-12-16");

  return (
    <div className="App">
      <Schedules date={currentDate}>
        {schedulesData.map((lesson) => (
          <Schedule
            key={lesson.id}
            time={lesson.time}
            duration={lesson.duration}
            subject={lesson.subject}
            classroom={lesson.classroom}
            teacher={lesson.teacher}
            color={lesson.color}
          />
        ))}
      </Schedules>
    </div>
  );
}

export default App;