let billInput = document.getElementById("billInput");
let tipInput = document.getElementById("tipInput");
let calcBtn = document.getElementById("calcBtn");
let resultPanel = document.getElementById("resultPanel")

calcBtn.addEventListener("click", function(event){
    event.preventDefault();
    let bill = Number(billInput.value);
    let tip = Number(tipInput.value);
    let total = bill * (tip / 100);
    let totalbill = bill + total;
    let tipValue = document.createElement("p");
    let tipAmount = document.createElement("p");
    let helpText = document.createElement("p");
    helpText.textContent = "Please enter a bill above 0 and a tip from 1 to 100.";
    tipAmount.textContent = "Tip Amount: UGX " + total;
    tipValue.textContent = "Total Bill: UGX " + totalbill;
    resultPanel.textContent = "";

    if(bill > 0 && tip <= 100 && tip >= 0){
        resultPanel.append(tipAmount);
        resultPanel.append(tipValue);
    }
    else {
        resultPanel.append(helpText);
    }



    
});