"use strict";
fetch('https://musicfun.it-incubator.app/api/1.0/playlists/tracks', {
    headers: {
        'api-key': 'ed24b845-3e79-4b65-81b2-94849698b3ba',
        'origin': 'http://localhost:3000'
    }
})
    .then(res => res.json())
    .then((json) => {
    json.data.forEach(track => {
        console.log(track.attributes.title);
    });
    fetch('https://musicfun.it-incubator.app/api/1.0/playlists/tracks/' + json.data[0].id, {
        headers: {
            'api-key': 'ed24b845-3e79-4b65-81b2-94849698b3ba',
            'origin': 'http://localhost:3000'
        }
    })
        .then(res => res.json())
        .then(json => {
        console.log('DETAILS');
        console.log(json.data.attributes.title);
        console.log(json.data.attributes.likesCount);
    });
});
