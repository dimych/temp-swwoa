import {useEffect, useState} from "react";

export function App() {
    const [selectedTrackId, setSelectedTrackId] = useState(null)
    const [tracks, setTracks] = useState(null)

    useEffect(() => {
        console.log("effect")
        fetch('https://musicfun.it-incubator.app/api/1.0/playlists/tracks', {
            headers: {
                'api-key': '0e0d1907-125b-437f-bba3-488ac8d73c4b'
            }
        }).then(res => res.json())
            .then(json => setTracks(json.data))

    }, [])

    if (tracks === null) {
        return  <div>
            <h1>Musicfun</h1>
            <span>loading...</span>
        </div>
    }

    if (tracks.length === 0) {
        return  <div>
            <h1>Musicfun</h1>
            <span>No tracks</span>
        </div>
    }

    return (
        <div>
            <h1>Musicfun</h1>
            <button onClick={ () => {
                setSelectedTrackId(null)
            } }>reset selection</button>
            <ul>
                {
                    tracks.map((track)=>{
                        return (
                            <li key={track.id} style={ {
                                border: track.id === selectedTrackId ? '1px solid orange' : 'none'
                            } }>
                                <div onClick={ () => {
                                    setSelectedTrackId(track.id)
                                } }>
                                    {track.attributes.title}
                                </div>
                                <audio src={track.attributes.attachments[0].url} controls></audio>
                            </li>
                        )
                    })
                }
            </ul>
        </div>
    )
}
