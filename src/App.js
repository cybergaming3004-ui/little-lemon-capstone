
import React from 'react';
import BookingForm from './BookingForm';
import './App.css';

function App() {
  return (
    <div className="App">
      <header style={{ backgroundColor: '#F4CE14', padding: '10px', textAlign: 'center' }}>
        <h1>Little Lemon Restaurant</h1>
      </header>
      <main>
        <BookingForm />
      </main>
    </div>
  );
}

export default App;