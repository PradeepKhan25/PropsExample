import React, { useState } from 'react';
import './index.css'; // Make sure to import the CSS file

// This component receives a 'name' prop
function Welcome(props) {
  return <h3>Hello, {props.name}! Welcome to React.</h3>;
}

// The main component that manages the state and renders the Welcome component
function PropsExample() {
  // Use state to manage the name
  const [name, setName] = useState('Developer');

  return (
    <div className="interactive-demo">
      <h3>Props Example</h3>
      <p>This demonstrates how data is passed between components using props.</p>
      
      {/* Pass the 'name' state as a prop to the Welcome component */}
      <Welcome name={name} />

      {/* Input to update the 'name' state */}
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter your name"
      />
    </div>
  );
}

export default PropsExample;

