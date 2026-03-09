// 학생 이름 배열
const names = ["홍길동", "김철수", "이영희"];

// 점수 배열
const scores = [85, 90, 78];

// TODO: 각 학생의 이름과 점수 출력
// 홍길동: 85점
// 김철수: 90점
// 이영희: 78점

// TODO: 평균 점수 계산

for (let i = 0; i < names.length; i++) {
  console.log(`${names[i]}: ${scores[i]}점`);
}

let sum = 0;
for (let i = 0; i < scores.length; i++) {
  sum = sum + scores[i];
}
console.log(sum / 3);

console.log(names.length);

// 문제 1번

// 학생 객체
const student = {
  name: "홍길동",
  korean: 90,
  english: 85,
  math: 88,
};

// TODO: 총점 계산
// TODO: 평균 계산
// TODO: 결과 출력

let total = student.korean + student.english + student.math;
console.log(total);
console.log(total / 3);
