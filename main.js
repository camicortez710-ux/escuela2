const display = document.querySelector("#display");
const buttons = document.querySelectorAll("button");

buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const buttonId = btn.id;

    if (buttonId === "=") {
      if (display.value === "") {
        return;
      }
      try {
        const calculate = new Function('return ' + display.value);
        const result = calculate();

        if (isFinite(result)) {
            display.value = result;
        } else {
            display.value = "Error";
        }
      } catch (error) {
        display.value = "Error";
      }
    } else if (buttonId === "ac") {
      display.value = "";
    } else if (buttonId === "de") {
      display.value = display.value.slice(0, -1);
    } else {
      display.value += buttonId;
    }
  });
});
