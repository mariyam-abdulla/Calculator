const display = document.getElementById("display");
let expression = "";

function appendNumber(num){
    if(num ==="."&& expression.endsWith("."))returns;
    expression += num;
    display.textContent = expression;
}
function appendOperator(op){
    if (expression ==="") return;
    const last = expression.slice(-1);
    if("+-*/".includes(last))return;
    expression += op;
    display.textContent = expression;
}
function calculate(){
    try{
        const result = eval(expression);
        display.textContent = result;
        expression = result.toString();
    } catch {
         display.textContent = "Error";
         expression = "";
    }
}

function clearDisplay() {
    expression = "";
    display.textContent = "0";
}
function toggleSign(){
    if(!expression)return;
     if(expression.startsWith("-")) {
        expression = expression.slice(1);
     } else {
        expression = "-" + expression;
     }
     display.textContent = expression;
}

function percent() {
    if(!expression)return;
    expression = (parseFloat(expression) / 100).toString();
    display.textContent = expression;
}