import React from 'react';

const CourseCard = ({ course, enrolled, progress, favorite, onEnroll, onProgress, onFavorite }) => {
  return (
    <div style={{
      border: '1px solid #ddd',
      borderRadius: '10px',
      padding: '15px',
      width: '220px',
      textAlign: 'center',
      boxShadow: '0 2px 6px rgba(0,0,0,0.1)'
    }}>
      <h3>{course.title}</h3>
      <p>👨‍🏫 {course.author}</p>
      <p>⏳ {course.duration}</p>

      {enrolled ? (
        <div>
          <p style={{ fontWeight: 'bold', color: 'green' }}>✅ Enrolled</p>

          {/* Progress Bar */}
          <div style={{ background: '#eee', borderRadius: '5px', height: '10px', margin: '10px 0' }}>
            <div
              style={{
                width: `${progress}%`,
                background: 'green',
                height: '100%',
                borderRadius: '5px'
              }}
            />
          </div>
          <p>{progress}% completed</p>

          {/* Buttons */}
          <button
            onClick={() => onProgress(Math.min(progress + 10, 100))}
            style={{
              background: 'blue',
              color: 'white',
              border: 'none',
              padding: '6px 10px',
              borderRadius: '5px',
              marginRight: '5px',
              cursor: 'pointer'
            }}
          >
            + Progress
          </button>

          <button
            onClick={onFavorite}
            style={{
              background: favorite ? 'orange' : 'gray',
              color: 'white',
              border: 'none',
              padding: '6px 10px',
              borderRadius: '5px',
              cursor: 'pointer'
            }}
          >
            {favorite ? '★ Favorite' : '☆ Add Favorite'}
          </button>
        </div>
      ) : (
        <button
          onClick={onEnroll}
          style={{
            background: 'green',
            color: 'white',
            border: 'none',
            padding: '8px 12px',
            borderRadius: '5px',
            cursor: 'pointer'
          }}
        >
          Enroll
        </button>
      )}
    </div>
  );
};

export default CourseCard;
