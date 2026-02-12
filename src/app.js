import "bootstrap";
import "./style.css";


import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";

window.onload = function() {
  //write your code here
  console.log("Hello Rigo from the console!");


  
  // Step 1: create an array of excuses
  let who = ["the dog", "my grandma"];
  let action = ["ate", "broke"];
  let what = ["my phone", "my car"];
  let when = ["this morning.", "while i was sleeping."];
  let className = ["alert-warning", "alert-success"];

  // Step 2: create a variable that holds a random number between  0-1
  //let randomNumber = Math.floor(Math.random() * 2);
  
  // Step 3: create variable for each array of excuses
  // let selectedWho = who[randomNumber];
  // let selectedAction = action[randomNumber];
  // let selectedWhat = what[randomNumber];
  // let selectedWhen = when[randomNumber];
  
  // Step 4: concatenate strings into new variable
  //let excuse = selectedWho + " " + selectedAction + " " + selectedWhat + " " + selectedWhen;
  
  function selectExcuse(array){

    let randomNumber = Math.floor(Math.random() * array.length);
    return array[randomNumber];
  }

  let selectedWho = selectExcuse(who);
  let selectedAction = selectExcuse(action);
  let selectedWhat = selectExcuse(what);
  let selectedWhen = selectExcuse(when);
  
  console.log(selectedWho + " " + selectedAction + " " + selectedWhat + " " + selectedWhen);

  // Step 5: Pass data to the browser and h1 element
  let htmlElement = document.querySelector(".excuse");
  //console.log(htmlElement);
  //htmlElement.classList.add("alert-success");

  // Step 6: select styles
  let selectedClass = selectExcuse(className);
  htmlElement.classList.add(selectedClass);

  htmlElement.innerHTML = selectedWho + " " + selectedAction + " " + selectedWhat + " " + selectedWhen;










};
