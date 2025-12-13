import AuthService from "./auth-service.js"

class Authorization {

    selectors = {
        root: '[data-js-form-login]',
        emailInput: '[data-js-form-email]',
        passwordInput: '[data-js-form-password]',
        buttonLogin: '[data-js-form-button]',
        fielderrors: '[data-js-field-errors]'
    }

    constructor() {
        this.rootElement = document.querySelector(this.selectors.root)
        if (!this.rootElement) {
            return
        }
        this.buttonLoginElement = this.rootElement.querySelector(this.selectors.buttonLogin)
        this.emailInputElement = this.rootElement.querySelector(this.selectors.emailInput)
        this.passwordInputElement = this.rootElement.querySelector(this.selectors.passwordInput)
        this.fieldErrorsElement = this.rootElement.querySelector(this.selectors.fielderrors)
        this.authService = new AuthService()
        this.bindEvents()
    }

    manageErrors(errorMessages) {
        this.fieldErrorsElement.innerHTML = `<span class="field__error">${errorMessages}</span>`
    }

    onAuthorize = async (event) => {
        event.preventDefault()
        let isFormValid = true
        const requiredElements = [...event.target.elements].filter((element) => element.required)
        requiredElements.forEach((element) => {
            const isFieldValid = this.validatefill(element)
            if (!isFieldValid) {
                isFormValid = false
            }
        })

        if (!isFormValid) {
            return
        }

        const email = this.emailInputElement.value
        const password = this.passwordInputElement.value
        const isAuthorize = await this.authService.login(email, password)
        if (isAuthorize) {
            window.location.href = '/index.html'
        } else {
            this.manageErrors('The password or email is incorrect!')
        }
    }

    validatefill(fieldInputElement) {
        if (!fieldInputElement.value) {
            this.manageErrors('Please fill the password and login!')
            return false
        }
        return true
    }


    bindEvents() {
        this.rootElement.addEventListener('submit', this.onAuthorize)
    }
}

export default Authorization
