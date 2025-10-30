type AuthorType = {
    name: string
    age: number
}

export type TrackType = {
    title: string
    author: AuthorType
}

const author: AuthorType = {
    name: 'Dmitry',
    age: 18,
}

const track: TrackType = {
    title: 'Track title',
    author: {
        name: 'it-kamasutra',
        age: 37
    }
}

console.log(track.author.name)