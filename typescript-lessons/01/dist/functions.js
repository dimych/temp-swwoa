"use strict";
function sum(a, b) {
    return a + b;
}
console.log(sum(12, Number('0')));
function Component(props) {
    props.onChange();
    return 'Value: ' + props.value;
}
console.log(Component({
    value: 'hello',
    onChange: () => {
        console.log('onChange');
    },
    onSelect: (trackId) => {
        console.log('onSelect');
    }
}));
