// const a = 1;
// console.log(a)

// const age = 20;

// if (age < 10) {
//   console.log("10살 미만입니다.");
// } else if (age < 20) {
//   console.log("10대입니다.");
// } else {
//   console.log("20대 이상입니다.");
// }

const age = 20;
const hasLicense = true;

if (age >= 18) {
  if (hasLicense === ture) {
    console.log("운전 가능합니다.");
  } else {
    console.log("면허가 필요합니다.");
  }
} else {
  console.log("나이가 부족합니다.");
}
