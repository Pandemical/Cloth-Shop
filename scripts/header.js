import { cartCount$ } from "./cartCount.js"

class Header {

    selectors = {
        root: '[data-js-header]',
        burgerbutton: '[data-js-burger-button]',
        overlay: '[data-js-overlay]',
        purchasesItemCount: '[data-js-header-purchases-badge]',
    }

    stateClasses = {
        isActive: 'is-active',
    }

    storageKey = 'cart'

    constructor() {
        this.rootElement = document.querySelector(this.selectors.root)
        if (!this.rootElement) {
            return
        }
        this.buttonBurgerElement = this.rootElement.querySelector(this.selectors.burgerbutton)
        this.overlayElement = this.rootElement.querySelector(this.selectors.overlay)
        this.purchasesItemCountElement = document.querySelector(this.selectors.purchasesItemCount)
        this.updatePurchasesItemCount()
        this.bindEvents()

        cartCount$.addObserver((value) => {
            this.renderPurchasesCount(value)
        })
    }



    updatePurchasesItemCount() {
        const cartItems = JSON.parse(localStorage.getItem(this.storageKey)) ?? [];
        this.renderPurchasesCount(cartItems.length);
    }

    renderPurchasesCount(count) {
        this.purchasesItemCountElement.textContent = count
    }

    onButtonBurgerClick = () => {
        this.overlayElement.classList.toggle(this.stateClasses.isActive)
    }

    bindEvents() {
        this.buttonBurgerElement.addEventListener('click', this.onButtonBurgerClick)
    }
}

export default Header