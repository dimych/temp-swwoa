type AttachmentDto = {
    "id": string
    "addedAt": string
    "updatedAt": string
    "version": number
    "url": string
    "contentType": 'image/jpeg'
    "originalName": string
    "fileSize": number
}
type ImageDto = {
    "type": 'original' | 'thumbnail' | 'medium'
    "width": number
    "height": number
    "fileSize": number
    "url": string
}
type GetImagesOutput = {
    "main": Array<ImageDto>
}

type UserOutputDto = {
    "id": string
    "name": string
}

type CurrentUserReaction = 0 | 1 | -1

type ArtistRelationship = {
    "id": string,
    "type": string
}

type ArtistsRelationship = {
    "data": Array<ArtistRelationship>
}

type TrackRelationships = {
    "artists": ArtistsRelationship
}

type JsonApiMetaWithPagingAndCursor = {
    "page": number,
    "pageSize": number,
    "totalCount": number,
    "pagesCount": number,
    "nextCursor": string
}

type OmitTypeClass = {
    "name": string
}

type IncludedArtistOutput = {
    "id": "string",
    "type": "string",
    "attributes": OmitTypeClass
}

type GetTagOutput = {
    "id": string
    "name": string
}

type   GetArtistOutput = {
    "id": "string",
    "name": "string"
}

type GetTrackListOutput = {
    "data": [
        {
            "id": string,
            "type": "tracks",
            "attributes": {
                "title": string,
                "addedAt": string,
                "likesCount": number,
                "attachments": Array<AttachmentDto>
                "images": GetImagesOutput,
                "user": UserOutputDto
                "currentUserReaction": CurrentUserReaction
                "isPublished": boolean,
                "publishedAt": string
            },
            "relationships": TrackRelationships
        }
    ],
    "meta": JsonApiMetaWithPagingAndCursor,
    "included": Array<IncludedArtistOutput>
}


type GetTrackDetailsOutput = {
    "data": {
        "id": string,
        "type": "tracks",
        "attributes": {
            "title": string
            "lyrics": string
            "releaseDate": string
            "addedAt": string
            "updatedAt": string
            "duration": number
            "likesCount": number
            "attachments": Array<AttachmentDto>
            "images": GetImagesOutput
            "tags": Array<GetTagOutput>
            "artists": Array<GetArtistOutput>
            "user": UserOutputDto
            "isPublished": boolean
            "publishedAt": string
            "currentUserReaction": CurrentUserReaction
        }
    }
}

fetch('https://musicfun.it-incubator.app/api/1.0/playlists/tracks',
    {
        headers: {
            'api-key': 'ed24b845-3e79-4b65-81b2-94849698b3ba',
            'origin': 'http://localhost:3000'
        }
    })
    .then(res => res.json())
    .then((json: GetTrackListOutput) => {
        json.data.forEach(track => {
            console.log(track.attributes.title);
        })


        fetch('https://musicfun.it-incubator.app/api/1.0/playlists/tracks/' + json.data[0].id,
            {
                headers: {
                    'api-key': 'ed24b845-3e79-4b65-81b2-94849698b3ba',
                    'origin': 'http://localhost:3000'
                }
            })
            .then(res => res.json() as Promise<GetTrackDetailsOutput>)
            .then(json => {
                console.log('DETAILS')
                console.log(json.data.attributes.title)
                console.log(json.data.attributes.likesCount)
            })



    })