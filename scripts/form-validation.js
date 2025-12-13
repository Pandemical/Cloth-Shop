import AuthService from "./auth-service.js"

class FormValidation {

    selectors = {
        root: '[data-js-form]',
        passwordInput: '[data-js-form-password]',
        confirmpasswordInput: '[data-js-form-confirm-password]',
        fielderrors: '[data-js-form-field-errors]',
    }

    errorMessages = {
        valueMissing: () => 'Please fill in this field',
        patternMismatch: ({ title }) => title || 'The data does not match the format',
        tooShort: ({ minLength }) => `Value too short, minimum characters — ${minLength}`,
        tooLong: ({ maxLength }) => `Value too long, character limit — ${maxLength}`,
        confirmPass: () => `The passwords don't match`,
    }

    constructor() {
        this.rootElement = document.querySelector(this.selectors.root)
        if (!this.rootElement) {
            return
        }
        this.passwordInputElement = this.rootElement.querySelector(this.selectors.passwordInput)
        this.confirmpasswordInputElement = this.rootElement.querySelector(this.selectors.confirmpasswordInput)
        this.authService = new AuthService()
        this.bindEvents()
    }

    manageErrors(fieldInputElement, errorMessages) {
        const fieldErrorsElement = fieldInputElement.parentElement.querySelector(this.selectors.fielderrors)
        fieldErrorsElement.innerHTML = errorMessages.map((message) =>
            `<span class="field__error">${message}</span>`
        ).join('')

    }

    validateField(fieldInputElement) {
        const errors = fieldInputElement.validity
        const errorMessages = []
        Object.entries(this.errorMessages).forEach(([errorType, getErrorMessage]) => {
            if (errors[errorType]) {
                errorMessages.push(getErrorMessage(fieldInputElement))
            }
        })
        if (fieldInputElement === this.passwordInputElement || fieldInputElement === this.confirmpasswordInputElement) {
            if (this.passwordInputElement.value !== this.confirmpasswordInputElement.value) {
                console.log(this.passwordInputElement.value)
                console.log(this.confirmpasswordInputElement.value)
                errorMessages.push(this.errorMessages.confirmPass())
            }
        }
        this.manageErrors(fieldInputElement, errorMessages)

        const isValid = errorMessages.length === 0
        return isValid
    }

    onBlur = (event) => {
        const { target } = event
        const isFormDield = target.closest(this.selectors.root)
        const isRequired = target.required

        if (isFormDield && isRequired) {
            this.validateField(target)
        }
    }

    onChange(event) {
        const { target } = event
        const isRequired = target.required
        const isToggleType = ['radio, checkbox'].includes(event.target.type)

        if (isToggleType && isRequired) {
            this.validateField(target)
        }
    }

    onSubmit(event) {
        event.preventDefault()
        const isFormElement = event.target.matches(this.selectors.root)

        if (!isFormElement) {
            return
        }

        const requiredControlElements = [...event.target.elements].filter((element) => element.required)
        let isFormValid = true
        let firstInvalidFieldControl = null

        requiredControlElements.forEach((element) => {
            const isFieldValid = this.validateField(element)
            if (!isFieldValid) {
                isFormValid = false

                if (!firstInvalidFieldControl) {
                    firstInvalidFieldControl = element
                }
            }
        })

        if (!isFormValid) {
            firstInvalidFieldControl.focus()
            return
        }
        const userData = new FormData(this.rootElement)
        const userEmail = userData.get('login')
        const userPassword = userData.get('password')
        console.log(userEmail, userPassword)
        this.authService.register(userEmail, userPassword)
    }

    bindEvents() {
        document.addEventListener('blur', (event) => this.onBlur(event), true)
        document.addEventListener('change', (event) => this.onChange(event))
        document.addEventListener('submit', (event) => this.onSubmit(event))
    }
}

export default FormValidation