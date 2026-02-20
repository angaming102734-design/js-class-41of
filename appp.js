// let newWin = window.open();
// console.log(newWin);

//  var monkeyWindow = window.open();
//  var windowContent = `<h1>Capuchin monkey</h1><p>The word capuchin derives from a
// group of friars<br>named the Order of Friars Minor Capuchin who wear<br>brown
// robes with large hoods covering their heads.</p>`;

// monkeyWindow.document.write(windowContent)

// monkeyWindow.location.assign("https://www.livechat.com/typing-speed-test/#/");

// monkeyWindow.location.href = "
// 
// ";

// https://wccftech.com/wp-content/uploads/2014/10/JavaScript.pdf

//  function checkForPopBlocker() {
//  var testPop = window.open("", "","width=100,height=100");
//  if (testPop === null) {
//  alert("Please disable your popup blocker.");
//  }
//  testPop.close();
//  }

//  function checkForLastName() {
// var targetField = document.getElementById("lastNameField");
//  if (targetField.value.length === 0) { alert("Please enter your last name");
//  targetField.focus();
//  return false;
//  }
//  }

//  console.log(checkForLastName);
 

function checkForLastName() {
    var targetField = document.getElementById("lastNameField");
    if (targetField.value.length === 0) {
    alert("Please enter your last name");
        targetField.focus();
 targetField.style.background = "yellow";
 return false;
 } targetField.style.background = "white";
 }

console.log(checkForLastName);
