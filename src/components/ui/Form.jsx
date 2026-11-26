import { useState } from "react"
//var di stato che cambia al submit per visualizzare o no il form e far comparire il ringraziamento
export default function Form({ use }) {
    const [visual, setVisual] = useState(true)
    return (
        <>
            <div className="mx-10">
                <form action="" className={`${visual ? 'visible' : 'hidden'}`} onSubmit={e => {
                    e.preventDefault()
                    setVisual(!visual)
                }}>
                    <div className="flex gap-2 items-center">
                        <label htmlFor="inptxt">{use}</label>
                        <input type="email" id="inptxt" placeholder=" type here..." className="border" />
                        <button className="border-2 p-1">Submit</button>
                    </div>
                </form>
                {/*conditional rendering al submit*/}
                {!visual && <p>Thanks for compiling our Newsletter!</p>}
            </div>
        </>
    )
}