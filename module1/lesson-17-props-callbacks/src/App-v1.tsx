function TracksList(props) {
    return (
        <div>
            <h3>Tracks</h3>
            <ul>
                {props.items.map(t => (
                    <TrackItem item={t} />
                ))}
            </ul>
        </div>
    );
}

function TrackItem(props) {
    return   <li key={props.track.id}>
        {props.track.title}
    </li>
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

    return (
        <div>
            <ul>
                <TrackItem item={{id: 1, title: 'Bruno Mars – Uptown Funk'}} />
                <TrackItem item={{id: 2, title: 'Eminem – Lose Yourself'}} />
                <TrackItem item={{id: 3, title: 'Rihanna – Diamonds'}} />
            </ul>
            <hr />
            <TrackDetail trackId={1} />
        </div>
    )
}

