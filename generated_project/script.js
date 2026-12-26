class Calculator {
    constructor(displayElement) {
        this.displayElement = displayElement;
        this.clear();
    }

    clear() {
        this.currentOperand = '';
        this.previousOperand = '';
        this.operation = null;
        this.updateDisplay('0');
    }

    delete() {
        this.currentOperand = this.currentOperand.toString().slice(0, -1);
        this.updateDisplay(this.currentOperand || '0');
    }

    appendNumber(number) {
        if (number === '.' && this.currentOperand.includes('.')) return;
        this.currentOperand = this.currentOperand.toString() + number.toString();
        this.updateDisplay(this.currentOperand);
    }

    chooseOperation(operator) {
        if (this.currentOperand === '' && this.previousOperand === '') return;
        if (this.currentOperand === '') {
            this.operation = operator;
            return;
        }
        if (this.previousOperand !== '') {
            this.compute();
        }
        this.operation = operator;
        this.previousOperand = this.currentOperand;
        this.currentOperand = '';
    }

    compute() {
        const prev = parseFloat(this.previousOperand);
        const current = parseFloat(this.currentOperand);
        if (isNaN(prev) || isNaN(current)) return;
        let computation;
        switch (this.operation) {
            case '+':
                computation = prev + current;
                break;
            case '-':
                computation = prev - current;
                break;
            case '*':
                computation = prev * current;
                break;
            case '/':
                if (current === 0) {
                    computation = 'Error';
                } else {
                    computation = prev / current;
                }
                break;
            default:
                return;
        }
        this.currentOperand = computation.toString();
        this.operation = null;
        this.previousOperand = '';
        this.updateDisplay(this.currentOperand);
    }

    updateDisplay(value) {
        this.displayElement.innerText = value;
    }
}

// Instantiate calculator
const calculator = new Calculator(document.getElementById('display'));

// Click handling
function handleClick(e) {
    const btn = e.target.closest('.btn');
    if (!btn) return;
    const type = btn.dataset.type;
    const action = btn.dataset.action;
    const operator = btn.dataset.operator;
    const value = btn.dataset.value;

    if (type === 'number') {
        calculator.appendNumber(value);
    } else if (type === 'operator') {
        calculator.chooseOperation(operator);
    } else if (action === 'equals') {
        calculator.compute();
    } else if (action === 'clear') {
        calculator.clear();
    } else if (action === 'delete') {
        calculator.delete();
    }
}

document.querySelectorAll('.btn').forEach(btn => btn.addEventListener('click', handleClick));

// Keyboard handling
function handleKeydown(e) {
    if (e.key >= '0' && e.key <= '9') {
        calculator.appendNumber(e.key);
    } else if (e.key === '.') {
        calculator.appendNumber('.');
    } else if (e.key === '+' || e.key === '-' || e.key === '*' || e.key === '/') {
        calculator.chooseOperation(e.key);
    } else if (e.key === 'Enter' || e.key === '=') {
        e.preventDefault();
        calculator.compute();
    } else if (e.key === 'Backspace') {
        calculator.delete();
    } else if (e.key === 'Escape') {
        calculator.clear();
    }
}

window.addEventListener('keydown', handleKeydown);

// Export for modules (optional)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Calculator;
}