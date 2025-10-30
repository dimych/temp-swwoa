let a: number = 10
let firstName: string = 'Dmitry'
let isDeveloper: boolean = true
let selectedTrackId: string | null  = null

export function run() {
    if ( selectedTrackId !== null ) { // type guard
        console.log(selectedTrackId.toUpperCase())
    }
}

// firstName = 10; // ❌
a = 10000

console.log(a)
