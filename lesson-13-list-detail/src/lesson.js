const str = ''
const isSubscribes = true

if (str && isSubscribes) {
    //console.log('boom')
}

const str2 = 'hello world'
const isSubscribed2 = true

const result = str2 && isSubscribed2;
//console.log(result)
const result2 = isSubscribed2 && str2;
//console.log(result2)

if (str2 && isSubscribed2) {
    //console.log('boom!!!')
}

if (isSubscribed2 && str2) {
    //console.log('boom!!!!!!!')
}









// console.log("Hello" || true)            // Hello
// console.log(false || true)              // true
// console.log("" || true)                 // true
// console.log("JS" || "React")            // JS
// console.log("Hi" || 0)                  // Hi
// console.log(0 || "Hi")                  // Hi
// console.log(null || "World")            // World
// console.log(undefined || 123)           // 123
// console.log("A" || "B" || "C")          // A
// console.log("" || "B" || "C")           // B
// console.log(null || undefined || "C")   // C
// console.log(0 || false || "X")          // X
// console.log("" || 0 || false)           // false
// console.log(true || "Yes")              // true
// console.log(false || "No")              // No




const isLoading = true;
const tracks = [];

const isTracksLoading = isLoading || !tracks

console.log(!isLoading && tracks && "tracks")
console.log( isTracksLoading && "loading...")







