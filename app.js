const topbar = document.getElementById("topbar");
const mainNav = document.getElementById("main-nav");
const topbarProfile = document.getElementById("topbar-profile");
const contentArea = document.getElementById("content-area");
const contentHeader = document.getElementById("content-header");
const screenKicker = document.getElementById("screen-kicker");
const screenTitle = document.getElementById("screen-title");
const screenCopy = document.getElementById("screen-copy");
const contentActions = document.getElementById("content-actions");
const screenRoot = document.getElementById("screen-root");

const state = {
  mode: "public",
  screen: "landing",
  role: "casting",
  userName: "유지인님",
};

const castingScreens = {
  discover: {
    kicker: "인재 찾기",
    title: "지금 검토할 만한 배우",
    copy: "현재 진행 중인 프로젝트와 잘 맞는 배우를 빠르게 검토합니다.",
    actions: ["보관함 보기", "새 공고 등록"],
    render: () => `
      <section class="screen-grid cols-2">
        <article class="screen-panel">
          <p class="panel-title">진행 중인 프로젝트</p>
          <p class="panel-copy">프로젝트 기준으로 바로 인재 탐색을 시작합니다.</p>
          <div class="list-stack">
            <div class="input-row">브랜드 광고 모델 모집</div>
            <div class="input-row">웹드라마 조연 캐스팅</div>
            <div class="input-row">숏폼 콘텐츠 주연 모집</div>
          </div>
        </article>
        <aside class="compact-panel">
          <p class="compact-label">보관함</p>
          <div class="compact-list">
            <div class="compact-item"><span>저장한 배우</span><strong>12</strong></div>
            <div class="compact-item"><span>최근 추가</span><strong>김배우</strong></div>
            <div class="compact-item"><span>리스트</span><strong>브랜드 / 드라마</strong></div>
          </div>
        </aside>
      </section>
      <section class="talent-card-grid">
        <article class="talent-profile-card">
          <div class="talent-photo"></div>
          <div class="talent-body">
            <div class="person-head">
              <strong>김배우</strong>
              <span class="badge casting">추천</span>
            </div>
            <p class="meta">여성 · 20대 · 드라마 / 액션</p>
            <p class="meta">최근 숏폼 드라마 2편 출연</p>
            <div class="chip-row">
              <button class="table-action">프로필 보기</button>
              <button class="bookmark-btn" type="button" aria-label="보관">☆</button>
            </div>
          </div>
        </article>
        <article class="talent-profile-card">
          <div class="talent-photo mint"></div>
          <div class="talent-body">
            <div class="person-head">
              <strong>이연기</strong>
              <span class="badge casting">신규</span>
            </div>
            <p class="meta">남성 · 30대 · 광고 / 뮤지컬</p>
            <p class="meta">포트폴리오 업데이트 완료</p>
            <div class="chip-row">
              <button class="table-action">프로필 보기</button>
              <button class="bookmark-btn active" type="button" aria-label="보관됨">★</button>
            </div>
          </div>
        </article>
      </section>
    `,
  },
  talents: {
    kicker: "배우 탐색",
    title: "프로필 카드 중심 배우 탐색",
    copy: "프로필 사진과 핵심 정보가 먼저 보이는 카드형 UI로 비교합니다.",
    actions: ["보관 리스트", "정렬"],
    render: () => `
      <section class="screen-grid cols-2">
        <article class="screen-panel">
          <p class="panel-title">검색 / 필터</p>
          <div class="search-bar">배우명, 작품명, 키워드 검색 <span>찾기</span></div>
          <div class="chip-row">
            <button class="chip-btn">드라마</button>
            <button class="chip-btn">광고</button>
            <button class="chip-btn">20대</button>
            <button class="chip-btn">서울</button>
          </div>
        </article>
        <aside class="compact-panel">
          <p class="compact-label">저장 상태</p>
          <div class="compact-list">
            <div class="compact-item"><span>보기 방식</span><strong>카드형</strong></div>
            <div class="compact-item"><span>정렬</span><strong>최근순</strong></div>
            <div class="compact-item"><span>보관한 배우</span><strong>5</strong></div>
          </div>
        </aside>
      </section>
      <section class="talent-card-grid">
        <article class="talent-profile-card">
          <div class="talent-photo"></div>
          <div class="talent-body">
            <div class="person-head">
              <strong>박모델</strong>
              <span class="badge casting">체크됨</span>
            </div>
            <p class="meta">여성 · 20대 · 패션 / 뷰티</p>
            <p class="meta">광고 포트폴리오 12장 · 서울 활동</p>
            <div class="chip-row">
              <button class="table-action">프로필 보기</button>
              <button class="bookmark-btn active" type="button" aria-label="보관됨">★</button>
            </div>
          </div>
        </article>
        <article class="talent-profile-card">
          <div class="talent-photo mint"></div>
          <div class="talent-body">
            <div class="person-head">
              <strong>정연기</strong>
              <span class="badge casting">검토중</span>
            </div>
            <p class="meta">남성 · 30대 · 드라마 / 스릴러</p>
            <p class="meta">최근 주연 경험 있음 · 액션 가능</p>
            <div class="chip-row">
              <button class="table-action">프로필 보기</button>
              <button class="bookmark-btn" type="button" aria-label="보관">☆</button>
            </div>
          </div>
        </article>
        <article class="talent-profile-card">
          <div class="talent-photo dark"></div>
          <div class="talent-body">
            <div class="person-head">
              <strong>김배우</strong>
              <span class="badge casting">추천</span>
            </div>
            <p class="meta">여성 · 20대 · 드라마 / 액션</p>
            <p class="meta">포트폴리오 업데이트 완료</p>
            <div class="chip-row">
              <button class="table-action">프로필 보기</button>
              <button class="bookmark-btn active" type="button" aria-label="보관됨">★</button>
            </div>
          </div>
        </article>
      </section>
    `,
  },
  jobs: {
    kicker: "공고 관리",
    title: "지원자 현황을 한눈에 관리",
    copy: "지원자 상태를 바꾸고, 메시지 기록과 함께 다음 액션까지 바로 이어서 관리합니다.",
    actions: ["새 공고 등록", "지원자 메시지"],
    render: () => `
      <section class="screen-grid cols-2">
        <article class="screen-panel">
          <p class="panel-title">공고 목록</p>
          <div class="list-stack">
            <div class="job-row">브랜드 광고 모델 모집</div>
            <div class="job-row">웹드라마 조연 캐스팅</div>
            <div class="job-row">숏폼 콘텐츠 주연 모집</div>
          </div>
        </article>
        <aside class="compact-panel">
          <p class="compact-label">요약 상태</p>
          <div class="compact-list">
            <div class="compact-item"><span>지원자</span><strong>18</strong></div>
            <div class="compact-item"><span>체크</span><strong>5</strong></div>
            <div class="compact-item"><span>합격</span><strong>2</strong></div>
          </div>
        </aside>
      </section>
      <section class="jobs-table-wrap">
        <table class="jobs-table">
          <thead>
            <tr>
              <th>이름</th>
              <th>지원 사유</th>
              <th>진행 상태</th>
              <th>최근 메시지</th>
              <th>프로필</th>
              <th>관리</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>박배우</td>
              <td>브랜드 톤과 이미지가 잘 맞고 광고 경험이 많음</td>
              <td><span class="badge casting">검토중</span></td>
              <td>포트폴리오 확인 후 미팅 제안 예정</td>
              <td><a href="#">프로필 보기</a></td>
              <td>
                <div class="table-inline-actions">
                  <button class="table-action primary" data-screen="messages">메시지</button>
                  <button class="table-action">체크</button>
                </div>
              </td>
            </tr>
            <tr>
              <td>정연기</td>
              <td>최근 주연 경험이 있고 액션 장면 대응 가능</td>
              <td><span class="badge pass">합격</span></td>
              <td>오디션 일정 전달 완료</td>
              <td><a href="#">프로필 보기</a></td>
              <td>
                <div class="table-inline-actions">
                  <button class="table-action primary" data-screen="messages">메시지</button>
                  <button class="table-action">일정 확인</button>
                </div>
              </td>
            </tr>
            <tr>
              <td>김모델</td>
              <td>포트폴리오 퀄리티가 높아 추가 검토 필요</td>
              <td><span class="badge wait">대기</span></td>
              <td>추가 자료 요청 전</td>
              <td><a href="#">프로필 보기</a></td>
              <td>
                <div class="table-inline-actions">
                  <button class="table-action primary" data-screen="messages">메시지</button>
                  <button class="table-action">보류</button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </section>
    `,
  },
  profile: {
    kicker: "프로필 관리",
    title: "계정 관리와 회사 프로필",
    copy: "계정 설정, 회사 정보, 메시지와 알림 관리를 한곳에서 정리합니다.",
    actions: ["프로필 수정", "계정 관리"],
    render: () => `
      <section class="screen-grid cols-2">
        <article class="screen-panel">
          <p class="panel-title">회사 프로필</p>
          <div class="list-stack">
            <div class="profile-line">회사명 / 담당자명</div>
            <div class="profile-line">사업자 정보 / 연락처</div>
            <div class="profile-line">진행 중 공고 / 최근 프로젝트</div>
            <div class="profile-line">캐스팅 소개 / 선호 인재</div>
          </div>
        </article>
        <aside class="compact-panel">
          <p class="compact-label">계정 관리</p>
          <div class="compact-list">
            <div class="compact-item"><span>이름</span><strong>${state.userName}</strong></div>
            <div class="compact-item"><span>계정</span><strong>캐스팅</strong></div>
            <div class="compact-item"><span>상태</span><strong>정상</strong></div>
          </div>
          <div class="list-stack compact-links">
            <button class="setting-row" data-screen="messages">메시지</button>
            <button class="setting-row" data-screen="settings">설정</button>
            <button class="setting-row">알림 관리</button>
          </div>
        </aside>
      </section>
      <section class="screen-panel">
        <p class="panel-title">프로젝트 이력</p>
        <div class="portfolio-gallery">
          <div>
            <div class="portfolio-thumb alt"></div>
            <p class="portfolio-caption">프로젝트 썸네일</p>
          </div>
          <div>
            <div class="portfolio-thumb dark"></div>
            <p class="portfolio-caption">현장 스틸</p>
          </div>
          <div>
            <div class="portfolio-thumb"></div>
            <p class="portfolio-caption">메인 비주얼</p>
          </div>
        </div>
      </section>
    `,
  },
  messages: {
    kicker: "메시지",
    title: "지원자 메시지와 진행 관리",
    copy: "대화 안에서 현재 상태를 확인하고, 지원자 관리 흐름으로 바로 이어집니다.",
    actions: ["새 대화", "지원자 목록 보기"],
    render: () => `
      <section class="message-layout">
        <div class="chat-list">
          <div class="chat-room active">
            <div class="chat-room-head">
              <strong>박배우</strong>
              <span class="badge casting">검토중</span>
            </div>
            <p class="meta">브랜드 광고 모델 모집 · 방금 전</p>
          </div>
          <div class="chat-room">
            <div class="chat-room-head">
              <strong>정연기</strong>
              <span class="badge pass">합격</span>
            </div>
            <p class="meta">웹드라마 조연 캐스팅 · 2시간 전</p>
          </div>
          <div class="chat-room">
            <div class="chat-room-head">
              <strong>김모델</strong>
              <span class="badge wait">대기</span>
            </div>
            <p class="meta">숏폼 콘텐츠 주연 모집 · 어제</p>
          </div>
        </div>
        <div class="chat-window">
          <div class="bubble left">포트폴리오 확인했습니다.</div>
          <div class="bubble right">감사합니다. 추가 자료도 전달드릴게요.</div>
          <div class="bubble left">가능하시면 이번 주 안으로 미팅 일정 조율하고 싶습니다.</div>
          <div class="message-input">메시지를 입력하세요</div>
        </div>
        <aside class="screen-panel applicant-side-panel">
          <p class="panel-title">지원자 관리</p>
          <div class="list-stack">
            <div class="profile-line">이름 · 박배우</div>
            <div class="profile-line">현재 상태 · 검토중</div>
            <div class="profile-line">최근 액션 · 포트폴리오 확인 완료</div>
            <div class="profile-line">다음 액션 · 미팅 제안 보내기</div>
          </div>
          <div class="chip-row">
            <button class="table-action primary">상태 변경</button>
            <button class="table-action" data-screen="jobs">지원자 목록</button>
          </div>
        </aside>
      </section>
    `,
  },
  settings: {
    kicker: "계정 관리",
    title: "계정 / 알림 관리",
    copy: "로그인한 계정의 기본 설정과 알림을 관리합니다.",
    actions: ["저장"],
    render: () => `
      <section class="screen-grid cols-2">
        <article class="screen-panel">
          <p class="panel-title">계정 관리</p>
          <div class="setting-list">
            <div class="setting-row">계정 정보 수정</div>
            <div class="setting-row">비밀번호 변경</div>
            <div class="setting-row">알림 설정</div>
            <div class="setting-row">로그아웃</div>
          </div>
        </article>
        <article class="screen-panel">
          <p class="panel-title">알림</p>
          <div class="setting-list">
            <div class="setting-row">지원 결과 알림</div>
            <div class="setting-row">새 메시지 알림</div>
            <div class="setting-row">마케팅 알림 수신</div>
          </div>
        </article>
      </section>
    `,
  },
};

const actorScreens = {
  discover: {
    kicker: "둘러보기",
    title: "지금 지원할 만한 오디션",
    copy: "배우 계정에서 바로 확인할 수 있는 추천 공고와 저장한 오디션을 보여줍니다.",
    actions: ["저장한 공고", "포트폴리오"],
    render: () => `
      <section class="screen-grid cols-2">
        <article class="screen-panel">
          <p class="panel-title">추천 오디션</p>
          <p class="panel-copy">내 프로필에 맞는 공고를 우선 보여줍니다.</p>
          <div class="list-stack">
            <div class="input-row">뷰티 브랜드 광고 모델</div>
            <div class="input-row">웹드라마 주연 오디션</div>
            <div class="input-row">숏폼 콘텐츠 출연자 모집</div>
          </div>
        </article>
        <aside class="compact-panel">
          <p class="compact-label">지원 현황</p>
          <div class="compact-list">
            <div class="compact-item"><span>지원 완료</span><strong>6</strong></div>
            <div class="compact-item"><span>검토중</span><strong>2</strong></div>
            <div class="compact-item"><span>메시지</span><strong>4</strong></div>
          </div>
        </aside>
      </section>
      <section class="talent-card-grid">
        <article class="talent-profile-card">
          <div class="talent-photo"></div>
          <div class="talent-body">
            <div class="person-head">
              <strong>뷰티 브랜드 광고 모델</strong>
              <span class="badge actor">추천</span>
            </div>
            <p class="meta">20대 여성 · 촬영 5월 2주차</p>
            <p class="meta">밝고 세련된 분위기의 모델 선호</p>
            <div class="chip-row">
              <button class="table-action">공고 보기</button>
              <button class="bookmark-btn active" type="button" aria-label="저장됨">★</button>
            </div>
          </div>
        </article>
        <article class="talent-profile-card">
          <div class="talent-photo mint"></div>
          <div class="talent-body">
            <div class="person-head">
              <strong>웹드라마 주연 오디션</strong>
              <span class="badge actor">신규</span>
            </div>
            <p class="meta">20대 후반 ~ 30대 초반 · 감정 연기 중심</p>
            <p class="meta">포트폴리오와 자기소개 영상 제출</p>
            <div class="chip-row">
              <button class="table-action">공고 보기</button>
              <button class="bookmark-btn" type="button" aria-label="저장">☆</button>
            </div>
          </div>
        </article>
      </section>
    `,
  },
  talents: {
    kicker: "오디션 탐색",
    title: "공고 카드 중심 탐색",
    copy: "조건에 맞는 오디션을 빠르게 찾고 저장할 수 있습니다.",
    actions: ["필터", "저장한 공고"],
    render: () => `
      <section class="screen-grid cols-2">
        <article class="screen-panel">
          <p class="panel-title">검색 / 필터</p>
          <div class="search-bar">브랜드, 장르, 지역, 키워드 검색 <span>찾기</span></div>
          <div class="chip-row">
            <button class="chip-btn">광고</button>
            <button class="chip-btn">드라마</button>
            <button class="chip-btn">서울</button>
            <button class="chip-btn">여성</button>
          </div>
        </article>
        <aside class="compact-panel">
          <p class="compact-label">탐색 상태</p>
          <div class="compact-list">
            <div class="compact-item"><span>저장한 공고</span><strong>7</strong></div>
            <div class="compact-item"><span>최근 지원</span><strong>2</strong></div>
            <div class="compact-item"><span>정렬</span><strong>마감 임박순</strong></div>
          </div>
        </aside>
      </section>
      <section class="talent-card-grid">
        <article class="talent-profile-card">
          <div class="talent-photo dark"></div>
          <div class="talent-body">
            <div class="person-head">
              <strong>라이프스타일 브랜드 광고</strong>
              <span class="badge actor">저장됨</span>
            </div>
            <p class="meta">촬영 5월 말 · 서울</p>
            <p class="meta">자연스러운 연기 / 뷰티컷 경험 우대</p>
            <div class="chip-row">
              <button class="table-action">공고 보기</button>
              <button class="bookmark-btn active" type="button" aria-label="저장됨">★</button>
            </div>
          </div>
        </article>
        <article class="talent-profile-card">
          <div class="talent-photo"></div>
          <div class="talent-body">
            <div class="person-head">
              <strong>숏폼 콘텐츠 출연자</strong>
              <span class="badge actor">추천</span>
            </div>
            <p class="meta">20대 · 자유 연기 영상 우대</p>
            <p class="meta">지원 마감까지 3일 남음</p>
            <div class="chip-row">
              <button class="table-action">공고 보기</button>
              <button class="bookmark-btn" type="button" aria-label="저장">☆</button>
            </div>
          </div>
        </article>
      </section>
    `,
  },
  jobs: {
    kicker: "지원 관리",
    title: "내 지원 현황을 한눈에 보기",
    copy: "지원한 공고의 상태와 최근 메시지를 확인하고 다음 액션을 준비합니다.",
    actions: ["포트폴리오 업데이트", "메시지 보기"],
    render: () => `
      <section class="jobs-table-wrap">
        <table class="jobs-table">
          <thead>
            <tr>
              <th>공고명</th>
              <th>지원 메모</th>
              <th>상태</th>
              <th>최근 메시지</th>
              <th>상세</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>뷰티 브랜드 광고 모델</td>
              <td>뷰티 촬영 경험 강조해서 지원</td>
              <td><span class="badge casting">검토중</span></td>
              <td>포트폴리오 확인 후 회신 예정</td>
              <td><a href="#">공고 보기</a></td>
            </tr>
            <tr>
              <td>웹드라마 주연 오디션</td>
              <td>감정 연기 영상 포함 제출</td>
              <td><span class="badge wait">대기</span></td>
              <td>새 메시지 없음</td>
              <td><a href="#">공고 보기</a></td>
            </tr>
            <tr>
              <td>숏폼 콘텐츠 출연자</td>
              <td>자기소개 영상과 SNS 링크 첨부</td>
              <td><span class="badge pass">미팅 제안</span></td>
              <td>미팅 일정 조율 요청</td>
              <td><a href="#">공고 보기</a></td>
            </tr>
          </tbody>
        </table>
      </section>
    `,
  },
  profile: {
    kicker: "프로필",
    title: "배우 프로필과 포트폴리오",
    copy: "기본 정보, 포트폴리오, 메시지와 설정을 한곳에서 관리합니다.",
    actions: ["프로필 수정", "일정 관리"],
    render: () => `
      <section class="screen-grid cols-2">
        <article class="screen-panel">
          <p class="panel-title">내 프로필</p>
          <div class="list-stack">
            <div class="profile-line">${state.userName}</div>
            <div class="profile-line">20대 · 서울 · 드라마 / 광고</div>
            <div class="profile-line">키 / 특기 / 활동 지역</div>
            <div class="profile-line">자기소개 / 대표 경력</div>
          </div>
        </article>
        <aside class="compact-panel">
          <p class="compact-label">바로가기</p>
          <div class="compact-list">
            <div class="compact-item"><span>메시지</span><strong>4</strong></div>
            <div class="compact-item"><span>지원 현황</span><strong>6</strong></div>
            <div class="compact-item"><span>포트폴리오</span><strong>12장</strong></div>
          </div>
          <div class="list-stack compact-links">
            <button class="setting-row" data-screen="messages">메시지</button>
            <button class="setting-row" data-screen="settings">설정</button>
            <button class="setting-row">포트폴리오 관리</button>
          </div>
        </aside>
      </section>
      <section class="screen-panel">
        <p class="panel-title">포트폴리오</p>
        <div class="portfolio-gallery">
          <div>
            <div class="portfolio-thumb alt"></div>
            <p class="portfolio-caption">광고 스틸</p>
          </div>
          <div>
            <div class="portfolio-thumb dark"></div>
            <p class="portfolio-caption">프로필 사진</p>
          </div>
          <div>
            <div class="portfolio-thumb"></div>
            <p class="portfolio-caption">출연 장면</p>
          </div>
        </div>
      </section>
    `,
  },
  messages: {
    kicker: "메시지",
    title: "캐스팅과 나눈 메시지",
    copy: "지원한 공고와 연결된 대화를 확인하고 바로 답장할 수 있습니다.",
    actions: ["새 문의"],
    render: () => `
      <section class="message-layout actor-message-layout">
        <div class="chat-list">
          <div class="chat-room active">
            <div class="chat-room-head">
              <strong>브랜드 광고 캐스팅</strong>
              <span class="badge casting">검토중</span>
            </div>
            <p class="meta">포트폴리오 잘 받았습니다 · 방금 전</p>
          </div>
          <div class="chat-room">
            <div class="chat-room-head">
              <strong>웹드라마 제작팀</strong>
              <span class="badge wait">대기</span>
            </div>
            <p class="meta">답변 대기 중 · 어제</p>
          </div>
        </div>
        <div class="chat-window">
          <div class="bubble left">포트폴리오 확인했습니다.</div>
          <div class="bubble right">감사합니다. 추가 자료도 바로 전달드릴 수 있어요.</div>
          <div class="message-input">메시지를 입력하세요</div>
        </div>
      </section>
    `,
  },
  settings: {
    kicker: "설정",
    title: "계정 / 알림 설정",
    copy: "배우 계정의 기본 설정과 알림을 관리합니다.",
    actions: ["저장"],
    render: () => `
      <section class="screen-grid cols-2">
        <article class="screen-panel">
          <p class="panel-title">계정 설정</p>
          <div class="setting-list">
            <div class="setting-row">기본 정보 수정</div>
            <div class="setting-row">비밀번호 변경</div>
            <div class="setting-row">포트폴리오 공개 범위</div>
            <div class="setting-row">로그아웃</div>
          </div>
        </article>
        <article class="screen-panel">
          <p class="panel-title">알림</p>
          <div class="setting-list">
            <div class="setting-row">지원 결과 알림</div>
            <div class="setting-row">새 메시지 알림</div>
            <div class="setting-row">추천 공고 알림</div>
          </div>
        </article>
      </section>
    `,
  },
};

function getCurrentScreens() {
  return state.role === "actor" ? actorScreens : castingScreens;
}

function renderPublicTopbar() {
  topbar.style.display = "none";
}

function renderPrivateTopbar() {
  topbar.style.display = "grid";
  const navLabels =
    state.role === "actor"
      ? {
          discover: "둘러보기",
          talents: "오디션 탐색",
          jobs: "지원 관리",
          profile: "프로필",
        }
      : {
          discover: "인재 찾기",
          talents: "배우 탐색",
          jobs: "공고 관리",
          profile: "프로필 관리",
        };

  mainNav.innerHTML = `
    <button class="nav-btn ${state.screen === "discover" ? "active" : ""}" data-screen="discover">${navLabels.discover}</button>
    <button class="nav-btn ${state.screen === "talents" ? "active" : ""}" data-screen="talents">${navLabels.talents}</button>
    <button class="nav-btn ${state.screen === "jobs" ? "active" : ""}" data-screen="jobs">${navLabels.jobs}</button>
    <button class="nav-btn ${state.screen === "profile" ? "active" : ""}" data-screen="profile">${navLabels.profile}</button>
  `;
  topbarProfile.innerHTML = `
    <button class="topbar-profile-card profile-trigger" data-screen="profile">
      <div class="profile-badge ${state.role === "actor" ? "actor" : "casting"}">${state.role === "actor" ? "배우" : "캐스"}</div>
      <div class="profile-text">
        <strong>${state.userName}</strong>
        <span>${state.role === "actor" ? "배우 계정" : "캐스팅 계정"}</span>
      </div>
    </button>
  `;
}

function renderPublicScreen() {
  contentArea.classList.add("public-content");
  contentHeader.style.display = "none";

  if (state.screen === "landing") {
    screenRoot.innerHTML = `
      <section class="landing-shell">
        <div class="landing-topbar">
          <div class="brand">
            <div class="brand-mark">C</div>
            <div>
              <p class="brand-name">Cast-In</p>
              <p class="brand-sub">배우와 캐스팅을 연결하다</p>
            </div>
          </div>
          <div class="landing-top-actions">
            <button class="landing-mini-btn" data-screen="login">로그인</button>
            <button class="landing-mini-btn primary" data-screen="signup">회원가입</button>
          </div>
        </div>
        <div class="landing-hero">
          <div class="landing-copy-block">
            <p class="landing-logo">Cast-In</p>
            <h2 class="landing-title">배우와 캐스팅이<br />더 자연스럽게 만나는 곳</h2>
            <p class="screen-copy landing-copy-text">배우 프로필 탐색부터 공고 등록, 지원자 관리와 메시지까지 한 번에 이어집니다.</p>
            <div class="landing-actions">
              <button class="landing-btn primary" data-screen="login">로그인</button>
              <button class="landing-btn" data-screen="signup">회원가입</button>
            </div>
          </div>
          <div class="landing-visual">
            <div class="landing-preview-card large">
              <p class="preview-label">Casting Dashboard</p>
              <div class="preview-avatar"></div>
              <strong>${state.userName}</strong>
              <span>캐스팅 계정</span>
              <div class="preview-pills">
                <span>공고 2</span>
                <span>지원자 18</span>
                <span>메시지 4</span>
              </div>
            </div>
            <div class="landing-preview-grid">
              <div class="landing-preview-card">
                <p class="preview-label">배우 탐색</p>
                <strong>큰 프로필 카드</strong>
                <span>보관함으로 바로 저장</span>
              </div>
              <div class="landing-preview-card">
                <p class="preview-label">지원자 관리</p>
                <strong>표로 한눈에 확인</strong>
                <span>메시지와 상태 변경 연결</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
    return;
  }

  if (state.screen === "login") {
    screenRoot.innerHTML = `
      <section class="modal-stage">
        <article class="auth-card">
          <p class="auth-logo">Cast-In</p>
          <h2>로그인</h2>
          <p class="auth-sub">등록된 계정 정보로 로그인합니다.</p>
          <div class="auth-form">
            <input class="text-input" type="text" placeholder="이메일 또는 아이디" />
            <input class="text-input" type="password" placeholder="비밀번호" />
          </div>
          <div class="auth-actions">
            <button class="primary-btn auth-submit" data-login="casting">로그인</button>
          </div>
          <div class="social-row">
            <button class="social-pill kakao" data-login="actor">
              <span class="social-icon">K</span>
              <span>카카오로 로그인</span>
            </button>
            <button class="social-pill naver" data-login="casting">
              <span class="social-icon">N</span>
              <span>네이버로 로그인</span>
            </button>
          </div>
          <div class="auth-links">
            <button class="text-btn" data-screen="signup">회원가입</button>
            <button class="text-btn">비밀번호 찾기</button>
          </div>
        </article>
      </section>
    `;
    return;
  }

  screenRoot.innerHTML = `
      <section class="modal-stage">
        <article class="auth-card">
          <p class="auth-logo">Cast-In</p>
          <h2>회원가입</h2>
          <p class="auth-sub">기본 정보만 입력하고 시작할 수 있습니다.</p>
          <div class="auth-form" id="signup-form">
            <input class="text-input signup-input" type="text" placeholder="이름" />
            <input class="text-input signup-input" type="text" placeholder="이메일 또는 아이디" />
            <input class="text-input signup-input" type="password" placeholder="비밀번호" />
            <input class="text-input signup-input" type="password" placeholder="비밀번호 확인" />
            <div class="choice-field">
              <p class="choice-label">직업 유형 선택</p>
              <div class="choice-chips">
                <button class="choice-chip active" type="button" data-role-chip="actor">배우</button>
                <button class="choice-chip" type="button" data-role-chip="casting">캐스팅</button>
              </div>
            </div>
          </div>
          <div class="auth-actions">
            <button class="primary-btn auth-submit" data-signup="true" id="signup-submit" disabled>회원가입 완료</button>
          </div>
          <div class="social-row">
            <button class="social-pill kakao" data-login="actor">
              <span class="social-icon">K</span>
              <span>카카오로 시작하기</span>
            </button>
            <button class="social-pill naver" data-login="casting">
              <span class="social-icon">N</span>
              <span>네이버로 시작하기</span>
            </button>
          </div>
          <div class="auth-links">
            <button class="text-btn" data-screen="login">이미 계정이 있어요</button>
          </div>
        </article>
      </section>
    `;
  }

function renderPrivateScreen() {
  contentArea.classList.add("career-layout");
  contentArea.classList.remove("public-content");
  contentHeader.style.display = "flex";

  const config = getCurrentScreens()[state.screen];
  screenKicker.textContent = config.kicker;
  screenTitle.textContent = config.title;
  screenCopy.textContent = config.copy;
  contentActions.innerHTML = config.actions
    .map(
      (label, index) =>
        `<button class="action-btn ${index ? "secondary" : ""}">${label}</button>`
    )
    .join("");
  screenRoot.innerHTML = config.render();
}

function login(role = "casting") {
  state.mode = "app";
  state.role = role;
  state.userName = role === "actor" ? "김배우님" : "유지인님";
  state.screen = "discover";
  render();
}

function updateSignupButtonState() {
  const submit = document.getElementById("signup-submit");
  const inputs = document.querySelectorAll(".signup-input");
  if (!submit || !inputs.length) return;

  const allFilled = Array.from(inputs).every((input) => input.value.trim() !== "");
  submit.disabled = !allFilled;
}

function render() {
  document.body.classList.toggle("app-mode", state.mode === "app");
  document.body.classList.toggle("public-mode", state.mode === "public");

  if (state.mode === "public") {
    contentArea.classList.remove("career-layout");
    renderPublicTopbar();
    renderPublicScreen();
  } else {
    renderPrivateTopbar();
    renderPrivateScreen();
  }
}

document.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;

  if (button.dataset.screen) {
    state.screen = button.dataset.screen;
    render();
    return;
  }

  if (button.dataset.login !== undefined || button.dataset.signup !== undefined) {
    const role = button.dataset.login === "actor" ? "actor" : "casting";
    login(role);
    return;
  }

  if (button.dataset.roleChip) {
    document.querySelectorAll("[data-role-chip]").forEach((chip) => {
      chip.classList.toggle("active", chip === button);
    });
  }
});

document.addEventListener("input", (event) => {
  if (event.target.classList.contains("signup-input")) {
    updateSignupButtonState();
  }
});

render();
