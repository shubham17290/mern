function sumofn(n) {
  let sum = 0;
  for (let i = 0; i <= n; i++) {
    sum += i;
  }
  return sum;
}
let sum_of_n = sumofn(100);
console.log(sum_of_n);
