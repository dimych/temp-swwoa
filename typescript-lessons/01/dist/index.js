let a = 10;
let firstName = 'Dmitry';
let isDeveloper = true;
let selectedTrackId = null;
export function run() {
    if (selectedTrackId !== null) { // type guard
        console.log(selectedTrackId.toUpperCase());
    }
}
// firstName = 10; // ❌
a = 10000;
console.log(a);
