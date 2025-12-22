import {useState} from "react";

function TracksList(props) {
    return (
        <div>
            <h3>Tracks</h3>
            <ul>
                {props.items.map(track => (
                    <li key={track.id}>
                        {track.title}
                    </li>
                ))}
            </ul>
        </div>
    );
}

function TrackDetail(props) {
    if (!props.track) {
        return <div>---</div>
    }

    return (
        <div>
            <h3>Track Detail</h3>
            <p><strong>Title:</strong> {props.track.title}</p>
            <p><strong>ID:</strong> {props.track.id}</p>
        </div>
    );
}

export function App() {
    // information expert (from GRASP)
    const [tracks] = useState([
        {id: 1, title: 'Bruno Mars – Uptown Funk'},
        {id: 2, title: 'Eminem – Lose Yourself'},
        {id: 3, title: 'Rihanna – Diamonds'},
    ])
    const [selectedTrackId, setSelectedTrackId] = useState(1)

    const selectedTrack = tracks.find((t) => t.id === selectedTrackId)

    return (
        <div>
            <button onClick={() => setSelectedTrackId(selectedTrackId + 1)}>next</button>
            <hr />
            <TracksList items={tracks} />
            <hr />
            <TrackDetail track={selectedTrack} />
        </div>
    )
}

