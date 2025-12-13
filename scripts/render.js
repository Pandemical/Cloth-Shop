import AbstractComponent from "./abstract-component.js";

export function render(component, container) {
    if (!(component instanceof AbstractComponent)) {
        throw new Error('doesn\'t have component')
    } else if (container === null) {
        throw new Error('Container element doesn\'t exist');
    }
    container.insertAdjacentHTML('afterbegin', component.element)
}

