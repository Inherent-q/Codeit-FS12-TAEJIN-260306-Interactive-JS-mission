// 2번 문제

// 여러 학생 관리
const students = [
  { name: "홍길동", korean: 90, english: 85, math: 88 },
  { name: "김철수", korean: 78, english: 92, math: 81 },
  { name: "이영희", korean: 95, english: 89, math: 93 },
];

// TODO: 각 학생의 평균 계산
// TODO: 전체 학생 평균 계산
// TODO: 최고 점수 학생 찾기

let eTotal = 0;
for (let i = 0; i < students.length; i++) {
  eTotal = students[i].korean + students[i].english + students[i].math;
  let eAvg = eTotal / 3;
  console.log(`${students[i].name} : 평균 ${eAvg.toFixed(2)}점`);
}

let Total = 0;
for (let i = 0; i < students.length; i++) {
  Total = Total + students[i].korean + students[i].english + students[i].math;
}
console.log(`전체 평균: ${(Total / 9).toFixed(2)}점`);

// .toFixed(2)는 문자열(String) 반환합니다! 추가 계산 주의!

let highest = 0;
let finalTotal = 0;
for (let i = 0; i < students.length; i++) {
  eTotal = students[i].korean + students[i].english + students[i].math;
  if (eTotal >= highest) {
    finalTotal = eTotal;
  } else {
    finalTotal = highest;
  }
}

if (highest == 0) {
  console.log(
    `최고점수 : ${students[i].name} (${(finalTotal / 3).toFixed(2)})점`,
  );
}

// 최고 점수: 이영희 (92.33점)
