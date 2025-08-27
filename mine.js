const calculatorContainer = document.getElementById("calculator_container");
const displayArea = document.getElementById ("display_area");

let justEvaluated = false; // flag لو آخر حاجة كانت عملية حساب (=)

calculatorContainer.addEventListener("click", (e) => {
    if (e.target.nodeName === "BUTTON") {
        switch (e.target.textContent) {
            case "C":
                clear();
                break;

            case "DEL":
                deleteOneValue();
                break;

            case "=":
                evaluate();
                break;
                
            default:
                addToDisplayArea(e.target.textContent);
        }
    }
});


function clear(){
    displayArea.textContent = "";
     justEvaluated = false; // نرجع الفلاج للوضع الطبيعي

   
}

function addToDisplayArea(value){
   
    if (justEvaluated && !isNaN(value)) { 
        displayArea.textContent = "";
        justEvaluated = false;
    }
    displayArea.textContent += value;
}

function deleteOneValue(){
    let currentContent = displayArea.textContent;
    displayArea.textContent = currentContent.substring(0 , currentContent.length-1)
     justEvaluated = false;
}

function evaluate(){
    try {
        let calculation = math.evaluate(displayArea.textContent);
        displayArea.textContent= calculation;
         justEvaluated = true; // نخلي الفلاج true بعد الضغط على "="
    } catch (error) {
        displayArea.textContent= "Invalid operation";
        console.error(error);
    }
}
