import React, { useState } from 'react';
import StepsTracker from './components/StepsTracker';
import CaloriesTracker from './components/CaloriesTracker';
import WaterTracker from './components/WaterTracker';

function App() {
  // State for all fitness metrics
  const [steps, setSteps] = useState(0);
  const [calories, setCalories] = useState(0);
  const [water, setWater] = useState(0);

  // User details (passed as props)
  const user = {
    name: "Alice Johnson",
    age: 25,
    weight: 60
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h1>💪 Fitness Tracker Dashboard</h1>
      <h3>User: {user.name} | Age: {user.age} | Weight: {user.weight}kg</h3>

      <div style={{ display: 'flex', gap: '20px', marginTop: '20px' }}>
        <StepsTracker steps={steps} onAddSteps={() => setSteps(steps + 500)} user={user} />
        <CaloriesTracker calories={calories} onAddCalories={() => setCalories(calories + 50)} user={user} />
        <WaterTracker water={water} onAddGlass={() => setWater(water + 1)} user={user} />
      </div>

      {/* Combined Summary */}
      <div style={{ marginTop: '30px', padding: '15px', border: '2px solid #ccc', borderRadius: '10px' }}>
        <h2>📊 Daily Summary</h2>
        <p>🚶 Steps Walked: {steps}</p>
        <p>🔥 Calories Burned: {calories}</p>
        <p>💧 Water Intake: {water} glasses</p>
      </div>
    </div>
  );
}

export default App;
