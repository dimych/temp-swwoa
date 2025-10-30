import {useTracks} from "../bll/useTracks.tsx";

//component
export function TracksList() {
    const {tracks, refresh} = useTracks()

    if (tracks === null) return <div>loading...</div>

    const handleRefreshClick = () => {
        refresh()
    }

    return <div>
        <button onClick={ handleRefreshClick }>refresh</button>
        <ul>{tracks.map((t) => <li key={t.id}>{t.attributes.title}</li>)}</ul>
    </div>

}