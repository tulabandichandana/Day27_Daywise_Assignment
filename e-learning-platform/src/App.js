import React, { useState } from 'react';
import CourseList from './components/CourseList';

function App() {
  // State: enrolled courses
  const [enrolledCourses, setEnrolledCourses] = useState([]);

  // Handle enrollment
  const handleEnroll = (course) => {
    if (!enrolledCourses.find((c) => c.id === course.id)) {
      setEnrolledCourses([...enrolledCourses, { ...course, progress: 0 }]);
    }
  };

  // Handle progress update
  const updateProgress = (courseId, newProgress) => {
    setEnrolledCourses((prev) =>
      prev.map((c) =>
        c.id === courseId ? { ...c, progress: newProgress } : c
      )
    );
  };

  // Handle marking as favorite
  const toggleFavorite = (courseId) => {
    setEnrolledCourses((prev) =>
      prev.map((c) =>
        c.id === courseId ? { ...c, favorite: !c.favorite } : c
      )
    );
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>📚 E-Learning Platform</h1>
      <CourseList
        enrolledCourses={enrolledCourses}
        onEnroll={handleEnroll}
        onProgress={updateProgress}
        onFavorite={toggleFavorite}
      />
    </div>
  );
}

export default App;
