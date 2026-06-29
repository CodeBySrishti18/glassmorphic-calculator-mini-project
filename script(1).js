let runningTotal = 0;
let buffer = "0";
let previousOperator = null;
const historyList = document.getElementById('history-list');
const screen = document.querySelector('.screen');

function buttonClick(value) {
    if (isNaN(value) && value !== '.') {
        handleSymbol(value);
    } else {
        handleNumber(value);
    }
    screen.innerText = buffer;
}

function handleSymbol(symbol) {
    switch (symbol) {
        case 'C':
            buffer = '0';
            runningTotal = 0;
            previousOperator = null;
            break;
        case '=':
            if (previousOperator === null) {
                return;
            }
            let currentExpression = `${runningTotal} ${previousOperator} ${buffer}`;
            flushOperation(parseFloat(buffer));
            addHistory(`${currentExpression} = ${runningTotal}`);
            previousOperator = null;
            buffer = "" + runningTotal;
            runningTotal = 0;
            break;
        case '←':
            if (buffer.length === 1) {
                buffer = '0';
            } else {
                buffer = buffer.substring(0, buffer.length - 1);
            }
            break;
        case '+':
        case '−':
        case '×':
        case '÷':
            handleMath(symbol);
            break;
    }
}

function handleMath(symbol) {
    if (buffer === '0' && runningTotal === 0) {
        return;
    }
    const floatBuffer = parseFloat(buffer);
    if (runningTotal === 0) {
        runningTotal = floatBuffer;
    } else {
        flushOperation(floatBuffer);
    }
    previousOperator = symbol;
    buffer = '0';
}

function flushOperation(floatBuffer) {
    if (previousOperator === '+') {
        runningTotal += floatBuffer;
    } else if (previousOperator === '−') {
        runningTotal -= floatBuffer;
    } else if (previousOperator === '×') {
        runningTotal *= floatBuffer;
    } else if (previousOperator === '÷') {
        if (floatBuffer === 0) {
            buffer = "Error";
            runningTotal = 0;
            return;
        }
        runningTotal /= floatBuffer;
    }
    runningTotal = Math.round(runningTotal * 100000) / 100000;
}

function handleNumber(numberString) {
    if (numberString === '.') {
        if (!buffer.includes('.')) {
            buffer += '.';
        }
        return;
    }
    if (buffer === '0') {
        buffer = numberString;
    } else {
        buffer += numberString;
    }
}

function addHistory(text) {
    const li = document.createElement('li');
    li.innerText = text;
    historyList.insertBefore(li, historyList.firstChild);
    if (historyList.children.length > 3) {
        historyList.removeChild(historyList.lastChild);
    }
}

function init() {
    document.querySelector('.calc-buttons').addEventListener('click', function (event) {
        if (event.target.tagName === 'BUTTON') {
            buttonClick(event.target.innerText);
        }
    });

    window.addEventListener('keydown', function (event) {
        let key = event.key;
        if (key >= '0' && key <= '9' || key === '.') {
            buttonClick(key);
        } else if (key === 'Enter' || key === '=') {
            buttonClick('=');
        } else if (key === 'Backspace') {
            buttonClick('←');
        } else if (key === 'Escape' || key.toLowerCase() === 'c') {
            buttonClick('C');
        } else if (key === '+') {
            buttonClick('+');
        } else if (key === '-') {
            buttonClick('−');
        } else if (key === '*') {
            buttonClick('×');
        } else if (key === '/') {
            buttonClick('÷');
        }
    });
}

init();

const themeToggleBtn = document.getElementById('theme-toggle');
themeToggleBtn.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    if (currentTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'light');
        themeToggleBtn.innerText = '🌙';
    } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        themeToggleBtn.innerText = '☀️';
    }
});