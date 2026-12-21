// Portfolio 섹션 내용
// - 위에서부터 순서대로 화면에 나옵니다. 순서를 바꾸려면 { } 묶음을 통째로 옮기세요.
// - image: common/img 폴더의 파일 이름. 비워두면('') 안내 문구가 대신 나옵니다.
// - focus: 이미지가 잘릴 때 보일 위치. 0%는 왼쪽, 50%는 가운데, 100%는 오른쪽. 안 적으면 가운데입니다.
// - phone: 휴대폰 모양 안에 들어갈 모바일 화면. 반응형 프로젝트에만 적고, 없으면 그 줄을 지우세요.
// - notice: 이미지가 없을 때 나올 안내 문구. 안 적으면 "이미지 준비 중"이 나옵니다.
// - status: 제목 옆에 붙는 작은 표시. 예: '개발 중'. 필요 없으면 그 줄을 지우세요.
// - work: 맡은 일. 한 줄에 하나씩 적습니다.
// - site, github: 비워두면('') 그 버튼이 나오지 않습니다.
const projects = [
    {
        title: 'AI 그림일기',
        image: 'po_drewary.png',
        focus: '47%',
        phone: 'phone_drewary.png',
        type: '생성형 AI 웹 / 4인 팀 프로젝트',
        period: '2026.12 (4주)',
        stack: 'React, Redux, Tailwind, FastAPI, Supabase, OpenAI API',
        desc: '일기를 쓰면 그림을 그려주고, 한 주의 일기를 만화로 만들어 친구와 나누는 서비스',
        work: [
            '프런트엔드 담당',
            '메인, 로그인, 마이페이지, 일기 쓰기, 친구 추가 등 화면 구현',
            '일기 쓰기 등 API 연결 및 공통 UI 정리',
        ],
        site: 'https://drewary-frontend-ntfw.onrender.com/',
        github: 'https://github.com/yjk1101/drewary',
    },
    {
        title: '따릉이 수요 예측',
        image: 'po_ringring.webp',
        phone: 'phone_ringring.jpg',
        type: 'ML 서빙 웹 / 4인 팀 프로젝트',
        period: '2026.11 (4주)',
        stack: 'Python, pandas, scikit-learn, LightGBM, Optuna, XGBoost, TensorFlow, Streamlit, Folium',
        desc: '따릉이 대여소 60곳의 출퇴근 시간대 대여·반납 수요를 날짜와 날씨에 따라 예측하는 서비스. 자전거나 반납할 자리가 부족할 대여소를 지도로 알려주고, 가까운 대여소 길찾기까지 안내',
        work: [
            'Optuna를 활용한 LightGBM 하이퍼파라미터 튜닝',
        ],
        site: 'https://ringring-kyj.streamlit.app/',
        github: 'https://github.com/yjk1101/ringring',
    },
    {
        title: '영화 예매 사이트',
        image: 'po_movie.webp',
        type: 'SSR 기반 웹 / 4인 팀 프로젝트 (팀장)',
        period: '2026.09 - 2026.10 (4주)',
        stack: 'Python, Flask, JavaScript, Bootstrap, SQLite, Docker',
        desc: '영화 예매·취소와 굿즈 구매, 좋아요·댓글, 공지사항, 문의게시판을 갖춘 영화 예매 서비스',
        work: [
            '메인, 로그인, 마이페이지 화면 구현',
            '공지사항 게시판, 회원탈퇴 기능 구현',
            '팀 전체 화면의 UI 공통화',
        ],
        site: 'https://movie-project-1-0.onrender.com/',
        github: 'https://github.com/moviemoviee/movie',
    },
    {
        title: 'Book Store',
        image: 'po_bookstore.webp',
        type: 'OpenAPI 연동 웹 / 개인 프로젝트',
        period: '2026.08 - 2026.09 (3주)',
        stack: 'HTML, CSS, JavaScript, 카카오 API',
        desc: '카카오 API를 활용한 도서 사이트 구현',
        work: [
            '메인·서브 페이지 화면 전체 구현',
            '탭, 슬라이드, 미리보기 모달 등 인터랙션 구현',
        ],
        site: 'https://yjk1101.github.io/bookstore/',
        github: 'https://github.com/yjk1101/bookstore',
    },
    {
        title: '합동택배',
        image: 'po_04.png',
        type: '상용 서비스 웹 / 회사 프로젝트',
        period: '4주',
        stack: 'HTML, CSS, JavaScript',
        desc: '합동택배 브랜드 사이트',
        work: [
            '퍼블리싱 전체 담당',
            '전체메뉴 및 서브페이지 텍스트 효과 적용',
            '터미널위치 셀렉트 선택 효과 퍼블리싱',
        ],
        site: 'https://hdexp.co.kr/index.do',
        github: '',
    },
    {
        title: '아이콘택배',
        image: 'po_03.png',
        phone: 'phone_icon.jpg',
        type: '상용 서비스 웹 / 회사 프로젝트',
        period: '4주',
        stack: 'HTML, CSS, JavaScript',
        desc: '골프 용품 택배 예약 서비스',
        work: [
            '퍼블리싱 전체 담당',
            '로그인, 회원가입, 접수 폼 퍼블리싱',
            '메인페이지 스크롤시 페이드업 효과 작업',
        ],
        site: 'https://1con.co.kr/',
        github: '',
    },
    {
        title: '경동택배',
        image: 'po_02.png',
        phone: 'phone_kdexp.jpg',
        type: '상용 서비스 웹 / 회사 프로젝트',
        period: '4주',
        stack: 'HTML, CSS, JavaScript',
        desc: '경동택배 브랜드 사이트',
        work: [
            '퍼블리싱 전체 담당',
            '연혁, CI소개 스크롤 애니메이션 효과 작업',
            '슬라이드, 탭, 모달창 등 퍼블리싱',
        ],
        site: 'https://kdexp.com/index.do',
        github: '',
    },
    {
        title: '한동대도서관',
        image: 'po_handong.jpg',
        phone: 'phone_handong.jpg',
        type: '상용 서비스 웹 / 회사 프로젝트',
        period: '2주',
        stack: 'HTML, CSS, JavaScript',
        desc: '한동대 도서관 사이트',
        work: [
            '메인 페이지 담당',
            '다양한 마우스오버 이펙트 효과 적용',
            '모바일 아이콘메뉴 더보기시 리스트로 변화',
        ],
        site: 'https://library.handong.edu/',
        github: '',
    },
];


// 아래는 화면을 만드는 코드입니다. 내용만 바꿀 때는 건드리지 않아도 됩니다.
// script.js보다 먼저 실행되어야 스크롤 효과가 적용됩니다.
$(function(){

    const row = (name, value) => `
        <li>
            <dl>
                <dt>${name}</dt>
                <dd>${value}</dd>
            </dl>
        </li>`;

    const button = (name, url) => url ? `<a href="${url}" target="_blank" rel="noopener" class="link">${name}</a>` : '';

    const slide = (item) => {
        const image = item.image
            ? `<img src="common/img/${item.image}" alt=""${item.focus ? ` style="object-position:${item.focus} 50%"` : ''}>`
            : `<div class="port_empty">${item.notice || '이미지 준비 중'}</div>`;
        const phone = item.phone ? `<div class="port_phone"><img src="common/img/${item.phone}" alt=""></div>` : '';
        const work = `<ul>${item.work.map(text => `<li>${text}</li>`).join('')}</ul>`;

        return `
            <div class="port_slide detail">
                <div class="inner">
                    <div class="port_left"><div class="port_frame">${image}</div>${phone}</div>
                    <div class="port_right">
                        <div class="port_info_box">
                            <h4 class="port_info_tit">${item.title}${item.status ? ` <span class="port_status">${item.status}</span>` : ''}</h4>
                            <ul class="port_info">
                                ${row('유형', item.type)}
                                ${row('제작기간', item.period)}
                                ${row('사용기술', item.stack)}
                                ${row('설명', item.desc)}
                                ${row('맡은 일', work)}
                            </ul>
                            <div class="links">
                                ${button('바로가기', item.site)}
                                ${button('GitHub', item.github)}
                            </div>
                        </div>
                        <div class="port_img"><div class="port_frame">${image}</div>${phone}</div>
                    </div>
                </div>
            </div>`;
    };

    $('.port_slide_wrapper').html(projects.map(slide).join(''));

});
