import {useEffect, useState} from "react";

export function App() {
    console.log('App')
    const [counter, setCounter] = useState(1); // 3

    // slot1:  / -
    useEffect(() => console.log('1 no deps'))

    // slot2:  / []
    useEffect(() => console.log('2 empty deps'), [])

    // slot3:  / ['it-incubator']
    useEffect(() => console.log('3 const deps'), ['it-incubator'])

    // slot4:        / [3]
    useEffect(() => {
        console.log('4 with deps');
    }, [counter])

    return (
        <button onClick={() => setCounter(counter + 1)}>
            Increment {counter}
        </button>
    )
}
