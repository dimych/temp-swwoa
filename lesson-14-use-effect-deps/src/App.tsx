import {useEffect, useState} from "react";

export function App() {
    console.log('App')
    const [counter, setCounter] = useState(1); // 2
    const [counter2, setCounter2] = useState(1); // 2

    // --- / ['constant value']
    useEffect(() => {
        document.title = 'Counter: ' + counter;
    }, [counter]) //

    return (
        <>
            <button onClick={() => setCounter(counter + 1)}>
                Increment {counter}
            </button>

            <button onClick={() => setCounter2(counter2 + 1)}>
                Increment' {counter2}
            </button>
        </>
    )
}
