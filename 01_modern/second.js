// console.log(1 && 100); // 100

// function greeting() {
//   console.log("환영합니다!");
// }

// console.log(typeof greeting());

// function add(a, b) {
//   return a + b;
// }

// function sub(a, b) {
//   return a - b;
// }

// function squre(a, b) {
//   return a * b;
// }

// function divide(a, b) {
//   return a / b;
// }

// console.log(add(1, 2));
// console.log(sub(1, 2));
// console.log(squre(1, 2));
// console.log(divide(1, 2));

// function cal(a, b, c) {
//   switch (c) {
//     case 1:
//       return a + b;
//     case 2:
//       return a - b;
//     case 3:
//       return a * b;
//     case 4:
//       if (b === 0) {
//         return "0으로는 나눌 수 없습니다.";
//       }
//       return a / b;
//     default:
//       return "1~4 사이의 숫자를 연산종류로 입력해주세요.";
//   }
// }

// console.log(cal(10, 3, 1));
// console.log(cal(10, 3, 2));
// console.log(cal(10, 3, 3));
// console.log(cal(10, 3, 4));
// console.log(cal(3, 0, 4));
// console.log(cal(10, 4, 6));

// function getsum(x) {
//   let sum = 0;
//   for (let i = 0; i < x.length; i++) {
//     if (x[i] > 100) {
//       return;
//     }
//     sum += x[i];
//   }
//   return sum;
// }

// const result = getsum([1, 2, 3, 102, 4, 5]);
// console.log(result);

function printTriangle(x) {
  for (let i = 1; i <= x; i++) {
    let sum = "";
    for (let j = 1; j <= i; j++) {
      sum += "*";
    }
    console.log(sum);
  }
}

printTriangle(5);
