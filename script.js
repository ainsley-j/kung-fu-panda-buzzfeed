let input1  = document.querySelector (".questionOne");
let input2  = document.querySelector (".questionTwo");
let button  = document.querySelector ("button");
let tigress = document.querySelector (".tigress");
let monkey  = document.querySelector (".monkey");

button.onclick = function(){
  console.log("button check");
  
let answer1 = input1.value;
console.log(answer1);
  
let answer2 = input2.value;
console.log(answer2);

  
if (answer1 === "girl" && answer2 === "strength") {

  tigress.style.display = "block";
}
  
  
  else if (answer1 === "boy" && answer2 === "speed") {
  monkey.style.display = "block";
}
  
    
  else { console.log ("Po");
}


    
}