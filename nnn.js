let currentInput = '0';
let previousInput = '';
let operator = null;


const display = document.querySelector("#display");
const buttons = document.querySelector(".buttons");
const clearBtn = document.querySelector("#clear");
const EqualBtn = document.querySelector("#equal");
const decimalBtn = document.querySelector("#decimal");


function updateDisplay() {
 display.textContent = currentInput;
}

updateDisplay();

function handleNumber(num) {
    
    if(currentInput === '0'){
    currentInput = num;

    }
    else{
        currentInput += num;
    }
    updateDisplay();
}
function handleOperator(op) {
if(operator !== null && previousInput !== ''){
calculate();
}

    previousInput =  currentInput;
    operator = op;
    currentInput = '0';
  
}

function calculate() {
    const previous = parseFloat(previousInput);
    const current = parseFloat(currentInput);

let result;

switch (operator) {
    case '+':
result = previous + current;        
        break;
    case '-':
result = previous - current;        
        break;

    case '*':
result = previous * current;        
        break;
        case '/':
        if(current === 0){
alert("cannot Divide by  0");
clearDisplay();
return;     
}
result = previous / current;        
        break;
default:
return;
}

currentInput = result.toString();
previousInput = ''; 
operator = null;
updateDisplay();

}
function handleClear () {
currentInput = '0';
previousInput = '';
operator = null;
updateDisplay();
}

function handleDecimal() {
    if(!currentInput.includes('.')){
        currentInput += '.';
        updateDisplay();
    }
}

buttons.addEventListener("click", (e)=>{
    const btn = e.target.closest("button");
if(!btn) return;

if(btn.dataset.number) return handleNumber(btn.dataset.number);
if(btn.dataset.operator) return handleOperator(btn.dataset.operator);
if(btn.id === 'clear') return handleClear();
if(btn.id === 'equals') return calculate();
if(btn.id === 'decimal') return handleDecimal();


});