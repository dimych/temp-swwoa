import { useState } from "react";

export function AppExample() {
    const [tracks] = useState([{ id: 1 }, { id: 2 }, { id: 3 }]);
    const [selectedTrackId] = useState(1);
    const [selectedTrack] = useState({ id: 1 });

    const hasSelection = !!selectedTrackId;
    const hasSelectedTrack = !!selectedTrack;
    const idsMatch = hasSelection && hasSelectedTrack && selectedTrack.id === selectedTrackId;
    const isLoading = hasSelection && (!hasSelectedTrack || !idsMatch);

    return (
        <div>
            <div>
                <h3>Detail</h3>
                {!hasSelection ? (
                    <span>no track selected</span>
                ) : isLoading ? (
                    <span>loading...</span>
                ) : (
                    <b>{selectedTrack.id}</b>
                )}
            </div>

            <div>
                <h3>List</h3>
                {!tracks ? (
                    <div>loading...</div>
                ) : tracks.length === 0 ? (
                    <div>no tracks</div>
                ) : (
                    tracks.map((t) => (
                        <div key={t.id} style={{ color: t.id === selectedTrackId ? "green" : "white" }}>
                            {t.id}
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
