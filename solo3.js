/*
1 meter = 3.281 feet
1 liter = 0.264 gallon
1 kilogram = 2.204 pound
*/
const inputel = document.getElementById("input-el")
const convertbtn = document.getElementById("convert-btn")
const lengthel = document.getElementById("length-el")
const volumeel = document.getElementById("volume-el")
const massel = document.getElementById("mass-el")
function render(givnum){
    let mtof = givnum*3.281
    let ftom = givnum/3.281
    let ltog = givnum*0.264
    let gtol = givnum/0.264
    let ktop = givnum*2.204
    let ptok = givnum/2.204
    lengthel.textContent = `${givnum} meters=${mtof.toFixed(2)} feet | ${givnum} feet=${ftom.toFixed(2)} meters`
    volumeel.textContent = `${givnum} liters=${ltog.toFixed(2)} gallons | ${givnum} gallons=${gtol.toFixed(2)} liters`
    massel.textContent = `${givnum} kilos=${ktop.toFixed(2)} pounds | ${givnum} pounds=${ptok.toFixed(2)} kilos`
 }
convertbtn.addEventListener("click", function(){
    let giv = inputel.value
    render(giv)
})