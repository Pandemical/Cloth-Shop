export default function getCartItem() {
    const cartItem = {
        id: crypto?.randomUUID() ?? Date.now().toString(),
        title: 'Gradient Graphic T-shirt',
        size: 'Large',
        color: 'white',
        amount: 112
    }
    return cartItem
}