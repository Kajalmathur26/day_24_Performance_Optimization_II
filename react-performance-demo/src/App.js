import React, { useState, Suspense } from "react";

// Lazy load the heavy component
const HeavyComponent = React.lazy(() => import("./HeavyComponent"));

function App() {
  const [count, setCount] = useState(0);

  const increment = () => setCount(prev => prev + 1);

  return (
    <div style={{ textAlign: "center", fontFamily: "Arial, sans-serif", padding: "50px" }}>
      <h1 style={{ color: "#00796b" }}>🚀 React Performance Demo</h1>

      <div style={{ margin: "20px", fontSize: "22px" }}>
        <span>Counter: {count}</span>
        <button 
          onClick={increment} 
          style={{
            marginLeft: "15px",
            padding: "10px 20px",
            backgroundColor: "#004d40",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            fontWeight: "bold"
          }}
        >
          Increment
        </button>
      </div>

      {/* Lazy loading with fallback */}
      <Suspense fallback={
        <div style={{
          marginTop: "30px",
          fontSize: "18px",
          color: "#00796b"
        }}>
          ⏳ Loading heavy component...
        </div>
      }>
        <HeavyComponent />
      </Suspense>
    </div>
  );
}

export default App;
