function sumEvenNumbers(arr) {
  let sum = 0;

  for (let i = 0; i < arr.length; i++) {
    if (!isNaN(arr[i]) && arr[i] % 2 === 0) {
      sum += arr[i];
    }
  }

  return sum;
}

document.getElementById("btn").addEventListener("click", () => {
  const input = document.getElementById("numbersInput").value;

  if (!input) {
    document.getElementById("result").textContent = "Enter numbers!";
    return;
  }

  const numbers = input.split(",").map(n => Number(n));

  const result = sumEvenNumbers(numbers);

  document.getElementById("result").textContent = `Sum: ${result}`;
});