import { useState } from "react"

export default function ContactsForm() {

    const [contacts, setContacts] = useState([
        { id: '1', name: 'Home', number: '0342539904' },
        { id: '2', name: 'Frank', number: '3483220591' },
        { id: '3', name: 'Lucia', number: '3450377572' },
    ])
    const [contactName, setContactName] = useState('')
    const [contactNumber, setContactNumber] = useState('')

    const addContact = (e) => {
        e.preventDefault()
        if (!contactName.trim() || !contactNumber.trim()) return //se nome o numero sono vuoti -> return e non faccio modifiche
        setContacts((prev) => [...prev, { id: crypto.randomUUID(), name: contactName, number: contactNumber }]) //prev è lo stato precedente. Creo un nuovo array, copio tutti i contatti esistenti poi aggiungo il nuovo oggetto
        setContactName('')                    //usiamo crypto.randomUUID() per generare un id automaticamente univoco (altrimenti in ordine se cancellassi un elemento mi ritroverei con due id uguali)
        setContactNumber('')
    }

    const removeContact = (id) => {
        setContacts((prev) => prev.filter((c) => c.id !== id)) //crea nuovo array con tutti gli elementi con id diverso da quello che vogliamo eliminare
    }

    return (
        <div className="m-10">
            <form onSubmit={addContact} className="flex gap-3 items-center">
                <label htmlFor="new">New contact name</label>
                <input type="text" id="new" value={contactName} placeholder="Enter the contact name..." className="border p-1" onChange={
                    (e) => { setContactName(e.target.value) }
                } />
                <label htmlFor="number">New contact number</label>
                <input type="text" id="number" value={contactNumber} placeholder="Enter the phone number..." className="border p-1" onChange={
                    (e) => { setContactNumber(e.target.value) }
                } />
                <button type="submit" className="border-2 border-cyan-600 px-2 uppercase">Add</button>
            </form>
            <ul className="mt-4">
                {contacts.map((contact) => (
                    <li key={contact.id} className="flex gap-3 items-center">
                        <span>{contact.name}: {contact.number}</span>
                        <button className="border-b-2 border-red-500 px-2" onClick={() => removeContact(contact.id)}>Rimuovi</button>
                    </li>
                ))}
            </ul>
        </div>
    )
}
