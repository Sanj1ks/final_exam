import { useState, useEffect } from "react";
import GuestCard from "./components/GuestCard/GuestCard";
import "./App.css";

export default function App() {
  const [guests, setGuests] = useState([]);
  const [name, setName] = useState("");


  useEffect(() => {
    console.log("Guest list updated:", guests);
  }, [guests]);



  const addGuest = () => {
    if (!name.trim()) return;
    setGuests([...guests, { id: Date.now(), name }]);
    setName("");
  };


  const removeGuest = (id) => {
    setGuests(guests.filter((guest) => guest.id !== id));
  };


  return (
    <div className="app">
      <h1 className="app__title">Guest List</h1>


      <div className="app__controls">
        <input
          className="app__input"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter guest name"
        />
        <button className="app__add-btn" onClick={addGuest}>Add</button>
      </div>

      <div className="app__list">
        {guests.map((guest) => (
          <GuestCard
            key={guest.id}
            id={guest.id}
            name={guest.name}
            onDelete={removeGuest}
          />
        ))}
      </div>
    </div>
  );
}