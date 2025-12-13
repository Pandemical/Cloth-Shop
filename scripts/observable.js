class Observable {
    
    #observers = new Set()

    addObserver(observer) {
        if (typeof observer !== 'function') {
            throw new Error('Observer must be a function!')
        }
        this.#observers.add(observer)

        return () => this.#observers.delete(observer)
    }

    removeObserver(observer) {
        this.#observers.delete(observer)
    }

    #notifyObservers(data) {
        this.#observers.forEach((observer) => {
            try {
                observer(data)
            } catch (error) {
               console.log('Error in observer')
            }
        })
    }

    _notify(data) {
        this.#notifyObservers(data)
    }

    get observerSize() {
        return this.#observers.size
    }

    clearAllObserver() {
        this.#observers.clear()
    }
}

export default Observable