const display = document.getElementById("display");
const historyList = document.getElementById("historyList");
const themeToggle = document.getElementById("themeToggle");

function append(value){
    display.value += value;
}

function clearDisplay(){
    display.value = "";
}

function deleteLast(){
    display.value = display.value.substring(0, display.value.length - 1);
}

function calculate() {
    try {

        const expression = display.value;

        const result = Function('"use strict"; return (' + expression + ')')();

        display.value = result;

        addHistory(expression + " = " + result);

    } catch {
        display.value = "Error";
    }
}

function addHistory(text){

let li = document.createElement("li");
li.textContent = text;
historyList.prepend(li);

}

themeToggle.addEventListener("click",function(){

document.body.classList.toggle("light");

if(document.body.classList.contains("light")){
themeToggle.textContent = "Dark Mode";
}else{
themeToggle.textContent = "Light Mode";
}

});

document.addEventListener("keydown", function (e) {

    const key = e.key;

    // numbers
    if (!isNaN(key)) {
        append(key);
        return;
    }

    // operators
    if (["+", "-", "*", "/", "."].includes(key)) {
        append(key);
        return;
    }

    // Enter = calculate
    if (key === "Enter") {
        e.preventDefault();
        calculate();
        return;
    }

    // Backspace = delete
    if (key === "Backspace") {
        deleteLast();
        return;
    }

    // Escape = clear
    if (key === "Escape") {
        clearDisplay();
        return;
    }

});