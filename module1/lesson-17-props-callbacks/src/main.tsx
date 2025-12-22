import {createRoot} from 'react-dom/client'
import './index.css'
import {Game} from "./Game.tsx";

const rootEl = document.getElementById('root')
const reactRoot = createRoot(rootEl!);
reactRoot.render(<Game />)


