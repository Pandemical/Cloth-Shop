class ApiService {

    constructor() {
    }

    async loadData(
        {
            endpoint,
            method = 'GET',
            body = null,
        }
    ) {
        try {
            const response = await fetch(`http://localhost:3000/${endpoint}`, { endpoint, method, body })
            this.checkStatus(response)
            return this.parseResponse(response)
        } catch (error) {
            throw new Error(`API request failed: ${error.message}`)
        }
    }

    checkStatus(response) {
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`)
        }
    }

    parseResponse(response) {
        return response.json()
    }
}

export default ApiService
