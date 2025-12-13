class TokenService {
    constructor() {

    }
    generateToken(payload) {
        return btoa(JSON.stringify(
            { ...payload ,
            exp: Date.now() + 1000 * 60 * 15
        }))
    }

    decodeToken(token) {
        try {
            return JSON.parse(atob(token))
        } catch {
            return null
        }
    }

    isExpired(token) {
        const data = this.decodeToken(token)
        if(data.exp >= Date.now() || !data) {
            return false
        }
        return true
    }

}
export default TokenService