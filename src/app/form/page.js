"use client";

import { useState } from 'react';

export default function Form() {
  const [formData, setFormData] = useState({
    studentId: '',
    name: '',
    course: '',
    fee: '',
    location: '',
    phone: ''
  });

  const handleChange = (e) => {
    setFormData({ 
      ...formData, 
      [e.target.name]: e.target.value 
    });
  };

 const handleSubmit = async (e) => {
  e.preventDefault();

  const formattedData = {
    ...formData,
    fee: Number(formData.fee),
    phone: Number(formData.phone),
  };

  const response = await fetch('/api/students', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(formattedData)
  });

  let data;

  try {
    data = await response.json();
  } catch (err) {
    console.log("No JSON response");
    alert("Server error (no response)");
    return;
  }

  if (response.ok) {
    alert('Student added successfully!');
  } else {
    console.log("ERROR:", data);
    alert(data?.error || "Something went wrong");
  }
};

  return (
    <form onSubmit={handleSubmit}>
      <input name="studentId" value={formData.studentId} onChange={handleChange} placeholder="Student ID" required />
      <input name="name" value={formData.name} onChange={handleChange} placeholder="Name" required />
      <input name="course" value={formData.course} onChange={handleChange} placeholder="Course" required />
      <input name="fee" type="number" value={formData.fee} onChange={handleChange} placeholder="Fee" required />
      <input name="location" value={formData.location} onChange={handleChange} placeholder="Location" required />
      <input name="phone" type="number" value={formData.phone} onChange={handleChange} placeholder="Phone" required />
      <button type="submit">Submit</button>
    </form>
  );
}