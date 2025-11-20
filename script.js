let billAmountInput = document.getElementById("billAmount");
let customTipInput = document.getElementById("customTip");
let peopleCount = document.getElementById("peopleCount");
let decreasePeopleBtn = document.getElementById("decreasePeople");
let increasePeopleBtn = document.getElementById("IncreasePeople");
let resetBtn = document.getElementById("resetBtn");

let tipAmountDisplay = document.getElementById("tipAmount");
let totalAmountDisplay = document.getElementById("totalAmount");
let perPersonAmountDisplay = document.getElementById("perPersonAmount");
let tipPerPersonDisplay = document.getElementById("tipPerPerson");

// Tip buttons
let tipButtons = document.querySelectorAll(".tip-btn");

//Variables to store values
let billAmount = 0;
let tipPercentage = 15; //set default 15%
let numberOfPeople = 1;

//Function to format currency
function formatCurrency(amount) {
  return "$" + amount.toFixed(2);
}

//Function to calculate tip and totals
function calculateTip() {
  // Get bill amount
  let billAmount = parseFloat(billAmountInput.value) || 0;

  //Calculate tip amount
  let tipAmount = (billAmount * tipPercentage) / 100;

  //Calculate total amount
  let totalAmount = billAmount + tipAmount;

  //Calculate per person amounts
  let perPersonAmount = totalAmount / numberOfPeople;
  let tipPerPerson = tipAmount / numberOfPeople;

  //Update display
  tipAmountDisplay.textContent = formatCurrency(tipAmount);
  totalAmountDisplay.textContent = formatCurrency(totalAmount);
  perPersonAmountDisplay.textContent = formatCurrency(perPersonAmount);
  tipPerPersonDisplay.textContent = formatCurrency(tipPerPerson);
}

//Function to set active tip button
function setActiveTipButton(percentage) {
  //Remove active class from all buttons
  tipButtons.forEach(function (button) {
    button.classList.remove("active");
  });

  //Add active class to selected button
  tipButtons.forEach(function (button) {
    if (parseInt(button.dataset.tip) === percentage) {
      button.classList.add("active");
    }
  });
}

//Function to update people count
function updatePeopleCount(change) {
  numberOfPeople += change;

  //Make sure we don't go below 1
  if (numberOfPeople < 1) {
    numberOfPeople = 1;
  }

  //Update display
  peopleCount.textContent = numberOfPeople;

  //Recalculate
  calculateTip();
}

//Function to reset everything
function resetAll() {
  billAmount = 0;
  tipPercentage = 15;
  numberOfPeople = 1;

  billAmountInput.value = "";
  customTipInput.value = "";
  peopleCount.textContent = "1";

  setActiveTipButton(15);
  calculateTip();
}

window.onload = function () {
  billAmountInput.addEventListener("input", calculateTip);

  tipButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      tipPercentage = parseInt(this.dataset.tip);
      setActiveTipButton(tipPercentage);
      customTipInput.value = "";
      calculateTip();
    });
  });

  customTipInput.addEventListener("input", function () {
    let customTip = parseFloat(this.value) || 0;

    if (customTip >= 0) {
      tipPercentage = customTip;

      tipButtons.forEach(function (button) {
        button.classList.remove("active");
      });
      calculateTip();
    }
  });

  decreasePeopleBtn.addEventListener("click", function () {
    updatePeopleCount(-1);
  });

  increasePeopleBtn.addEventListener("click", function () {
    updatePeopleCount(1);
  });

  resetBtn.addEventListener("click", resetAll);

  setActiveTipButton(15);
  calculateTip();

  billAmountInput.focus();
};
