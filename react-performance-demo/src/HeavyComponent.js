import React from "react";

const HeavyComponent = () => {
  console.log("Heavy Component Rendered!");

  // Simulate lots of items to make it "heavy"
  const items = Array.from({ length: 500 }, (_, i) => `Item ${i + 1}`);

  return (
    <div style={{
      margin: "30px auto",
      padding: "20px",
      maxWidth: "600px",
      backgroundColor: "#e0f7fa",
      borderRadius: "15px",
      boxShadow: "0 5px 15px rgba(0,0,0,0.2)"
    }}>
      <h2 style={{ color: "#006064" }}>🌟 Heavy Component</h2>
      <p style={{ fontStyle: "italic", color: "#004d40" }}>
        I am lazy loaded and memoized. I won’t re-render when the counter changes!
      </p>
      <ul style={{ maxHeight: "200px", overflowY: "scroll", textAlign: "left" }}>
        {items.map(item => <li key={item}>{item}</li>)}
      </ul>
    </div>
  );
};

// Wrap with React.memo to avoid unnecessary re-renders
export default React.memo(HeavyComponent);
