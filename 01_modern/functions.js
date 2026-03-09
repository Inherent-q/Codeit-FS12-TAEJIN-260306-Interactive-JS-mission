// `functions.js` 파일을 만들고 다음 함수들을 구현하세요:

// **레벨 1: 기본 함수**

// // 1. 이름을 받아서 인사하는 함수 (함수 선언문)
// function greetUser(name) {
//     // TODO: "안녕하세요, [name]님!" 반환
// }

// console.log(greetUser('홍길동')); // 안녕하세요, 홍길동님!

// // 2. 두 숫자 중 큰 수를 반환하는 함수 (함수 표현식)
// const getMax = function(a, b) {
//     // TODO: 큰 수 반환
// };

// console.log(getMax(10, 20)); // 20

// // 3. 숫자가 짝수인지 확인하는 함수
// function isEven(num) {
//     // TODO: 짝수면 true, 홀수면 false
// }

// console.log(isEven(4));  // true
// console.log(isEven(7));  // false

function greetUser(name) {
  console.log("안녕하세요, " + name + "님!");
}

console.log(greetUser("홍길동"));

const getMax = function (a, b) {
  if (a > b) {
    return a;
  } else {
    return b;
  }
};

function isEven(num) {
  if (num % 2 === 0) {
    return true;
  } else {
    return false;
  }
}

console.log(isEven(7));
console.log(getMax(2, 3));

const miniGetMax = (a, b) => (a > b ? a : b);

console.log(miniGetMax(7, 8));

const miniIsEven = (num) => num % 2 === 0;

console.log(miniIsEven(77));
