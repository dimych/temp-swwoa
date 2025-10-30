export function TrackDetail(props) {
    console.log("🏙️ TrackDetail")
    if (!props.track) {
        return <div>No track</div>
    }

    const jsx =  <div>
        <h3>{props.track.title}</h3>
        <h4>id: {props.track.id}</h4>
    </div>

    return (
        jsx
    )
}