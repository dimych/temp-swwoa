import {TrackItem} from "./TrackItem.tsx";

export function TracksList(props) {
    console.log("📋 TracksList")

    const jsx = <ul>{props.items.map(t => (
        <TrackItem key={t.id} item={t}/>
    ))}</ul>

    return jsx
}