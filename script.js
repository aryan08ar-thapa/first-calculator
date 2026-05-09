let string = "";
let buttons = document.querySelectorAll(".butt");
const display = document.querySelector('input');
function handlePercentage() {
    // Match last number
    const match = string.match(/(\d+\.?\d*)$/);
    if (!match) return;

    let lastNumber = parseFloat(match[1]);

    // Match last operator in the string
    const operatorMatch = string.match(/[+\-*/](?=[^+\-*/]*$)/);
    const lastOperator = operatorMatch ? operatorMatch[0] : null;

    let percentValue;

    if (lastOperator === '+' || lastOperator === '-') {
        // Find number before operator
        const prevNumberMatch = string.match(/(\d+\.?\d*)[+\-*/]\d+\.?\d*$/);
        const firstNumber = prevNumberMatch ? parseFloat(prevNumberMatch[1]) : 0;
        percentValue = (firstNumber * lastNumber) / 100;
    } else if (lastOperator === '*' || lastOperator === '/') {
        percentValue = lastNumber / 100;
    } else {
        // No operator → divide number by 100
        percentValue = lastNumber / 100;
    }

    // Replace last number with calculated percent value
    string = string.replace(/(\d+\.?\d*)$/, percentValue);

    // Update display (show % symbol for user)
    display.value = display.value.replace(/(\d+\.?\d*)$/, match[1] + '%');
}

Array.from(buttons).forEach((butt)=>{
    butt.addEventListener('click',(e)=>{
        if(e.target.innerHTML== '='){
        try{
            string=eval(string).toString();
            document.querySelector('input').value=string; 
        }
        catch{
            string="error";
            document.querySelector('input').value=string; 
        } 
           
        }
        else if(e.target.innerHTML== 'AC'){
        string="";
        document.querySelector('input').value=string; 
        }
         else if (e.target.textContent == 'C') {
        string = string.slice(0, -1);
        document.querySelector('input').value=string; 
        }
        else if (e.target.innerHTML== 'X') {
        string += '*';
        document.querySelector('input').value+=('X'); 
        }
        else if (e.target.innerHTML== '÷') {
        string += '/';
        document.querySelector('input').value+=('÷'); 
        }
        else if (e.target.innerHTML== '%') {
        handlePercentage();
        return;
        }
        else{    
            console.log(e.target);
            string+= e.target.innerHTML;
            document.querySelector('input').value+=e.target.innerHTML; 
        }
    })
})
