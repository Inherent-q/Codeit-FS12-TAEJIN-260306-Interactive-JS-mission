// 기분 이모지 매핑 (제공됨 - 수정하지 마세요)

const MOOD_EMOJIS = {
  happy: "😊",
  sad: "😢",
  angry: "😠",
  excited: "🎉",
  confused: "🤔",
  calm: "😌",
};

const diaryForm = document.querySelector("#diary-form");
const titleInput = document.querySelector("#title-input");
const contentInput = document.querySelector("#content-input");
const moodSelect = document.querySelector("#mood-select");
const submitBtn = document.querySelector("#submit-btn");
const diaryList = document.querySelector("#diary-list");
const emptyMessage = document.querySelector("#empty-message");
const statsContainer = document.querySelector("#stats");

let diary = [];
let nextId = 1;
let editingId = null;

// === title, content, mood는 나중에 이 함수를 호출할 때 넣어줄 파라미터인데, 이게 지금 감이 안 잡히니까 헷갈림... Value라고 가정하고 객체를 만들어보자!

function addEntry(title, content, mood) {
  const newEntry = {
    id: nextId,
    date: new Date().toISOString().slice(0, 10),
    title: title,
    content: content,
    mood: mood,
  };
  diary.push(newEntry);
  nextId++;
}

// ======= 화면상 아무일도 일어나지 않음. addEntry 함수를 선언함!

// ======= 마찬가지 entry는 나중에 이 함수가 호출 되었을 때 들어올 파라미터. 어떤 형태일지 감이 안 잡힘.

function renderEntry(entry) {
  const newDiv = document.createElement("div");
  newDiv.className = "entry";
  const newHeader = document.createElement("div");
  newHeader.className = "entry-header";
  const moodSpan = document.createElement("span");
  moodSpan.className = "entry-mood";
  moodSpan.textContent = MOOD_EMOJIS[entry.mood];
  const h3 = document.createElement("h3");
  h3.className = "entry-title";
  h3.textContent = entry.title;
  const dateSpan = document.createElement("span");
  dateSpan.className = "entry-date";
  dateSpan.textContent = entry.date;
  newHeader.appendChild(moodSpan);
  newHeader.appendChild(h3);
  newHeader.appendChild(dateSpan);
  const paragraph = document.createElement("p");
  paragraph.textContent = entry.content;
  const btnArea = document.createElement("div");
  btnArea.className = "entry-actions";
  const editButton = document.createElement("button");
  editButton.className = "edit-btn";
  editButton.textContent = "수정";
  editButton.addEventListener("click", function () {
    fillFormForEdit(entry.id);
  });
  const deleteButton = document.createElement("button");
  deleteButton.className = "delete-btn";
  deleteButton.textContent = "삭제";
  deleteButton.addEventListener("click", function () {
    deleteEntry(entry.id);
  });
  btnArea.appendChild(editButton);
  btnArea.appendChild(deleteButton);
  newDiv.appendChild(newHeader);
  newDiv.appendChild(paragraph);
  newDiv.appendChild(btnArea);
  return newDiv;
}

// ======== '개별일기' 를 어떤 <html> 형식으로 나타낼지 선언함!

// 4-2. 전체 일기 목록 그리기
function renderAllEntries() {
  diaryList.innerHTML = "";
  if (diary.length === 0) {
    emptyMessage.style.display = "block";
  } else {
    emptyMessage.style.display = "none";
  }
  diary.forEach(function (entry) {
    diaryList.appendChild(renderEntry(entry));
  });
}

// ============================================
// Part 5: 일기 수정하기 (Update)
// ============================================

// 5-1. 배열에서 일기 데이터 수정
function updateEntry(id, updates) {
  const entry = diary.find(function (item) {
    return item.id === id;
  });
  if (entry) {
    Object.assign(entry, updates);
  }
}
// 여기서 updates는 엄청 나중에 채워짐.

// 5-2. 수정할 일기를 폼에 채우기
function fillFormForEdit(id) {
  // TODO: id로 일기를 찾아서 폼 입력칸에 기존 값을 채우세요
  //
  // 단계:
  // 1. diary 배열에서 id가 일치하는 항목을 찾으세요
  // 2. 찾은 항목이 없으면 return
  // 3. 폼에 값을 채우세요:
  //    - titleInput.value = 찾은 일기의 title
  //    - contentInput.value = 찾은 일기의 content
  //    - moodSelect.value = 찾은 일기의 mood
  // 4. editingId = id (수정 모드로 전환)
  // 5. submitBtn.textContent = '수정 완료' (버튼 텍스트 변경)
  //
  // 힌트: DOM 요소의 .value 속성에 값을 넣으면 입력칸에 표시됩니다
  const entry = diary.find(function (item) {
    return item.id === id;
  });
  if (entry === undefined) {
    return;
  } else {
    titleInput.value = entry.title;
    contentInput.value = entry.content;
    moodSelect.value = entry.mood;
  }
  editingId = id;
  submitBtn.textContent = "수정 완료";
}

// ============================================
// Part 6: 일기 삭제하기 (Delete)
// ============================================

function deleteEntry(id) {
  // TODO: diary 배열에서 id가 일치하는 일기를 삭제하고 화면을 갱신하세요
  //
  // 단계:
  // 1. 삭제할 일기의 '인덱스'를 찾으세요
  // 2. 인덱스가 유효하면 (-1이 아니면) 배열에서 해당 요소를 제거하세요
  // 3. renderAllEntries()를 호출해서 화면을 갱신하세요
  //
  // 힌트: findIndex()로 인덱스 찾기, splice()로 제거
  const index = diary.findIndex(function (item) {
    return item.id === id;
  });
  if (index !== -1) {
    diary.splice(index, 1);
  }
  renderAllEntries();
}

// ============================================
// Part 7: 이벤트 연결하기
// ============================================

// 7-1. 폼 초기화
function clearForm() {
  // TODO: 폼의 모든 입력값을 초기화하세요
  //
  // 단계:
  titleInput.value = "";
  contentInput.value = "";
  moodSelect.selectedIndex = 0;
  editingId = null;
  submitBtn.textContent = "일기 추가";
}

// 7-2. 폼 제출 처리
function handleSubmit(e) {
  // TODO: 폼이 제출되면 일기를 추가하거나 수정하세요
  //
  // 단계:
  e.preventDefault();
  const title = titleInput.value;
  const content = contentInput.value;
  const mood = moodSelect.value;
  if (editingId) {
    updateEntry(editingId, { title, content, mood });
  } else {
    addEntry(title, content, mood);
  }
  clearForm();
  renderAllEntries();
}

// 7-3. 이벤트 리스너 등록
// TODO: diaryForm에 'submit' 이벤트 리스너를 연결하세요
// 힌트: diaryForm.addEventListener('submit', handleSubmit);
// (Part 1에서 diaryForm을 올바르게 선택해야 동작합니다!)
if (diaryForm) {
  // TODO: 여기에 addEventListener를 작성하세요
  diaryForm.addEventListener("submit", handleSubmit);
}

// ============================================
// Part 8: 일기장 통계 (심화)
// ============================================

// 8-1. 통계 데이터 계산
function getDiaryStats() {
  // TODO: 일기장의 통계 객체를 만들어 반환하세요
  //
  // 반환 형태:
  // {
  //   total: 전체 일기 수,
  //   moods: { happy: 1, sad: 2, ... }  ← 기분별 개수
  // }
  //
  // 단계:
  // 1. total은 diary 배열의 길이
  // 2. moods는 빈 객체 {}로 시작
  // 3. diary를 순회하면서 각 항목의 mood를 키로 사용해 개수를 세세요
  //
  // 힌트: if (moods[mood]) { moods[mood]++ } else { moods[mood] = 1 }
}

// 8-2. 통계를 화면에 그리기
function renderStats() {
  // TODO: getDiaryStats()의 결과를 statsContainer에 표시하세요
  //
  // 표시 예:
  //   전체 일기: 5개
  //   😊 행복: 2개  😢 슬픔: 1개  🎉 신남: 2개
  //
  // 단계:
  // 1. const stats = getDiaryStats()로 통계를 가져오세요
  //    (stats가 없으면 return)
  // 2. statsContainer.innerHTML = ''으로 비우세요
  // 3. '전체 일기: N개' 요소를 만들어 추가하세요
  // 4. stats.moods 객체를 순회하면서 (for...in 또는 Object.entries)
  //    각 기분별 개수를 요소로 만들어 추가하세요
  //    (MOOD_EMOJIS[mood]로 이모지를 가져올 수 있습니다)
  //
  // 힌트: createElement, textContent, appendChild
  // CSS 클래스: 'stats-grid' (컨테이너), 'stat-item' (각 항목), 'stat-total' (전체 개수)
}

// ============================================
// 도전 과제 (다 풀었다면 시도해보세요!)
// ============================================
//
// 1. getEntriesByKeyword(keyword)
//    - 제목이나 내용에 keyword가 포함된 일기를 찾아 반환
//    - 힌트: filter() + includes()
//
// 2. renderAllEntries를 수정해서 특정 mood만 필터링 가능하게 만들기
//    - 예: renderAllEntries('happy') → 행복한 일기만 표시
//    - 힌트: 파라미터로 mood를 받아서, 있으면 filter 적용
//
// 3. 일기 개수를 헤더 제목 옆에 실시간으로 표시하기
//    - 예: "일기 목록 (3)"
//    - 힌트: renderAllEntries 안에서 h2의 textContent 수정
