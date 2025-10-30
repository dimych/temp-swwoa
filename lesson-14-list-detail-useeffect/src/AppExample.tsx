import {useState} from "react";

export function AppExample() {
    const [tracks] = useState([{id: 1}, {id: 2}, {id: 3}])
    const [selectedTrackId] = useState(1)
    const [selectedTrack] = useState({id:1})

    return (
        <div>
            <div>
                <div>
                    <h3>Detail</h3>
                    { !selectedTrackId && <span>no track selected</span>}
                    { selectedTrackId && !selectedTrack && <span>loading...</span>}
                    { selectedTrackId && selectedTrack && selectedTrack.id !== selectedTrackId && <span>loading...</span>}
                    { selectedTrack && selectedTrack.id === selectedTrackId && <b>{selectedTrack.id}</b> }
                    {/*{ selectedTrack && !selectedTrackId && <b>{selectedTrack.id}</b> }*/}
                </div>
                <div>
                    <h3>List</h3>
                    {tracks && tracks.length === 0 && <div>no tracks</div> }
                    {!tracks && <div>loading...</div> }
                    {tracks && tracks.map(t => <div style={{color: t.id === selectedTrackId ? 'green' : 'white'}}>{t.id}</div>) }
                </div>

            </div>
        </div>
    )
}
