import {useState} from "react";
import {Counter} from "./Counter.tsx";
import {Elephant} from "./Elephant.tsx";

export function Game() {
    const [activePage, setActivePage] = useState('counter')

    const handleFinish = () => { setActivePage('elephant') }

    return (
        <div>
            {activePage === 'counter'
                && <Counter onFinish={ handleFinish } />}
            {activePage === 'elephant'
                && <Elephant />}
        </div>
    )
}

