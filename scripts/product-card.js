import getCartItem from "./utils/generate-cart-item.js"
import { cartCount$ } from "./cartCount.js"

const rootElement = '[data-js-product-details]'

class ProductCard {
    selectors = {
        root: rootElement,
        productOptions: '[data-js-product-details__options]',
        colorButtons: '[data-js-details__button-colors]',
        sizeButtons: '[data-js-details__button-sizes]',
        productActions: '[data-js-product-details__actions]',
        buttonDecrement: '[data-js-details__quantity-decrement]',
        buttonIncrement: '[data-js-details__quantity-increment]',
        quantityValue: '[data-js-details__quantity-value]',
        buttonAddCart: '[data-js-details-add]',
    }

    stateClasses = {
        isActive: 'is-active',
    }

    storageKey = 'cart'

    constructor() {
        this.rootElement = document.querySelector(this.selectors.root)
        this.productOptionsElement = this.rootElement.querySelector(this.selectors.productOptions)
        this.colorButtonsContainer = this.rootElement.querySelector(this.selectors.colorButtons)
        this.colorButtonElements = this.colorButtonsContainer.children
        this.sizeButtonContainer = this.rootElement.querySelector(this.selectors.sizeButtons)
        this.sizeButtonsElements = this.sizeButtonContainer.children
        this.productActionsElement = this.rootElement.querySelector(this.selectors.productActions)
        this.buttonDecrementElement = this.rootElement.querySelector(this.selectors.buttonDecrement)
        this.buttonIncrementElement = this.rootElement.querySelector(this.selectors.buttonIncrement)
        this.quantityValueElement = this.rootElement.querySelector(this.selectors.quantityValue)
        this.buttonAddCartElement = this.rootElement.querySelector(this.selectors.buttonAddCart)
        this.bindEvents()
    }

    onChooseColor = (event) => {
        const buttonColor = event.target
        if (buttonColor.classList.contains(this.stateClasses.isActive)) {
            return
        }
        if (buttonColor.classList.contains('product-details__color')) {
            Array.from(this.colorButtonElements).forEach((element) => {
                element.classList.remove(this.stateClasses.isActive)
            })
            buttonColor.classList.add(this.stateClasses.isActive)
        }

    }

    onChooseSize = (event) => {
        const buttonSize = event.target
        if (buttonSize.classList.contains(this.stateClasses.isActive)) {
            return
        }
        if (buttonSize.classList.contains('product-details__size')) {
            Array.from(this.sizeButtonsElements).forEach((element) => {
                element.classList.remove(this.stateClasses.isActive)
            })
            buttonSize.classList.add(this.stateClasses.isActive)
        }
    }

    onCounter = (event) => {
        const buttonCounter = event.target
        if (buttonCounter.closest(this.selectors.buttonIncrement)) {
            this.quantityValueElement.textContent = +this.quantityValueElement.textContent + 1;
        }
        if (buttonCounter.closest(this.selectors.buttonDecrement)) {
            if (+this.quantityValueElement.textContent > 1) {
                this.quantityValueElement.textContent = +this.quantityValueElement.textContent - 1;
            }
        }
    }

    onAddCart = () => {
        let cartData = JSON.parse(localStorage.getItem(this.storageKey)) || [];
        cartData.push(getCartItem())
        localStorage.setItem(this.storageKey, JSON.stringify(cartData)) 
        cartCount$._notify(cartData.length)
    }

    bindEvents() {
        this.productOptionsElement.addEventListener('click', this.onChooseColor)
        this.productOptionsElement.addEventListener('click', this.onChooseSize)
        this.productActionsElement.addEventListener('click', this.onCounter)
        this.buttonAddCartElement.addEventListener('click', this.onAddCart)
    }
}

class ProductCardCollection {
    constructor() {
        this.init()
    }

    init() {
        document.querySelectorAll(rootElement).forEach((element) => {
            new ProductCard(element)
        })
    }
}
export default ProductCardCollection