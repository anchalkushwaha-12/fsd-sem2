function calculateSI() {
  let p = document.getElementById("principal").value;
  let r = document.getElementById("rate").value;
  let t = document.getElementById("time").value;

  if (p && r && t) {
    let si = (p * r * t) / 100;
    let total = parseFloat(p) + si;
    document.getElementById("result").innerHTML =
      "Simple Interest = ₹" + si.toFixed(2) + "<br>Total Amount = ₹" + total.toFixed(2);
  } else {
    document.getElementById("result").innerHTML = "⚠️ Please enter all values!";
  }
}
