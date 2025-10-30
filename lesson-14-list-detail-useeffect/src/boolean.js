if (true) {
    console.log('boom')
}

if (false) {
    console.log('boom')
}


if ("str") { // truthy
    console.log('boom!!!')
}

if ("") { // falsy
    console.log('boom!!!')
}

// console.log(Boolean("str"))
// console.log(Boolean(""))
// console.log(Boolean(" "))
// console.log(Boolean(null))
// console.log(Boolean(undefined))
// console.log(Boolean(12))
// console.log(Boolean(-12))
// console.log(Boolean(0))

// console.log(!!"str")
// console.log(!!"")
// console.log(!!" ")
// console.log(!!null)
// console.log(!!undefined)
// console.log(!!12)
// console.log(!!-12)
// console.log(!!0)

// const str = 'set like'
// const isSubscribes = true
//
// if (str && isSubscribes) {
//     console.log('boom!!!')
// }

// const str = 'set like'
// const isSubscribes = true

// const result = str && isSubscribes
// console.log(result)

// const result = false && true
// console.log(result)

//const selectedTrackId = 12 // null
//console.log(selectedTrackId && `<span>${selectedTrackId}</span>`)

const track = {id: 12} // null
console.log(track && `<span>${track.id}</span>`)






console.log("Hello" && true)            // true
console.log(false && true)              // false
console.log("" && true)                 // ""
console.log("JS" && "React")            // "React"
console.log("Hi" && 0)                  // 0
console.log(0 && "Hi")                  // 0
console.log(null && "World")            // null
console.log(undefined && 123)           // undefined
console.log("A" && "B" && "C")          // "C"
console.log("A" && "B" && "")           // ""
console.log("A" && "B" && null)         // null
console.log(1 && 2 && 3 && 4)           // 4
console.log(1 && 2 && 0 && 4)           // 0
console.log(true && "Yes")              // "Yes"
console.log(false && "No")              // false


// console.log("Hello" || true)            // ???
// console.log(false || true)              // ???
// console.log("" || true)                 // ???
// console.log("JS" || "React")            // ???
// console.log("Hi" || 0)                  // ???
// console.log(0 || "Hi")                  // ???
// console.log(null || "World")            // ???
// console.log(undefined || 123)           // ???
// console.log("A" || "B" || "C")          // ???
// console.log("" || "B" || "C")           // ???
// console.log(null || undefined || "C")   // ???
// console.log(0 || false || "X")          // ???
// console.log("" || 0 || false)           // ???
// console.log(true || "Yes")              // ???
// console.log(false || "No")              // ???


