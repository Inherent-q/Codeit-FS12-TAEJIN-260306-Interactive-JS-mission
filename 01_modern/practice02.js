//callback 함수의 인자로 사용되는 함수

const foo = function (func1) {
  console.log("함수가 실행됩니다.");
  func1();
};

const a = function () {
  console.log("햐");
};

foo(a);
