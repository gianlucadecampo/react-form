import { useState } from "react"

export default function RestaurantBookingForm() {

    const [name, setName] = useState('')
    const [quantity, setQuantity] = useState(0)
    const [date, setDate] = useState(0)
    const [visual, setVisual] = useState(false)

    return (
        <div>
            <form action="" className="flex gap-3 m-10"
                onSubmit={(e) => {
                    e.preventDefault()
                    setVisual(!visual)
                }}>
                <div className="flex flex-col">
                    <label htmlFor="bookingName">Your name</label>
                    <input type="text" id="bookingName" value={name} className="border p-1"
                        onChange={(e) => { setName(e.target.value) }} />
                </div>
                <div className="flex flex-col">
                    <label htmlFor="quantity">How many</label>
                    <input type="number" id="quantity" value={quantity} className="border p-1"
                        onChange={(e) => { setQuantity(Number(e.target.value)) }} />
                </div>
                <div className="flex flex-col">
                    <label htmlFor="date">When</label>
                    <input type="date" id="date" value={date} className="border p-1"
                        onChange={(e) => { setDate(e.target.value) }} />
                </div>
                <button className="border-2 border-cyan-600 px-2 uppercase">Enter data</button>
            </form>
            <div>{(visual) && //conditional rendering (resume of the booking)
                <section className="flex flex-col ml-60 border-3 bg-cyan-100 p-5 w-fit">
                    <h2>Name of the table: {name}</h2>
                    <p>Number of people: {quantity}</p>
                    <p>Day of the booking: <span className="text-cyan-700">{String(date)}</span></p>
                </section>}
            </div>
        </div >
    )
}
