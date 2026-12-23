# URGenie : 포트폴리오

디자인을 이해하고 꼼꼼하게 구현하는 프론트엔드 개발자 김유진의 포트폴리오 사이트입니다.
소개, 기술, 경력과 교육, 프로젝트 8개를 한 페이지에 담았습니다.

## 사용 기술

| 구분 | 내용 |
|---|---|
| 마크업, 스타일 | HTML, CSS (CSS 변수, Flexbox, 미디어 쿼리) |
| 스크립트 | JavaScript, jQuery |
| 애니메이션 | GSAP, ScrollTrigger, Splitting.js |
| 폰트 | Pretendard, Jua |

## 화면 구성

| 섹션 | 내용 |
|---|---|
| 메인 | 소개 문구와 대표 프로젝트 화면 |
| About | 일하는 태도와 관련 경험 |
| Skills | 사용할 수 있는 기술 |
| Experience | 경력과 교육 이력 |
| Projects | 프로젝트별 유형, 기간, 사용 기술, 설명, 맡은 일, 링크 |

## 주요 구현

- **스크롤 효과**: Skills의 선이 스크롤을 따라 채워지고, 각 섹션의 제목과 내용이 차례로 나타납니다.
- **프로젝트 슬라이드**: PC에서는 화면을 고정한 채 스크롤로 프로젝트를 넘깁니다. 위쪽의 점을 누르면 원하는 프로젝트로 바로 이동합니다.
- **반응형**: PC, 태블릿(1024px 이하), 모바일(767px 이하)에 맞춰 배치가 바뀝니다. 태블릿과 모바일에서는 슬라이드 대신 프로젝트가 세로로 이어집니다.
- **헤더**: 아래로 스크롤하면 숨고, 위로 스크롤하면 다시 나타납니다.
- **접근성**: 기기에서 "동작 줄이기"를 켠 사용자에게는 스크롤 애니메이션을 실행하지 않습니다.
- **내용과 화면 분리**: 프로젝트 내용을 `projects.js`에 데이터로 모아, HTML을 고치지 않고 추가하거나 순서를 바꿀 수 있습니다.

## 프로젝트

| 프로젝트 | 유형 | 링크 |
|---|---|---|
| AI 그림일기 | 생성형 AI 웹, 4인 팀 | [사이트](https://drewary-frontend-ntfw.onrender.com/) / [GitHub](https://github.com/yjk1101/drewary) |
| 따릉이 수요 예측 | ML 서빙 웹, 4인 팀 | [사이트](https://ringring-kyj.streamlit.app/) / [GitHub](https://github.com/yjk1101/ringring) |
| 영화 예매 사이트 | SSR 기반 웹, 4인 팀 (팀장) | [사이트](https://movie-project-1-0.onrender.com/) / [GitHub](https://github.com/moviemoviee/movie) |
| Book Store | OpenAPI 연동 웹, 개인 | [사이트](https://yjk1101.github.io/bookstore/) / [GitHub](https://github.com/yjk1101/bookstore) |
| 합동택배 | 상용 서비스 웹, 회사 | [사이트](https://hdexp.co.kr/index.do) |
| 아이콘택배 | 상용 서비스 웹, 회사 | [사이트](https://1con.co.kr/) |
| 경동택배 | 상용 서비스 웹, 회사 | [사이트](https://kdexp.com/index.do) |
| 한동대도서관 | 상용 서비스 웹, 회사 | [사이트](https://library.handong.edu/) |

## 폴더 구조

```
portfolio_renewal
├── index.html
└── common
    ├── css
    │   ├── reset.css
    │   └── style.css
    ├── img
    └── js
        ├── projects.js      프로젝트 내용
        ├── script.js        스크롤 효과와 슬라이드
        ├── jquery-1.11.0.min.js
        └── splitting.min.js
```

## 실행 방법

설치 없이 `index.html`을 브라우저로 열면 됩니다. GSAP과 폰트를 외부에서 불러오므로 인터넷 연결이 필요합니다.

## 프로젝트 추가하기

`common/js/projects.js`의 목록에 아래 형식으로 추가하면 화면에 나타납니다. 위에 있는 항목부터 순서대로 나옵니다.

```js
{
    title: '프로젝트 이름',
    image: '이미지 파일 이름',       // common/img 폴더에 넣습니다
    phone: '모바일 화면 파일 이름',  // 반응형일 때만 적습니다
    type: '정적 웹 / 개인 프로젝트',
    period: '2026.12 (4주)',
    stack: 'HTML, CSS, JavaScript',
    desc: '프로젝트 설명',
    work: ['맡은 일'],
    site: '',                        // 비워두면 버튼이 나오지 않습니다
    github: '',
},
```
