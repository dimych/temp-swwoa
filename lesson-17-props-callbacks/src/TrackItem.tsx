import {useState} from "react";

export function TrackItem(props) {
    console.log('🎵 TrackItem: ' + props.item.id);
    const [counter, setCounter] = useState(0)

    const jsx = <li>
        {props.item.id} - <b> {props.item.title}
        - <span onClick={() => { setCounter(counter + 1) }}>likes</span>: {counter} </b>
    </li>

    return jsx
}