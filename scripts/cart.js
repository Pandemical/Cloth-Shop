import { render } from "./render.js"
import CartComponents from "./components/cart-components.js"
import { cartCount$ } from "./cartCount.js"

const rootElement = '[data-js-cart]'

class Cart {

    selectors = {
        root: rootElement,
        cartItem: '[data-js-cart-items]',
        item: '[data-js-cart-item]',
        deleteButton: '[data-js-delete-button]',
        purchasesItemCount: '[data-js-header-purchases-badge]',
    }

    storageKey = 'cart'

    constructor() {
        this.rootElement = document.querySelector(this.selectors.root)
        this.cartItemElements = this.rootElement.querySelector(this.selectors.cartItem)
        this.deleteButtonElements = this.rootElement.querySelectorAll(this.selectors.deleteButton)
        this.purchasesItemCountElement = document.querySelector(this.selectors.purchasesItemCount)
        
        this.initSaveItem()
        this.bindEvents()
    }

    initSaveItem() {
        const cartItmes = JSON.parse(localStorage.getItem(this.storageKey))
        const cartContainer = this.cartItemElements
        Array.from(cartItmes).forEach((item) => {
            const cartComponents = new CartComponents(item)
            render(cartComponents, cartContainer)
        })
        this.checkCart(cartItmes)
    }

    onDelete = (event) => {
        const deleteButton = event.target.closest(this.selectors.deleteButton)
        if (!deleteButton) {
            return
        }
        const cartItem = deleteButton.closest(this.selectors.item)

        cartItem.remove()
        this.updateLocalStorage(cartItem)
    }

    updateLocalStorage(cartItem) {
        const id = cartItem.dataset.jsId
        const cartItems = JSON.parse(localStorage.getItem(this.storageKey))
        const filtered = cartItems.filter((item) => item.id !== id)
        localStorage.setItem(this.storageKey, JSON.stringify(filtered))
        this.checkCart(filtered)
        cartCount$._notify(filtered.length)
    }

    checkCart(filtered) {
        if(filtered.length === 0) {
            this.renderEmptyCart()
        }
    }

    renderEmptyCart() {
        this.cartItemElements.textContent = 'Your cart is empty...'
    }

    bindEvents() {
        this.cartItemElements.addEventListener('click', this.onDelete)
    }
}

class CartCollection {
    constructor() {
        this.init()
    }

    init() {
        document.querySelectorAll(rootElement).forEach((element) => {
            new Cart(element)
        })
    }
}

export default CartCollection