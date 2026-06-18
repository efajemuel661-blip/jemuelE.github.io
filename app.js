const display = document.getElementById("display");

window.onload = () => display.focus();

document.addEventListener("click", () => {
    display.focus();
});

function appendToDisplay(input){
    display.value += input;
}

function clearDisplay(){
    display.value = "";
}

function calculate(){
    try{
        display.value = eval(display.value);
    } catch(error){
        display.value = "Syntax Error";
    }
}