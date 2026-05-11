import { useState, useEffect } from 'react';

export const useProgress = () => {
  const [completedDays, setCompletedDays] = useState(() => {
    const saved = localStorage.getItem('completedDays');
    return saved ? JSON.parse(saved) : [];
  });

  const [currentDay, setCurrentDay] = useState(() => {
    const saved = localStorage.getItem('currentDay');
    return saved ? parseInt(saved) : 1;
  });

  useEffect(() => {
    localStorage.setItem('completedDays', JSON.stringify(completedDays));
  }, [completedDays]);

  useEffect(() => {
    localStorage.setItem('currentDay', currentDay.toString());
  }, [currentDay]);

  const toggleDayCompletion = (dayId) => {
    setCompletedDays(prev => 
      prev.includes(dayId) 
        ? prev.filter(id => id !== dayId)
        : [...prev, dayId]
    );
  };

  const isDayCompleted = (dayId) => completedDays.includes(dayId);

  return {
    completedDays,
    currentDay,
    setCurrentDay,
    toggleDayCompletion,
    isDayCompleted,
    progress: (completedDays.length / 33) * 100
  };
};
