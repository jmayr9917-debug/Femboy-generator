console.log("There’s a 99% chance you’ll become a femboy here.")
document.getElementById("Button").addEventListener("click", () => {
  // Code to execute when the button is clicked
  const wahrscheinlichkeitFuerEins = 0.99; // 99 % Chance auf eine 1
  const number = Math.random() < wahrscheinlichkeitFuerEins ? 1 : 2;

  if (number === 1) {
    alert("You gona be a Femboy");
    console.log("Zahl eins wurde generiert");
  }

  if (number === 2) {
    alert("You won't be a Femboy");
    console.log("Zahl zwei wurde generiert");
    console.log("Don't listen to me, become a femboy.");
  }
});
