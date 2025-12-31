const input_1 = document.getElementById("Height");
const input_2 = document.getElementById("Weight");
const result = document.getElementById("result");
const conclusion = document.getElementById("conclusion");
const calculate = document.getElementById("calc-btn");



calculate.addEventListener('click', ()=>{
    let height = Number (input_1.value)/100;
    let weight =Number (input_2.value);
    let bmi = weight/(height*height);
    result.value= bmi.toString();
    if (bmi < 18.5)
        conclusion.textContent= "Under Weight"
    else if (bmi > 18.5 && bmi<24.9)
         conclusion.textContent= "Normal Weight"
    else if (bmi > 25)
         conclusion.textContent= "Obecity"
})