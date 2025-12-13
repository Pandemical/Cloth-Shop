class AbstractComponent {
    #element = null
    constructor() {
        if (new.target === AbstractComponent) {
            throw new Error('Abstract class cannot be instantiated');
        }
    }

    get element() {
        if (!this.#element) {
            this.#element = this.template
        }
        return this.#element
    }
    get template() {
        throw new Error('Container element doesn\'t exist')
    }
}

export default AbstractComponent