const display = document.getElementById("displayValue");

function getValue(value) {
  if (display.value === "0") {
    display.value = value;
  } else {
    display.value += value;
  }
}

function clearAll() {
  display.value = "0";
}

function clearValue() {
  if (display.value.length === 1) {
    display.value = "0";
  } else {
    display.value = display.value.slice(0, -1);
  }
}

function calculate() {
  display.value = eval(display.value);
}
