import {useEffect, useState} from "react";
import {TrackItem, type TrackListItemOutput} from "./TrackItem.tsx";

type Props = {
    selectedTrackId: string | null
    onTrackSelect: (id: string | null) => void
}

export function TracksList({ selectedTrackId, onTrackSelect }: Props) {
    const [tracks, setTracks] = useState<Array<TrackListItemOutput> | null>(null)

    useEffect(() => {
        console.log("effect")
        fetch('https://musicfun.it-incubator.app/api/1.0/playlists/tracks', {
            headers: {
                'api-key': 'd8cf8ba9-61be-4cab-8b13-57283641fd2c'
            }
        }).then(res => res.json())
            .then(json => setTracks(json.data))
    }, [])

    if (tracks === null) {
        return <div>
            <span>loading...</span>
        </div>
    }

    if (tracks.length === 0) {
        return <div>
            <span>No tracks</span>
        </div>
    }

    const handleResetClick = () => {
        onTrackSelect?.(null)
    }

    const handleClick = (trackId: string) => {
        onTrackSelect?.(trackId)
    }

    return <div>
        <button onClick={handleResetClick}>reset</button>
        <hr/>
        <ul>
            {
                tracks.map((track) => {
                    return (
                        <TrackItem key={track.id}
                                   track={track}
                                   isSelected={track.id === selectedTrackId}
                                   onSelect={handleClick}
                        />
                    )
                })
            }
        </ul>
    </div>
}

