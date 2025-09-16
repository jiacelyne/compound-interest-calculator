var slider = document.getElementById("myRange");
var output = document.getElementById("demo");

output.innerHTML = slider.value;

slider.oninput = function () {
  output.innerHTML = this.value;
};

function calculateTotal() {
  const principal = parseInt(document.getElementById("P-input").value);
  const rate = parseInt(document.getElementById("r-input").value);
  const n = parseInt(document.getElementById("n-input").value);
  const t = parseInt(document.getElementById("myRange").value);

  const rateToDecimal = rate / 100;

  const total = principal * Math.pow(1 + rateToDecimal / n, n * t);

  document.getElementById("result").textContent = "$" + total.toFixed(2);
}
