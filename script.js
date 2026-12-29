let billInput = document.getElementById("billInput");
let tipInput = document.getElementById("tipInput");
let calcBtn = document.getElementById("calcBtn");

calcBtn.addEventListener("click", function(event){
    event.preventDefault();
    let bill = billInput.value;
    let tip = tipInput.value;

    let tipAmount = bill / tip;
    console.log(tipAmount);
})