const inputBox = document.getElementById("inputBox");
const buttons = document.querySelectorAll("button");

let string = "";
let arr = Array.from(buttons);

arr.forEach(button => {
  button.addEventListener("click", (e) => {
    if (e.target.innerHTML === "=") {
      try {
        string = eval(string);
        inputBox.value = string;
      } catch {
        inputBox.value = "Error";
      }
    } 
    else if (e.target.innerHTML === "AC") {
      string = "";
      inputBox.value = "0";
    } 
    else if (e.target.innerHTML === "DEL") {
      string = string.substring(0, string.length - 1);
      inputBox.value = string || "0";
    } 
    else if (e.target.id === "plusminus") {
      if (string.startsWith("-")) {
        string = string.substring(1);
      } else {
        string = "-" + string;
      }
      inputBox.value = string;
    } 
    else {
      if (inputBox.value === "0" && e.target.innerHTML !== ".") {
        string = e.target.innerHTML;
      } else {
        string += e.target.innerHTML;
      }
      inputBox.value = string;
    }
  });
});