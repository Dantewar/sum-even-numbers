function sumEvenNumbers(arr) {
  let sum = 0;

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 === 0) {
      sum += arr[i];
    }
  }

  return sum;
}

document.getElementById("btn").addEventListener("click", () => {
  const input = document.getElementById("numbersInput").value;
  const numbers = input.split(",").map(n => Number(n));

  const result = sumEvenNumbers(numbers);

  document.getElementById("result").textContent = `Sum: ${result}`;
});