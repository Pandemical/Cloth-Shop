import TokenService from "./utils/token-service.js";
import UserService from "./user-service.js";

class AuthService {
    constructor() {
        this.userService = new UserService()
        this.tokenService = new TokenService()
    }

    async register(email, password) {
        const existing = await this.userService.getUserByemail(email)
        if (existing.length) {
            throw new Error('User with this email already yet!')
        }
        const passwordHash = this._hash(password)
        await this.userService.createUser(email, passwordHash)
    }

    async login(email, password) {
        const user = await this.userService.getUserByemail(email)
        if (user.length === 0) {
            return false
        }
        const passwordHash = this._hash(password)
        if (passwordHash !== user[0].password) {
            return false
        }
        const token = this.tokenService.generateToken({ email })
        sessionStorage.setItem('acessToken', token)
        return token
    }

    getCurrentUser() {
        const token = sessionStorage.getItem('acessToken')
        if (!token || this.tokenService.isExpired(token)) {
            return null
        }
        return this.tokenService.decode(token);
    }

    logout() {
        sessionStorage.removeItem('acessToken')
    }

    _hash(password) {
        return btoa(password)
    }
}

export default AuthService