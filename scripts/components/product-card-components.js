import AbstractComponent from "../abstract-component.js";

function createProductCardComponent(product) {
    return `                    
    <article class="product-card" id="${product.id}">
        <a href="./product.html"><img class="product-image" src="./images/t-shirt.png" alt=""></a>
        <a href="./product.html" class="product-title">${product.title}</a>
        <div class="product-card__rating">
        ${generateRaiting(product.rating)}
            <span class="product-card-rating">${product.rating}/5</span>
        </div>
        <div class="product-amount">$${product.price}</div>
    </article>`
}

function generateRaiting(rating) {
    let countStar = []
    for(let i = 0; i < rating-1; i++) {
        countStar.push('<span class="product-card__star product-rating"></span>')
    }
    return countStar.join('')
}

export default class ProductCardComponent extends AbstractComponent {
    constructor(productData) {
        super()
        this.product = productData
    }
    get template() {
        return createProductCardComponent(this.product)
    }
}