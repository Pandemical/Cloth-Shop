import AuthService from "./auth-service.js"
class RoutGuard {

    constructor() {
        this.auth = new AuthService()
        this.protectedRoutes = [
            '/',
            '/cart.html',
            '/catalog.html',
            '/product.html',
        ]
    }

    protect() {
        const currentPath = location.pathname
        const user = this.auth.getCurrentUser()
        if(!this.protectedRoutes.includes(currentPath)) {
            return
        }

        if (!user) {
            window.location.href = '/login.html'
        }
    }
}

export default RoutGuard