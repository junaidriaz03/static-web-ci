function greet(name) {
   return `Hello, ${name}!`;
}

// Browser mein page par greeting dikhana
if (typeof document !== "undefined") {
  document.getElementById("greeting").textContent = greet("UCP students");
}

// Node.js test ke liye function export karna
if (typeof module !== "undefined") {
  module.exports = { greet };
}