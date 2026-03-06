// =============================================
// Phase 1: DOM 선택 + 내용 변경
// =============================================

// 미션 ① app-title 텍스트 바꾸기
// 힌트: document.getElementById('app-title')로 선택 후 .textContent 사용
// 여기에 코드를 작성하세요 ↓

const titleChange =  document.getElementById('app-title')

titleChange.textContent = '나만의 TODO 앱'

// 미션 ② app-subtitle 텍스트 바꾸기

const subTitleChange = document.getElementById('app-subtitle')

subTitleChange.textContent = '시간은 유일한 자원, 꼭 해야만할 이유를 찾아라!'

// 미션 ③ remaining-count 숫자를 3으로 바꾸기

const changeCount = document.getElementById('remaining-count')

changeCount.textContent = 3

// 미션 ④ todo-list 요소를 콘솔에 출력하기
// 힌트: console.log()를 사용하세요

//제가 따로 해보는 공간
const list = document.querySelectorAll('.todo-item span')
console.log(list);
console.log(list.forEach(span => console.log(span.textContent)))
// 여기까지


const mission4List = document.getElementById('todo-list')
console.log(mission4List);