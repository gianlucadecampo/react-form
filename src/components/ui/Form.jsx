import { useState } from "react"
//var di stato che cambia al submit per visualizzare o no il form e far comparire il ringraziamento
export default function Form({ use, type, message, expectedCode, errorMessage }) {
    const [visual, setVisual] = useState(true) //vedi o nascondi il form
    const [code, setCode] = useState(!expectedCode) //corrispondenza codici (!stringa esistente = false ; !undefined = true)
    return (
        <>
            <div className="m-10">
                <form action="" className={`${visual ? 'visible' : 'hidden'}`} onSubmit={e => {
                    e.preventDefault()
                    setVisual(!visual)
                }}>
                    <div className="flex gap-2 items-center">
                        <label htmlFor="inptxt">{use}</label>
                        <input type={type} id="inptxt" placeholder=" type here..." className="border" onChange={(e) => {
                            if (expectedCode) setCode(e.target.value === expectedCode)
                        }
                        } />
                        <button className="border-2 p-1">Submit</button>
                    </div>
                </form>
                {/*conditional rendering al submit*/}
                {!visual && (code ? <p>{message}</p> : expectedCode && <p>{errorMessage}</p>)}
            </div>
        </>
    )
}