import { useState } from "react"

export default function PreventiveForm() {

    const [hours, setHours] = useState(0)
    const tax = 6.25

    return (
        <div>
            <form action="" className="flex m-10">
                <div className="flex flex-col gap-3">
                    <label htmlFor="time">Preventive: {tax}$/h</label>
                    <input type="text" id="time" value={hours} placeholder=" type..." className="border p-1"
                        onChange={(e) => {
                            setHours(e.target.value)
                        }} />
                    <p>The preventive is {(hours < 10) ? (hours * tax) : (hours * tax + 10)}</p>
                    {(hours > 10) && <p className="underline text-indigo-700">The extra tax is $10</p>}
                </div>
            </form>
        </div>
    )
}
