import {useEffect, useState} from "react";

function App() {

  return (
    <>
      <Counter />
      <Age />
    </>
  )
}

function useCounter(initValue: number, ms: number) {
  const [value, setValue] = useState(initValue)
  useEffect(() => {
    setInterval(() => {
      setValue(initValue)
    }, ms)
  }, []);
  return { value, inc: () => setValue(value + 1) };
}

function Counter() {
  const { value, inc } = useCounter(10, 4000)
  return <div onClick={() => inc()}>{value}</div>
}

function Age() {
  const { value, inc } = useCounter(2, 10000)
  return <div>age: {value} <button onClick={() => inc()}>+</button></div>
}

export default App
