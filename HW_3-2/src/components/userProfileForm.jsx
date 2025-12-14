import React, { useState } from 'react';
import './UserProfileForm.css';

const UserProfileForm = () => {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [country, setCountry] = useState("Ukraine");

  const handleClear = () => {
    setName("");
    setAge("");
    setCountry("Ukraine");
  };

  return (
    <div className="form-container">
      <h2>User Profile Form</h2>

      <div className="input-group">
        <label>Name:</label>
        <input 
          type="text" 
          value={name} 
          onChange={(e) => setName(e.target.value)} 
          placeholder="Enter your name"
        />
        <p className="field-value">Name: {name}</p>
      </div>

      <div className="input-group">
        <label>Age:</label>
        <input 
          type="number" 
          value={age} 
          onChange={(e) => setAge(e.target.value)} 
          placeholder="Enter your age"
        />
        <p className="field-value">Age: {age}</p>
      </div>

      <div className="input-group">
        <label>Country:</label>
        <select 
          value={country} 
          onChange={(e) => setCountry(e.target.value)}
        >
          <option value="Ukraine">Ukraine</option>
          <option value="Poland">Poland</option>
          <option value="USA">USA</option>
          <option value="Germany">Germany</option>
          <option value="Canada">Canada</option>
        </select>
        <p className="field-value">Country: {country}</p>
      </div>

      <button className="clear-btn" onClick={handleClear}>
        Clear Form
      </button>

      <div className="summary-box">
        <h3>Summary:</h3>
        <p>
          Hello, <strong>{name || "..."}</strong> from <strong>{country}</strong>! 
          You are <strong>{age || "..."}</strong> years old.
        </p>
      </div>
    </div>
  );
};

export default UserProfileForm;