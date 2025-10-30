export function Elephant(props) {
    return <div style={{fontSize: '100px'}}
    onClick={() => {
        props.onReset()
    }}>🐘</div>
}