// const students = [
//   {
//     name: "홍길동",
//     age: 20,
//     gender: "male",
//     hobbies: ["reading", "coding", "exercise"],
//   },
//   {
//     name: "이영희",
//     age: 21,
//     gender: "female",
//     hobbies: ["reading", "coding", "yoga"],
//   },
//   { name: "김철수", age: 22, gender: "male", hobbies: ["reading", "coding"] },
// ];

// // TODO : 남자를 모두 뽑아보세요.
// const students1 = students.filter(function (gen) {
//   return gen.gender == "male";
// });
// console.log(students1);

// // TODO : 취미가 코딩인 사람을 모두 뽑아보세요
// const students2 = students.filter(function (hob) {
//   return hob.hobbies == "coding";
// });

// console.log(`2번문제 정답입니다.`, students2);

// // TODO : 취미가 3개 이상인 사람을 모두 뽑아보세요
// const students3 = students.filter(function (hobnum) {
//   return hobnum.hobbies.length >= 3;
// });

// console.log(students3);

// // TODO : {name, age, gender, hobbies} => {name, hobbyCount} 이름과 취미개수로 이루어진 새로운 배열로!
// // EX : {name: "홍길동", hobbyCount:2}
// const students4 = students.map(function (newarry, idx, arr) {
//   return {
//     name: newarry.name,
//     hobbyCount: newarry.hobbies.length,
//   };
// });

// console.log(students4);

//reduce 실습

const num = [1, 2, 3, 4, 5];

const sumNum = num.reduce(function (acc, number) {
  return acc + number;
}, 0);

const miniSumNum = num.reduce((acc, number) => acc + number, 0);

console.log(sumNum);
console.log(miniSumNum);
