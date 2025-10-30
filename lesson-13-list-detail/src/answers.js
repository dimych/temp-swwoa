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