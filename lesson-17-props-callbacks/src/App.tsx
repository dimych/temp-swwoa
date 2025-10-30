import {useState} from "react";
import {TracksList} from "./TracksList.tsx";
import {TrackDetail} from "./TrackDetail.tsx";

export function App() {
    console.log("🎨 App")
    const [tracks] = useState([
        {id: 1, title: 'Bruno Mars – Uptown Funk'},
        {id: 2, title: 'Eminem – Lose Yourself'},
        {id: 3, title: 'Rihanna – Diamonds'},
    ])
    const [selectedTrackId, setSelectedTrackId] = useState(1)

    const selectedTrack = tracks.find(t => t.id === selectedTrackId)

    const jsx = <div style={{display: 'flex', flexDirection: 'column', gap: '10px'}}>
        <button onClick={() => {
            setSelectedTrackId(selectedTrackId + 1)
        }}>Next
        </button>
        <hr/>
        <TracksList items={tracks}/>
        <hr/>
        <TrackDetail track={selectedTrack}/>
    </div>
    return (
        jsx
    )
}

