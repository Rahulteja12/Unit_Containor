 /*
 1 meter = 3.281 feet
 l Liter = 0.264 gallon
 1 kilogram = 2.204 pound
 */

 const inputBox = document.getElementById("input-box")
 const inputBtn = document.getElementById("convert-btn")
 const length = document.getElementById("length-op")
 const volume = document.getElementById("volume-op")
 const mass = document.getElementById("mass-op")
 


 localStorage.setItem("input", inputBox)
 inputBtn.addEventListener('click', function(){
    localStorage.setItem("input", inputBox.value)
    let value = inputBox.value
    //localStorage.getItem("input")
     length.innerHTML = `${value} meters = ${(value*3.281).toFixed(3)} Feet | ${value} Feet = ${(value/3.281).toFixed(3)} meters`
     volume.innerHTML = `${value} liters = ${(value*0.264).toFixed(3)} gallons | ${value} gallons = ${(value/0.264).toFixed(3)} liters`
     mass.innerHTML = `${value} kilogram = ${(value*2.2040).toFixed(3)} pound | ${value} pound = ${(value/2.204).toFixed(3)} kilogram`
    
 })


 
