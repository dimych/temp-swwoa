function sum(a: number, b: number) {
    return a + b
}

console.log(sum(12, Number('0')))

type PropsType = {
    value: string
    onChange: () => void
    onSelect: (trackId: string) => void
}

function Component(props: PropsType) {
    props.onChange()

    return 'Value: ' + props.value
}

console.log(Component({
    value: 'hello',
    onChange: () => {
        console.log('onChange')
    },
    onSelect: (trackId: string) => {
        console.log('onSelect')
    }
}))