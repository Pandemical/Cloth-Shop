const rootElement = '[data-js-product-tabs]'

class ProductDetails {

    selectors = {
        root: rootElement,
        button: '[data-js-product-tabs-button]',
        content: '[data-js-product-tabs-content]',
    }

    stateClasses = {
        isActive: 'is-active',
    }

    stateAttributes = {
        ariaSelected: 'aria-selected',
        tabIndex: 'tabindex',
    }

    constructor(rootElement) {
        this.rootElement = rootElement
        this.buttonElements = this.rootElement.querySelectorAll(this.selectors.button)
        this.contentElements = this.rootElement.querySelectorAll(this.selectors.content)

        this.state = {
            activeTabIndex: [...this.buttonElements].findIndex((buttonElement) => {
                buttonElement.classList.contains(this.stateClasses.isActive)
            })
        }

        this.bindEvents()
    }

    updateUI() {
        const { activeTabIndex } = this.state

        this.buttonElements.forEach((buttonElement, index) => {
            const isActive = index === activeTabIndex
            buttonElement.classList.toggle(this.stateClasses.isActive, isActive)
            buttonElement.setAttribute(this.stateAttributes.ariaSelected, isActive.toString())
            buttonElement.setAttribute(this.stateAttributes.tabIndex, isActive ? '0' : '-1')
        })

        this.contentElements.forEach((contentElement, index) => {
            const isActive = index === activeTabIndex
            contentElement.classList.toggle(this.stateClasses.isActive, isActive)
        })
    }

    onButtonClick(buttonindex) {
        this.state.activeTabIndex = buttonindex
        this.updateUI()
    }

    bindEvents() {
        this.buttonElements.forEach((ButtonElement, index) => {
            ButtonElement.addEventListener('click', () => this.onButtonClick(index))
        })
    }
}

class ProductDetailsCollection {
    constructor() {
        this.init()
    }

    init() {
        document.querySelectorAll(rootElement).forEach(element => {
            new ProductDetails(element)
        })
    }
}

export default ProductDetailsCollection