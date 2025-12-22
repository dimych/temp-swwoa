import {createRoot} from 'react-dom/client'
import './index.css'
import {Counter, CounterForChildren} from "./ui/Counter.tsx";

const rootEl = document.getElementById('root')
const reactRoot = createRoot(rootEl!);
reactRoot.render(<CounterForChildren/>)


