/*
  논문 목록 — 이 파일만 고치면 사이트에 반영됩니다.
  새 논문은 배열 맨 위에 { ... }, 한 블록을 추가하세요. 연도별로 자동 정렬·그룹됩니다.

  필드
    title    : 논문 제목 (필수)
    authors  : 저자 목록. 본인 이름은 ME 에 적은 것과 같게 쓰면 굵게 표시됩니다. 공동 1저자는 이름 뒤에 *.
    venue    : 학회/저널 이름
    year     : 연도 (숫자)
    links    : { 이름: 주소 } 형태. 예: { pdf: "...", code: "...", arXiv: "..." }
    note     : (선택) "To appear", "Best Paper" 같은 강조 문구
*/
const ME = "Minjun Kim";

const PUBLICATIONS = [
  {
    title: "Fast-Forwarding LSM-Tree Dataset Loading for Fast and Realistic Benchmarking",
    authors: ["Donghyun Ko", "Minwoo Ahn", "Minjun Kim", "Dongjoo Shin", "Gaeul Kim", "Euiseong Seo", "Jinkyu Jeong"],
    venue: "Proceedings of the 25th USENIX Conference on File and Storage Technologies (FAST '27), Renton, WA, USA, Feb 23–25, 2027",
    year: 2027,
    links: { conference: "https://www.usenix.org/conference/fast27" },
    note: "To appear",
  },
];
