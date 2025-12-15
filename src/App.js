import { useState, useEffect } from "react";
import ContactPart from "./components/ContactList/ContactList.jsx"
import "./App.css";

function App() {
  const [contacts, setContacts] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [number, setNumber] = useState("");
  
  useEffect(() => {
    console.log("ContactList updated", contacts);
  }, [contacts]);

  const addContact = () => {
    if (!name.trim() || !email.trim() || !number.trim()){
      alert('plese fill all correctly!!!')
      return;
    };

    setContacts([...contacts, {id: Date.now(), name, email, number}]);
    setName("");
    setEmail("");
    setNumber("");
  };

  const removeContact = (id) => {
    setContacts(contacts.filter((contacts) => contacts.id !== id));
  };

  return (
    <div className="main">
      <h1 className="main__title">Contact List Management</h1>

      <div className="main__form">
        <input 
        type="text" 
        className="main__form-name" 
        placeholder="Enter Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        ></input>
        
        <input 
        type="email" 
        className="main__form-email" 
        placeholder="Enter Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        ></input>

        <input 
        className="main__form-number" 
        placeholder="Enter Number"
        value={number}
        onChange={(e) => setNumber(e.target.value)}
        ></input>

        <button className="main__add-btn" onClick={addContact}>Add</button>
      </div>

      <div className="main__list">
        {contacts.map((contact) => (
          <ContactPart
            key={contact.id}
            id={contact.id}
            name={contact.name}
            email={contact.email}
            number={contact.number}
            onDelete={removeContact}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
