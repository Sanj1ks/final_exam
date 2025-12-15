import './ContactList.css'

function ContactList({id, name, email, number, onDelete}) {
    return (
            <div className="contact-part">
                <span className="contact-part__name">Name: {name}</span>
                <span className="contact-part__name">Email: {email}</span>
                <span className="contact-part__name">Number: {number}</span>
                <button className="contact-part__delete-btn" onClick={() => onDelete(id)}>X</button>
            </div>
        );
}

export default ContactList