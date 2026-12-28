// 사이트의 모든 내용입니다. 여기만 고치면 됩니다.
// 주소를 ''로 비워 두면 버튼을 눌렀을 때 "아직 비어 있어요"라고 안내합니다. null로 적으면 버튼을 숨깁니다.
// career, awards, certs, notes를 []로 비우면 그 구역이 사라집니다.
window.site = {
  name: '이인준',
  now: '새로운 제안을 반갑게 듣고 있습니다.',
  email: 'dldlswns147@kakao.com',
  github: 'https://github.com/Fire-Gamja',
  linkedin: null,       // 주소가 생기면 'https://...'로 바꾸면 버튼이 나타납니다.
  // 홈의 카드와 프로젝트 페이지에 이 순서대로 나옵니다. 휴대폰 홈에서는 when(연도)별로 묶입니다.
  // demo는 demo 폴더 안의 체험판 이름, color는 카드와 배경의 색, note는 버튼 아래 작은 안내, icon은 휴대폰 홈의 앱 아이콘입니다.
  projects: [
    { id: 'media-on', icon: 'images/icons/media-on.webp', name: 'MEDIA ON', kind: '개인 프로젝트', when: '2026', demo: 'media-on', note: '체험판은 예시 데이터로 움직이며, 입력한 내용은 전송되지 않습니다.', color: '#182366',
      summary: '공지, 기자재와 실습실 신청, 조교 문의를 한곳에 모은 서원대학교 미디어콘텐츠학부 앱',
      design: '화면 흐름부터 피그마 화면, 아이콘과 이미지까지 직접 디자인했습니다. 자주 찾는 일은 홈의 신청 현황과 빠른 메뉴로 모았습니다.',
      dev: 'Expo(React Native)와 Supabase로 학생 화면과 관리자 화면, 푸시 알림, 다국어 설정을 구현했습니다.',
      image: 'images/media-on.webp?v=4', alt: 'MEDIA ON 앱의 홈 화면', site: null, code: 'https://github.com/Fire-Gamja/media-on' },
    { id: 'lottehotel', icon: 'images/icons/lottehotel.webp', name: '롯데호텔 리뉴얼', kind: '졸업 작품 · 1인 개발', when: '2025', demo: 'lottehotel', note: '졸업 작품 · 예시로만 동작', color: '#5E4B3D',
      summary: '호텔 찾기부터 결제까지, 예약 과정을 다시 설계한 앱',
      design: '기존 앱을 참고해 호텔, 날짜, 인원, 객실, 옵션, 결제가 단계별로 이어지도록 재해석했습니다.',
      dev: 'React Native(Expo)와 Zustand로 날짜별 최저 요금 달력과 객실 선택, 예약 이어하기, 결제 화면을 구현했습니다. 요금과 결제는 예시로 동작합니다.',
      image: 'images/lottehotel.webp?v=4', alt: '롯데호텔 리뉴얼 앱의 홈 화면', site: null, code: 'https://github.com/Fire-Gamja/lottehotel-app' },
    { id: 'lyrilo', icon: 'images/icons/lyrilo.webp', name: 'Lyrilo', kind: '개인 프로젝트', when: '2026', demo: 'lyrilo', note: '체험판의 노래는 AI로 만든 곡이고, 채점은 예시입니다.', color: '#2B2358',
      summary: '노래를 한 줄씩 따라 부르며 발음을 익히는 외국어 학습 앱',
      design: '노래방 무대를 주제로, 곡을 고르고 부르고 결과를 확인하는 흐름을 한 손으로 이어가게 구성했습니다.',
      dev: 'Expo(React Native)로 만들었습니다. 음성 인식으로 부른 가사를 비교해 점수를 보여주고, 자주 틀린 단어는 복습으로 모읍니다. 소셜 로그인과 곡별 랭킹은 Supabase로 연결했습니다. AI 도구를 활용해 개발했습니다.',
      image: 'images/lyrilo.webp?v=5', alt: 'Lyrilo 앱의 노래 고르기 화면', site: null, code: null },
    { id: 'graduation', icon: 'images/icons/graduation.webp', name: '2025 졸업전시 홈페이지', kind: '팀 프로젝트', when: '2025', color: '#10131C',
      summary: '서원대학교 미디어콘텐츠학부 졸업전시를 소개하는 웹사이트',
      design: '갤러리와 방명록 화면을 맡아 휴대폰에서도 보기 좋게 다듬었습니다.',
      dev: 'React로 갤러리와 방명록을 만들고 방명록의 글 불러오기와 남기기를 서버에 연결했습니다.',
      image: 'images/graduation.jpg', alt: '2025 졸업전시 홈페이지의 첫 화면', site: 'https://media.seowon.ac.kr/2025', code: 'https://github.com/limhyeonggeun/2025-media-contents-homepage' },
    { id: 'day-detour', icon: 'images/icons/day-detour.webp', name: '딴데', kind: '개인 프로젝트', when: '2026', demo: 'day-detour', note: '체험판은 예시 장소와 예시 친구로 움직입니다.', color: '#7A1B3F',
      summary: '오늘 쓸 돈과 지금 위치, 다녀온 기록으로 다음에 갈 곳을 골라주는 앱',
      design: '큰 질문 하나와 하단 버튼 하나로 빨리 결정하도록 하고, 강조색은 라즈베리 하나만 썼습니다.',
      dev: 'Expo(React Native)와 Supabase로 다음 장소 추천, 친구와 함께 보기, 커뮤니티, 방문 기록을 구현했습니다. AI 도구를 활용해 개발했습니다.',
      image: 'images/day-detour.webp?v=5', alt: '딴데 앱의 홈 화면', site: null, code: null }
  ],
  career: [
    { when: '2026.05~현재', title: '서원대학교 미디어콘텐츠학부 실습조교', text: '재직 중', job: true },
    { when: '2026.02~2026.05', title: '다이소', text: '직원', job: true },
    { when: '2020~2026', title: '서원대학교 미디어콘텐츠학부', text: '멀티미디어전공, 영상미디어전공 복수전공 졸업' }
  ],
  resume: {
    role: '프론트엔드 개발자',
    intro: '화면을 직접 디자인하고 구현합니다. 학부 앱 MEDIA ON을 디자인부터 개발까지 맡아 만들고, 학생과 행정조교에게 써보게 한 뒤 의견을 받아 고쳤습니다.',
    skills: [
      ['프론트엔드', 'React, React Native(Expo), TypeScript, JavaScript, HTML, CSS'],
      ['백엔드·데이터', 'Supabase'],
      ['디자인', 'Figma']
    ],
    projects: [
      { when: '2026.07~2026.08', name: 'MEDIA ON', role: '학부를 위한 앱 · 개인 프로젝트 · 디자인과 개발', tech: 'React Native(Expo), TypeScript, Supabase, Figma',
        did: ['기자재 대여, 실습실 예약, 조교 문의를 학생용과 관리자용 화면으로 구현',
              'Supabase로 회원 승인, 신청 처리, 실시간 채팅, 푸시 알림을 연결하고 5개 언어 지원',
              '기기마다 달랐던 키보드 처리를 하나로 통일하고, 답변을 기다리던 문의를 실시간 채팅으로 전환'] },
      { when: '2025.10~2025.11', name: '2025 졸업전시회 홈페이지', role: '서원대학교 미디어콘텐츠학부 · 2인', tech: 'React, JavaScript, Supabase',
        did: ['갤러리와 방명록을 맡아 화면을 만들고, 방명록 글 불러오기와 남기기를 서버에 연결',
              '졸업전시회위원장으로 전시 준비를 총괄'] },
      { when: '2025', name: 'RE:ON 졸업전시회 안내 챗봇', role: '졸업 작품 · 1인 개발', tech: 'React, TypeScript, Tailwind CSS, FastAPI, Ollama(EXAONE), Docker',
        did: ['전시와 학생 정보를 자연어로 물어볼 수 있는 채팅 화면과 서버 구현',
              '답변이 만들어지는 대로 화면에 나타나게 해 기다리는 느낌을 줄임'] },
      { when: '2025.09', name: '롯데호텔 리뉴얼', role: '졸업 작품 · 1인 개발', tech: 'React Native(Expo), Zustand',
        did: ['호텔 선택부터 결제 화면까지의 예약 과정과 예약 이어하기 구현'] }
    ],
    more: [
      ['활동', [['2025.03~2026.02', '무대 촬영 아르바이트'],
               ['2025.03~2025.12', '미디어콘텐츠학부 졸업준비위원회, 졸업전시회위원장'],
               ['2025.03~2025.10', '한이음 프로젝트, PM·개발 (VR 한국 문화와 한국어 체험)'],
               ['2025.03~2025.06', 'CGV 키오스크 리뉴얼 제안, 개발'],
               ['2024.09~2024.11', '대학 창업유망팀 U300, PM·개발']]],
      ['수상', [['2022.10', '군사안보지원사령부 보안 포스터 공모전 장려상'],
               ['2020.07', '서원대학교 드림프로젝트 온라인 소모임 공모전 장려상']]],
      ['자격', [['2026.07', '컴퓨터전문가 1급, 컴퓨터사무정보처리사 1급'],
               ['2026.06', '검색광고마케터 1급, 구글GDN광고전문가 1급']]],
      ['병역', [['2021.03~2023.03', '육군 하사 만기전역']]]
    ]
  },
  // 글은 body에 문단을 차례로 적습니다. 들은 말은 { quote: [...] }, 소제목은 { head: '...' }.
  // 홈의 수상과 자격. 최신 것이 위로 오게 적습니다. (활동은 위 resume의 '활동'을 그대로 보여줍니다)
  awards: [
    { when: '2022.10', title: '보안 포스터 공모전 장려상', text: '군사안보지원사령부 2과' },
    { when: '2020.07', title: '드림프로젝트 온라인 소모임 공모전 장려상', text: '서원대학교 교양대학' }
  ],
  certs: [
    { when: '2026.07', title: '컴퓨터전문가 1급', text: '한국자격검정평가진흥원' },
    { when: '2026.07', title: '컴퓨터사무정보처리사 1급', text: '한국자격검정평가진흥원' },
    { when: '2026.06', title: '검색광고마케터 1급', text: '한국정보통신진흥협회' },
    { when: '2026.06', title: '구글GDN광고전문가 1급', text: '한국자격검정평가진흥원' },
    { when: '2026.01', title: '버스운전자격', text: '한국교통안전공단' },
    { when: '2023.01', title: '자동차운전면허 1종대형', text: '경기도북부경찰청' }
  ],
  // 기록 페이지(notes.html)의 글입니다. id는 글 주소가 되므로 영문, 숫자, -만 씁니다.
  notes: [
    { when: '2026.12', id: 'media-on-feedback', title: '써보게 해야 보이는 것들', text: 'MEDIA ON을 쓴 사람들의 세 마디와 그 뒤에 고친 것',
      body: [
        "MEDIA ON은 학부의 기자재 대여, 실습실 예약, 조교 문의를 모은 앱입니다. 2026년 7월과 8월에 화면 디자인과 개발을 모두 맡아 만든 뒤 학부 학생과 행정조교에게 써보게 했습니다. 돌아온 말 중 기억에 남는 세 가지와, 그 말을 듣고 고친 것을 적어둡니다.",
        {"quote": ["뭐야, 왜 내 키보드는 한쪽으로 쏠려 있어?"]},
        "아이폰과 갤럭시는 키보드가 뜨는 위치가 다릅니다. 같은 갤럭시여도 키보드 위치와 설정이 사람마다 달랐습니다. 제 휴대폰에서 맞춰 둔 화면이 다른 사람의 휴대폰에서는 어긋났습니다.",
        "처음에는 아이폰과 안드로이드에 서로 다른 처리를 했습니다. 이후 두 기기에서 같은 방식으로 키보드 높이를 따라가도록 바꿔, 어느 휴대폰에서든 입력창이 키보드 바로 위에 오게 통일했습니다.",
        {"quote": ["문의를 1대1로 하면 과사 방문하거나 카톡으로 보내지, 굳이 이 어플을 안 쓸 것 같은데요?"]},
        "당시 조교 문의는 글을 남기고 답변을 기다리는 방식이었습니다. 이미 익숙한 방법보다 느리다면 새 앱을 열 이유가 없습니다.",
        "문의마다 채팅방을 두어 조교와 실시간으로 대화할 수 있게 했습니다. 휴학이나 수강신청처럼 자주 묻는 내용은 문의하기 전에 바로 확인할 수 있도록 따로 모았습니다.",
        {"quote": ["글씨가 안 눌려요.", "글씨가 안 보여요."]},
        "짧지만 가장 기본적인 문제였습니다. 글씨와 아이콘은 보이는 크기보다 넓은 영역을 눌러도 반응하게 하고, 읽기 어려운 글씨는 크기와 색을 바꿨습니다.",
        {"head": "배운 점"},
        "세 가지 모두 제 휴대폰으로 볼 때는 문제로 보이지 않았습니다. 다른 사람이 자기 휴대폰으로 써봐야 드러났습니다. 화면을 완성하는 것과 누구나 쓸 수 있게 만드는 것은 다른 일이었습니다."
      ] }
  ]
};
