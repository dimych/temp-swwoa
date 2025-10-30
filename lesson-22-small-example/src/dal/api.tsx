// api
export function getTracksViaAPI() {
    return fetch('https://musicfun.it-incubator.app/api/1.0/playlists/tracks', {
        headers: {
            'api-key': 'df73a86e-2d94-4dbf-8fa7-9c28f8d2e817'
        }
    }).then(res => res.json())
}