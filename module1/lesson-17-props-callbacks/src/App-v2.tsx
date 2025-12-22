import {useState} from "react";

// new props only when parent render

function TracksList(props) {
    // react don't call this components if props not changed
    // stateless/dumb/presentational component
    return (
        <div>
            <h3>Tracks</h3>
            <ul>
                {props.items.map(t => (
                    <li key={t.id}>
                        {t.title}
                    </li>
                ))}
            </ul>
        </div>
    );
}

function TrackDetail(props) {
    // stateless/dummy
    if (!props.trackId) {
        return <div>---</div>
    }

    return (
        <div>
            <h3>Track Detail</h3>
            <p><strong>ID:</strong> {props.trackId}</p>
        </div>
    );
}

export function App() {
    // information expert (from GRASP)
    const [tracks, setTracks] = useState([
        {id: 1, title: 'Bruno Mars – Uptown Funk'},
        {id: 2, title: 'Eminem – Lose Yourself'},
        {id: 3, title: 'Rihanna – Diamonds'},
    ])
    const [selectedTrackId, setSelectedTrackId] = useState(1)

    return (
        <div>
            <button onClick={() => {
                setTracks(tracks.filter((t, i) => i > 0));
            }}>delete</button>
            <button onClick={() => {
                setSelectedTrackId(selectedTrackId + 1);
            }}>next</button>
            <hr />
            <TracksList items={tracks} />
            <hr />
            <TrackDetail trackId={selectedTrackId} />
        </div>
    )
}

