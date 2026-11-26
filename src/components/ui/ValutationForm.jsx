import { useState } from 'react'

export default function ValutationForm() {
    const autoMessages = [
        'Not selected',
        'Bad choice',
        'meh',
        'Not bad but not good',
        'Well, glad of my choice',
        'Very good! Amazing'
    ]
    const [number, setNumber] = useState(0)
    const [review, setReview] = useState('none')

    //map per creare i radio con diversi numeri per votazioni
    return (
        <>
            <section className='flex'>
                <form action="" className='m-10'>
                    {[1, 2, 3, 4, 5].map((n) => {
                        return (
                            <div className='flex gap-2' key={n}>
                                <input type="radio"
                                    id={String(n)}
                                    name='valutation'
                                    value={n}
                                    checked={number === n}
                                    onChange={(e) => { setNumber(Number(e.target.value)) }}
                                />
                                <label htmlFor={n}>{`${n} ${n != 1 ? 'stars' : 'star'}`}</label>
                            </div>
                        )
                    })}
                    <input type="text" className='border p-1 mt-2' placeholder=' write here...'
                        onChange={(e) => { setReview(e.target.value) }} />
                </form>
                <p className='self-center pl-20'>{autoMessages[number]}, user mini-review: {review}</p>
            </section>

        </>
    )
}
