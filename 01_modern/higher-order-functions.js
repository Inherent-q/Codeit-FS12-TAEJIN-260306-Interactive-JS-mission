// function map(array, transform) {
//   let result = [];
//   for (let i = 0; i < array.length; i++) {
//     result[i] = transform(array[i]);
//   }
//   return result;
// }

// const numbers = [1, 2, 3, 4];
// const doubled = map(numbers, function (n) {
//   return n * 2;
// });

// console.log(doubled);

/// 2번 문제 조건에 맞는 요소만 필터링

function filter(array, test) {
  const result = [];
  for (let i = 0; i < array.length; i++) {
    if (test(array[i])) {
      result.push(array[i]); //여기서 Ai 가 push 하라고 함. 수정사항
    }
  }
  return result;
}

const numbers = [1, 2, 3, 4, 5, 6];
const evens = filter(numbers, function (n) {
  return n % 2 === 0;
});

console.log(evens);

//3번 문제 > 함수 생성 팩토리
//TODO: 문자열 길이를 체크하는 함수 반환

function createValidator(minLength) {
  return function (str) {
    if (str.length >= minLength) {
      return true;
    } else {
      return false;
    }
  };
}

const validate6 = createValidator(6);
const validate10 = createValidator(10);

console.log(validate6("hello")); //false
console.log(validate6("hello1234")); //true

//4번 문제. 함수 조합

//destructuring 을 이용한 Password 뺀 객체를 FE로 보낸다!!!!
