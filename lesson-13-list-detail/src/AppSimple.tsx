import {useState} from "react";

export function AppSimple() {
    const [tracks] = useState([{id: 1}, {id: 2}, {id: 3}, {id: 4}, {id: 5}]);
    const [selectedTrackId] = useState(1)
    const [selectedTrack] = useState(null)


    return (
        <div>
            <div>
                <h3>Details</h3>
                { selectedTrackId && !selectedTrack && <span>loading...</span>}
                { selectedTrackId && selectedTrack && selectedTrackId !== selectedTrack.id && <span>loading...</span> }
                { selectedTrack && <div>{selectedTrack.id}</div> }

            </div>
            <div>
                <h3>List</h3>
                {
                    tracks.length > 0 && tracks.map((track) => (<div key={track.id} style={{color: track.id === selectedTrackId ? 'green' : 'white'}}>{track.id}</div>))
                }
            </div>
        </div>
    )
}
