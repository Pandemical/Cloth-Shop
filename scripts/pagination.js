
import { render } from "./render.js";
import ProductCardComponent from './components/product-card-components.js'
import ApiService from "./api-service.js";

class Pagination {

    selectors = {
        root: `[data-js-pagination]`,
        paginationPages: `[data-js-pagination-pages]`,
        buttonPrev: `[data-js-pagination-prev]`,
        buttonNext: `[data-js-pagination-next]`,
    }

    stateClasses = {
        isActive: 'is-active',
    }

    constructor() {
        this.rootElement = document.querySelector(this.selectors.root)
        if (!this.rootElement) {
            return
        }
        this.paginationPagesElement = this.rootElement.querySelector(this.selectors.paginationPages)
        this.buttonPaginationElements = Array.from(this.paginationPagesElement?.children)
        this.buttonPrevElement = this.rootElement.querySelector(this.selectors.buttonPrev)
        this.buttonNextElement = this.rootElement.querySelector(this.selectors.buttonNext)
        this.bindEvents()
        this.renderProductCard(this.getCurrentPage())
    }

    async renderProductCard(currentPage) {
        const endpoint = `products?_page=${currentPage}&_per_page=10`
        let apiservice = new ApiService()
        const productCardContainer = document.querySelector('.products__grid')
        if (!productCardContainer) {
            return
        }
        productCardContainer.innerHTML = ''
        let products = await apiservice.loadData({ endpoint })
        products.data.forEach((product) => {
            const productCardComponent = new ProductCardComponent(product)
            render(productCardComponent, productCardContainer)
        })
    }

    onChangePage = (event) => {
        const pagination = event.target
        if (pagination.classList.contains(this.stateClasses.isActive)) {
            return
        }
        if (pagination.classList.contains('pagination__page')) {
            this.clearActive()
            this.addActive(pagination)
            this.renderProductCard(this.getCurrentPage())
        }
    }

    onNextPage = () => {
        const currentPage = this.getCurrentPage()
        const totalPage = this.buttonPaginationElements.length
        if (currentPage + 1 <= totalPage) {
            this.clearActive()
            this.addActive(this.buttonPaginationElements[currentPage])
            this.renderProductCard(this.getCurrentPage())
        }

    }

    onPreviousPage = () => {
        const currentPage = this.getCurrentPage()
        if (currentPage - 1 >= 1) {
            this.clearActive()
            this.addActive(this.buttonPaginationElements[currentPage - 2])
            this.renderProductCard(this.getCurrentPage())
        }
    }


    getCurrentPage() {
        this.buttonPaginationElements.forEach((element) => {
            if (element.classList.contains(this.stateClasses.isActive)) {
                this.currentPage = Number(element.textContent)
            }
        }
        )
        return this.currentPage
    }



    clearActive() {
        this.buttonPaginationElements.forEach((element) => {
            if (element.classList.contains(this.stateClasses.isActive)) {
                element.classList.remove(this.stateClasses.isActive)
            }
        })
    }

    addActive(element) {
        element.classList.add(this.stateClasses.isActive)
    }


    bindEvents() {
        this.paginationPagesElement.addEventListener('click', this.onChangePage)
        this.buttonNextElement.addEventListener('click', this.onNextPage)
        this.buttonPrevElement.addEventListener('click', this.onPreviousPage)
    }
}

export default Pagination