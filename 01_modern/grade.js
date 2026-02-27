// const score = 85;

// if (score >= 90) {
//   console.log("A");
// } else if (score >= 80) {
//   console.log("B");
// } else if (score >= 70) {
//   console.log("C");
// } else if (score >= 60) {
//   console.log("D");
// } else {
//   console.log("F");
// }

// let sum = 0;
// for (let i = 0; i < 11; i = i + 2) {
//   sum += i;
// }

// console.log(sum);

// let i = 1;
// while (i < 6) {
//   console.log(i);
//   i++;
// }

// for (let i = 1; i <= 10; i++) {
//   if (i % 2 === 0) {
//     continue;
//   }
//   console.log(i);
// }

// for (let i = 1; i <= 5; i++) {
//   let star = "";
//   for (let j = 1; j <= i; j++) {
//     star = star + "*";
//     console.log(star);
//   }
// }

for (let i = 2; i < 10; i++) {
  console.log(`${i}단 입니다!`);
  for (let j = 1; j < 10; j++) {
    console.log(`${i}*${j} = ${i * j}`);
  }
}
