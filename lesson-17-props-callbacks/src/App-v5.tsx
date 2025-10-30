import {useEffect, useState} from "react";

function TrackItem(props) {
    return   <li key={props.track.id}>
        {props.track.title}
    </li>
}

function TracksList(props) {
    return (
        <div>
            <h3>Tracks</h3>
            <ul>
                {props.tracks.map(t => (
                    <TrackItem key={t.id} track={t} />
                ))}
            </ul>
        </div>
    );
}

function TrackDetail(props) {
    useEffect(() => {
        if (!props.trackId) {
            return;
        }
        console.log('fetch track detail: ' + props.trackId);
        setTimeout(() => {
            setTrack( {id: props.trackId, title: 'fake: ' + props.trackId})
        }, 2000)

    }, [props.trackId]);

    const [track, setTrack] = useState(null);

    if (!track) {
        return <div>---</div>
    }

    return (
        <div>
            <h3>Track Detail</h3>
            <p><strong>Title:</strong> {track.title}</p>
            <p><strong>ID:</strong> {track.id}</p>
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

    return (
        <div>
            <button onClick={() => setSelectedTrackId(selectedTrackId + 1)}>next</button>
            <hr />
            <TracksList tracks={tracks} />
            <hr />
            <TrackDetail trackId={selectedTrackId} />
        </div>
    )
}

