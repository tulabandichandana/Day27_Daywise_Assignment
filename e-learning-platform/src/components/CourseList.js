import React from 'react';
import CourseCard from './CourseCard';

const CourseList = ({ enrolledCourses, onEnroll, onProgress, onFavorite }) => {
  const courses = [
    { id: 1, title: 'React Basics', author: 'John Doe', duration: '6h' },
    { id: 2, title: 'Java Programming', author: 'Jane Smith', duration: '8h' },
    { id: 3, title: 'Python for Data Science', author: 'Alice', duration: '10h' },
    { id: 4, title: 'Web Development Bootcamp', author: 'Bob', duration: '12h' },
  ];

  return (
    <div>
      <h2>Available Courses</h2>
      <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
        {courses.map((course) => {
          const enrolled = enrolledCourses.find((c) => c.id === course.id);
          return (
            <CourseCard
              key={course.id}
              course={course}
              enrolled={!!enrolled}
              progress={enrolled ? enrolled.progress : 0}
              favorite={enrolled ? enrolled.favorite : false}
              onEnroll={() => onEnroll(course)}
              onProgress={(p) => onProgress(course.id, p)}
              onFavorite={() => onFavorite(course.id)}
            />
          );
        })}
      </div>
    </div>
  );
};

export default CourseList;
