class UserService {
    constructor() {

        this.baseURL = 'http://localhost:3000/users'
    }

    async getUserByemail(email) {
        if (!email) {
            throw new Error('Email can`t be null!')
        }
        const response = await fetch(`${this.baseURL}?email=${email}`)
        const data = await response.json()
        return data
    }

    async createUser(email, password) {
        const unicIdUser = crypto?.randomUUID() ?? Date.now().toString()
        const user = {
            id: unicIdUser,
            email: email,
            password: password
        }
        await fetch(`${this.baseURL}`, {
            method: 'POST',
            headers: { "Content-Type": "application/json"},
            body: JSON.stringify(user)
        })
    }
}
export default UserService