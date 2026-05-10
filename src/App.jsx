import { useState, useEffect } from "react";

const phases = {
  1: { name: "기반 구축", color: "#2E7D32", bg: "#E8F5E9", border: "#A5D6A7", emoji: "🌱", days: "1–7" },
  2: { name: "WBTB 도입", color: "#1565C0", bg: "#E3F2FD", border: "#90CAF9", emoji: "⏰", days: "8–14" },
  3: { name: "WBTB 정기화", color: "#6A1B9A", bg: "#F3E5F5", border: "#CE93D8", emoji: "🔄", days: "15–21" },
  4: { name: "WILD 입문", color: "#E65100", bg: "#FFF3E0", border: "#FFCC80", emoji: "🔥", days: "22–28" },
  5: { name: "WILD 심화", color: "#B71C1C", bg: "#FFEBEE", border: "#EF9A9A", emoji: "⚡", days: "29–31" },
};

const days = [
  { day:1, phase:1, title:"꿈 일기 첫 시작", tag:"RC+일기+MILD", wbtb:false, wild:false,
    morning:"눈 뜨기 전 30초 정지 → 꿈 회상 → 키워드 5개 기록",
    afternoon:"코잡기 RC 10회. 폰에 알람 5개 설정",
    night:"MILD 만트라 5회 후 잠들기",
    tip:"첫날은 습관 만들기가 전부입니다. 꿈이 전혀 기억 안 나도 '기억 없음' 한 줄을 쓰세요.",
    warn:"WBTB·WILD 절대 시도 금지. 오늘은 3가지(일기+RC+MILD)만." },
  { day:2, phase:1, title:"RC 진심 의심 훈련", tag:"RC+일기+MILD", wbtb:false, wild:false,
    morning:"꿈 일기 현재형 1인칭으로 작성",
    afternoon:"RC 12회 — 코잡기 후 10초간 주변 천천히 둘러보기",
    night:"MILD 만트라 10회 + 장면 시각화 30초",
    tip:"'어차피 깨있어'가 아니라 '정말 꿈일 수도 있다'는 마음으로 해야 메타인지 패턴이 새겨집니다.",
    warn:"스마트폰을 침대 밖에 두기 시작. 취침 1시간 전 화면 금지를 오늘부터 지키세요." },
  { day:3, phase:1, title:"MILD 시각화 강화", tag:"RC+일기+MILD", wbtb:false, wild:false,
    morning:"꿈 일기 + 이상했던 점 한 가지 밑줄",
    afternoon:"RC 12회 — 문 통과 시 트리거 추가",
    night:"MILD — 드림사인 발견 → 코잡기 → 숨 들어옴 → 짜릿함 장면 1분 시각화",
    tip:"감정을 함께 상상하세요. 자각 순간의 짜릿함까지 그려야 뇌가 더 강하게 인코딩합니다.",
    warn:"만트라를 '외우려' 하면 역효과. 진심으로 결심하듯 천천히 반복하세요." },
  { day:4, phase:1, title:"드림사인 후보 발굴", tag:"RC+일기+드림사인", wbtb:false, wild:false,
    morning:"꿈 일기 + 반복 등장 요소에 형광펜 표시",
    afternoon:"RC 12회 + 드림사인 후보 3개 목록 작성",
    night:"MILD — 드림사인 1개를 트리거로 ('그것을 보면 코를 잡는다')",
    tip:"드림사인은 구체적일수록 강합니다. '학교'보다 '고2 교실 창가 자리'처럼.",
    warn:"RC 20회 이상 하지 마세요. 기계적이 되면 꿈에서도 무의식적으로 통과합니다." },
  { day:5, phase:1, title:"RC 트리거 다양화", tag:"RC+일기+MILD", wbtb:false, wild:false,
    morning:"꿈 일기 + 꿈의 감정 한 단어 추가",
    afternoon:"RC 15회 — 트리거 3가지: 문/거울/시계",
    night:"MILD — 만트라 + 시각화 2~3사이클",
    tip:"수면 7시간 미만이면 성공률 급락. 기상 시간을 오늘부터 고정하세요.",
    warn:"알코올은 REM을 억제합니다. 진지하다면 주중 음주를 줄이세요." },
  { day:6, phase:1, title:"MILD 자세 변형 실험", tag:"RC+일기+MILD", wbtb:false, wild:false,
    morning:"꿈 일기 + 가장 자주 꾼 꿈 유형 파악",
    afternoon:"RC 15회 + 드림사인 트리거 추가",
    night:"MILD를 평소와 살짝 다른 자세로 (익숙하지 않으면 의식 더 유지됨)",
    tip:"약간 어색한 자세가 의식을 더 오래 유지시킵니다. 살짝 불편한 정도가 딱 좋습니다.",
    warn:"취침 루틴 만들기: 샤워 → 일기 → MILD → 잠. 루틴이 뇌에게 신호를 줍니다." },
  { day:7, phase:1, title:"1주 결산 + 드림사인 공식화", tag:"결산+드림사인", wbtb:false, wild:false,
    morning:"꿈 일기 + 7일치 전체 검토",
    afternoon:"드림사인 3개 최종 선정 + RC 15회",
    night:"MILD — 가장 강력한 드림사인으로 생생한 시각화",
    tip:"7일치를 보면 반드시 반복 요소가 보입니다. 그게 당신의 드림사인입니다.",
    warn:"꿈이 한 번도 기억 안 났다면 침실 환경 점검: 온도(18~20°C)·빛·소음." },
  { day:8, phase:2, title:"WBTB 사전 준비", tag:"준비+MILD", wbtb:false, wild:false,
    morning:"꿈 일기 + RC 12회 + MILD",
    afternoon:"WBTB 알람 계산법 숙지 + 읽을 자각몽 글 미리 준비",
    night:"내일 WBTB 위해 평소보다 30분~1시간 일찍 자기",
    tip:"알람 소리를 부드럽게 설정하고(새소리 등), 깨어났을 때 할 것들을 미리 목록화하세요.",
    warn:"오늘 알코올·늦은 카페인 절대 금지. WBTB는 충분한 수면 위에서만 효과 있습니다." },
  { day:9, phase:2, title:"첫 WBTB 시도!", tag:"WBTB+MILD", wbtb:true, wild:false,
    morning:"알람: 취침 5시간 후 (예: 23시→04시)",
    afternoon:"기상: 화장실→꿈일기 키워드→자각몽 글 20분 (폰 금지!)",
    night:"재취침: 평소 다른 자세로 눕기 + MILD (만트라+시각화)",
    tip:"'살짝 깨어있기'가 핵심. 너무 완전히 깨면 다시 잠들기 어렵습니다.",
    warn:"20분 이상 깨어있지 마세요. 처음엔 짧게. 스마트폰 화면 켜면 블루라이트로 실패합니다." },
  { day:10, phase:2, title:"WBTB 다음날 휴식", tag:"휴식+MILD", wbtb:false, wild:false,
    morning:"WBTB 결과를 꿈 일기에 상세 기록 (어느 단계까지?)",
    afternoon:"RC 12회 + 드림사인 강화",
    night:"일반 MILD만. 오늘은 WBTB 없음",
    tip:"WBTB는 수면을 끊으므로 다음 날은 반드시 쉬어야 합니다. 매일 하면 REM의 질이 떨어집니다.",
    warn:"어제 힘들었다면 오늘 '그냥 자고 싶다'는 충동에 따르세요. 쉬는 게 다음 성공의 토대입니다." },
  { day:11, phase:2, title:"WBTB 2차 시도", tag:"WBTB+MILD", wbtb:true, wild:false,
    morning:"알람: 취침 5시간 후",
    afternoon:"기상 후: 꿈 일기를 소리 내어 읽기 또는 새 드림사인 상상",
    night:"재취침: MILD — 색·소리·온도까지 포함한 감각적 시각화",
    tip:"첫 번째와 비교해보세요. 어느 부분이 달라졌나요? 성공 패턴을 기억하세요.",
    warn:"WBTB 중 스마트폰 SNS 완전 금지. 자극이 감정을 활성화해 잠들기를 방해합니다." },
  { day:12, phase:2, title:"드림사인 정교화", tag:"드림사인+MILD", wbtb:false, wild:false,
    morning:"꿈 일기 + RC 12회",
    afternoon:"14일치 꿈 일기 전체를 훑으며 드림사인 5개로 확장",
    night:"MILD — 가장 강력한 드림사인으로 강화된 시각화",
    tip:"드림사인은 구체적일수록 강합니다. '학교'→'고2 교실 창가 자리'처럼 정교하게.",
    warn:"기상 시간 불규칙하면 자각몽이 매우 어렵습니다. 주말도 평일 ±1시간 이내로 맞추세요." },
  { day:13, phase:2, title:"SSILD 첫 시도", tag:"WBTB+SSILD", wbtb:true, wild:false,
    morning:"알람: 취침 4.5시간 후 (짧게)",
    afternoon:"기상 후 5~10분만 깨어있기",
    night:"SSILD — 빠른 사이클 4회(3~5초씩) → 느린 사이클 3회(30초+) → 잠들기",
    tip:"SSILD 철칙: '아무것도 기대하지 않는다.' 기대 자체가 실패의 원인입니다.",
    warn:"SSILD 후 거짓 깨어남이 자주 발생합니다. 일어나면 항상 코잡기부터 하세요." },
  { day:14, phase:2, title:"주말 WBTB + 2주 결산", tag:"WBTB+MILD+결산", wbtb:true, wild:false,
    morning:"알람: 취침 5~6시간 후 (주말 여유 활용)",
    afternoon:"기상 후 30분: 2주치 꿈 일기 전체 검토",
    night:"재취침: MILD (가장 잘 됐던 시각화 시나리오로)",
    tip:"'꿈을 매일 기억하나요?' YES → WBTB 확장 준비 완료. NO → 꿈 일기 습관 재강화.",
    warn:"2주 동안 자각몽이 없어도 괜찮습니다. 평균 2~4주가 걸립니다. 지금 뇌를 재훈련 중입니다." },
  { day:15, phase:3, title:"3주차: WBTB 주 3회 목표", tag:"계획+MILD", wbtb:false, wild:false,
    morning:"꿈 일기 + RC 15회",
    afternoon:"이번 주 WBTB 일정 계획 (예: 화/목/토)",
    night:"MILD — 촉감·온도·냄새까지 포함한 풍부한 시각화",
    tip:"WBTB는 반드시 다음 날 일정을 확인 후 시도하세요. 중요한 약속이 있는 전날은 금지.",
    warn:"주 3회는 야심찬 계획. 피로 누적되면 2회로 줄이세요. 번아웃이 가장 큰 적입니다." },
  { day:16, phase:3, title:"WBTB + 꿈 일기 회독", tag:"WBTB+MILD", wbtb:true, wild:false,
    morning:"알람: 취침 5시간 후",
    afternoon:"기상 후 25분: 지금까지 쓴 꿈 일기를 소리 내어 읽기",
    night:"재취침: MILD — 읽은 꿈 일기 장면 중 하나로 시각화",
    tip:"꿈 일기를 소리 내어 읽으면 꿈 회상력이 폭발적으로 증가합니다.",
    warn:"WBTB 재취침 시 차가운 물로 세수하거나 운동하면 다시 잠들기 매우 어려워집니다." },
  { day:17, phase:3, title:"MILD 시나리오 완성", tag:"시나리오+MILD", wbtb:false, wild:false,
    morning:"꿈 일기 + RC 15회",
    afternoon:"'드림사인→코잡기→숨쉬어짐→짜릿함→목표행동' 완전한 시나리오 작성",
    night:"MILD — 완성된 시나리오로 가장 생생한 시각화",
    tip:"전체 흐름을 완성하세요. 자각 후 무엇을 할지까지 포함해야 의도가 강해집니다.",
    warn:"드림사인이 너무 많으면 혼란. 2~3개로 압축하고 가장 자주 나타나는 1개를 메인으로." },
  { day:18, phase:3, title:"WBTB + SSILD 심화", tag:"WBTB+SSILD", wbtb:true, wild:false,
    morning:"알람: 취침 5시간 후",
    afternoon:"기상 후 15분: 꿈 일기 키워드만 짧게",
    night:"재취침: SSILD — 느린 사이클에서 각 단계를 40초 이상씩",
    tip:"촉각 단계에서 '몸이 침대로 가라앉는 느낌'이 오면 'SP 직전이구나'라고 여기세요.",
    warn:"SSILD 후 거짓 깨어남 특히 많음. 이불이 어제와 같은 위치인지 불분명하면 코잡기 필수." },
  { day:19, phase:3, title:"자각몽 목표 설정", tag:"목표+MILD", wbtb:false, wild:false,
    morning:"꿈 일기 + RC 15회",
    afternoon:"'자각몽에서 하고 싶은 것 3가지' 구체적으로 적기",
    night:"MILD — 목표 행동(예: 날기)을 시각화에 포함",
    tip:"구체적 목표가 있으면 MILD 의도가 훨씬 강해집니다. '자각하면 바다 위를 날겠다'처럼.",
    warn:"과도한 집착은 역설적으로 실패를 부릅니다. '되면 좋고 안 되면 내일 또' 마인드셋이 핵심." },
  { day:20, phase:3, title:"WBTB + 기법 자유 선택", tag:"WBTB+MILD/SSILD", wbtb:true, wild:false,
    morning:"알람: 취침 5시간 후",
    afternoon:"기상 후 20분: MILD vs SSILD 중 더 편한 것 선택",
    night:"재취침: 선택한 기법으로 자연스럽게 잠들기",
    tip:"어떤 기법에 더 반응했나요? 그게 당신의 주력 기법입니다.",
    warn:"3주차는 번아웃 위험 구간. 오늘 몸이 피곤하면 WBTB 포기하고 그냥 자도 됩니다." },
  { day:21, phase:3, title:"3주 결산 + 드림사인 업데이트", tag:"결산+WBTB+MILD", wbtb:true, wild:false,
    morning:"21일치 꿈 일기 전체 검토 (1시간 투자)",
    afternoon:"드림사인 목록 최신화 + RC 15회",
    night:"WBTB + MILD",
    tip:"3주치를 보면 처음엔 안 보이던 패턴이 보입니다. 새 드림사인을 반드시 추가하세요.",
    warn:"아직 자각몽이 없다면 다음 주 WILD 일정을 연기하고 DILD 기반을 더 쌓으세요." },
  { day:22, phase:4, title:"WILD 이론 최종 복습", tag:"이론+이완연습", wbtb:false, wild:false,
    morning:"꿈 일기 + RC 12회",
    afternoon:"WILD 4단계 복습: 바디스캔→하이프나고지아→SP→진입",
    night:"낮에 61점 이완법 연습 (잠드는 용도 아님, 감각만 익히기)",
    tip:"61점 이완법을 낮에 깨어있을 때 연습해두면 밤에 훨씬 빠르게 이완됩니다.",
    warn:"WILD는 충분한 수면이 전제. 이번 주는 수면을 최우선으로 챙기세요." },
  { day:23, phase:4, title:"바디스캔 집중 연습", tag:"WBTB+바디스캔", wbtb:true, wild:false,
    morning:"알람: 취침 5시간 후",
    afternoon:"기상 후 15분: 꿈 일기 + 짧게",
    night:"재취침: WILD 아님. 바디스캔만 집중 → 자연스럽게 잠들기",
    tip:"오늘은 WILD 진입이 목표가 아닙니다. 몸이 얼마나 이완되는지 느껴보는 것이 목표.",
    warn:"WILD를 '억지로' 하려는 마음이 가장 큰 적. 오늘은 이완 자체를 즐기는 연습." },
  { day:24, phase:4, title:"내일 WILD 준비", tag:"준비+RC집중", wbtb:false, wild:false,
    morning:"꿈 일기 + 드림사인 복습",
    afternoon:"RC 15회 — 이상한 일마다 즉시 코잡기",
    night:"일찍 자기 (내일 WILD를 위해 충분한 수면 확보)",
    tip:"내일 새벽 4~5시에 일어날 것이므로 오늘은 빠르면 22시에 취침하는 게 좋습니다.",
    warn:"오늘 밤 음주·야식·늦은 카페인 절대 금지. WILD 성공의 70%는 오늘 밤 준비에 달렸습니다." },
  { day:25, phase:4, title:"🔥 첫 WILD 시도!", tag:"WBTB+WILD", wbtb:true, wild:true,
    morning:"알람: 취침 5시간 후 (부드러운 소리)",
    afternoon:"기상 후 25분: 꿈 일기→스트레칭→WILD 프로세스 머릿속 시뮬레이션",
    night:"등 대고 누움→바디스캔→카운트→하이프나고지아 관찰→SP 통과 시도",
    tip:"첫 WILD에서 아무 일도 안 일어나도 정상입니다. 무슨 감각이 왔는지 기록하는 것이 성공.",
    warn:"가위눌림 오면 패닉 금지! 'SP다, 안전하다, 내 몸은 침대에 있다, 호흡만.' SP는 꿈으로 가는 문턱입니다." },
  { day:26, phase:4, title:"WILD 1차 결과 분석", tag:"분석+휴식+MILD", wbtb:false, wild:false,
    morning:"WILD 결과를 꿈 일기에 상세 기록 (어느 단계까지?)",
    afternoon:"RC 12회 + 실패 원인 분석",
    night:"일반 MILD만 (오늘은 휴식)",
    tip:"잠들어 버렸나 → 닻 강화. 너무 각성됐나 → 깨어있는 시간 단축. SP에서 깼나 → 대처법 리허설.",
    warn:"SP가 너무 무서웠다면 오늘 재시도 금지. 정보를 충분히 숙지한 후 시도하세요." },
  { day:27, phase:4, title:"WBTB + WILD 2차 + DEILD 준비", tag:"WBTB+WILD+DEILD", wbtb:true, wild:true,
    morning:"알람: 취침 5시간 후",
    afternoon:"기상 후 20분: 어제 분석 바탕으로 오늘 개선점 1가지 정하기",
    night:"WILD 2차 + 꿈에서 깨면 즉시 안 움직이고 DEILD 시도",
    tip:"자기 전 결심: '꿈에서 깨면 움직이지 않고 그대로 재진입한다.' WILD 실패 후 DEILD 찬스.",
    warn:"WILD+DEILD 같은 밤은 수면이 많이 분절됩니다. 다음 날 중요한 일이 있다면 MILD로 대체." },
  { day:28, phase:4, title:"WBTB + WILD 3차", tag:"WBTB+WILD", wbtb:true, wild:true,
    morning:"알람: 취침 5시간 후",
    afternoon:"기상 후 15~20분: 꿈 일기 + 오늘의 의도 설정",
    night:"WILD 3차 — 이번엔 결과보다 '과정 관찰'에 집중",
    tip:"3번째 WILD. SP 단계까지 갔거나 하이프나고지아가 보였다면 엄청난 진전입니다.",
    warn:"이번 주가 WILD 초집중 기간. 다음 주부터는 강도를 낮추는 게 지속 가능한 루틴입니다." },
  { day:29, phase:5, title:"DEILD 집중 연습", tag:"DEILD+MILD", wbtb:false, wild:false,
    morning:"꿈 일기 + RC 12회",
    afternoon:"DEILD 프로세스 복습 — 자연 각성 시 5초 안에 재진입",
    night:"MILD + '꿈에서 깨면 움직이지 않고 재진입한다' 의도 추가",
    tip:"DEILD는 WBTB 없이도 가능합니다. 새벽에 꿈이 끝나고 눈이 떠지는 그 순간이 찬스.",
    warn:"DEILD는 알람 소리가 크면 실패. 부드럽고 점진적으로 커지는 알람을 사용하세요." },
  { day:30, phase:5, title:"WBTB + WILD 풀 세션", tag:"WBTB+WILD풀세션", wbtb:true, wild:true,
    morning:"알람: 취침 5시간 후 (여유있게)",
    afternoon:"기상 후 30분: 꿈 일기 + 1달 꿈 일기 일부 읽기",
    night:"WILD 풀 세션: 바디스캔→카운트→하이프나고지아→SP→진입→DEILD 연계",
    tip:"한 달의 종착점으로 가는 날. 가장 안정적인 컨디션에서 전 과정을 경험해보세요.",
    warn:"내일이 마지막 날. 오늘 무리하지 말고 내일을 위해 충분한 수면을 확보하세요." },
  { day:31, phase:5, title:"1달 결산 + 나만의 루틴 확정", tag:"결산+WBTB+WILD", wbtb:true, wild:true,
    morning:"31일치 꿈 일기 전체 검토 (1시간 투자)",
    afternoon:"가장 잘 맞았던 기법 평가 + 앞으로의 루틴 결정",
    night:"WBTB + 나만의 최적화 루틴으로 마지막 시도",
    tip:"어떤 기법이 가장 잘 맞았나요? 그것이 앞으로의 메인 루틴입니다. 자각몽은 1달로 끝이 아닙니다.",
    warn:"꿈 일기와 RC는 평생 유지하세요. '1달 했으니 됐다'는 생각이 가장 위험합니다." },
];

export default function App() {
  const [selected, setSelected] = useState(null);
  const [checked, setChecked] = useState(() => {
    try {
      const saved = localStorage.getItem("lucid-progress");
      return saved ? JSON.parse(saved) : {};
    } catch { return {}; }
  });
  const [view, setView] = useState("calendar");
  const [toast, setToast] = useState(null); // { msg, color }

  const showToast = (msg, color = "#2E7D32") => {
    setToast({ msg, color });
    setTimeout(() => setToast(null), 2200);
  };

  // 마지막 접속 기록
  useEffect(() => {
    try { localStorage.setItem("lucid-last-open", Date.now()); } catch {}
  }, []);

  // 자동 저장
  useEffect(() => {
    try { localStorage.setItem("lucid-progress", JSON.stringify(checked)); } catch {}
  }, [checked]);

  const toggle = (day) => setChecked(c => ({ ...c, [day]: !c[day] }));
  const completedCount = Object.values(checked).filter(Boolean).length;

  const resetAll = () => {
    const ok = window.confirm(
      "정말 모든 진행도를 초기화할까요?\n이 작업은 되돌릴 수 없습니다."
    );
    if (!ok) return;
    try { localStorage.removeItem("lucid-progress"); } catch {}
    setChecked({});
    setSelected(null);
    setView("calendar");
    showToast("🗑 전체 진행도가 초기화되었습니다.", "#B71C1C");
  };

  const resetToday = (dayNum) => {
    const ok = window.confirm(`Day ${dayNum} 진행도를 초기화할까요?`);
    if (!ok) return;
    setChecked(c => ({ ...c, [dayNum]: false }));
    showToast(`↺ Day ${dayNum} 초기화 완료`, "#E65100");
  };

  const streak = (() => {
    let s = 0;
    for (let i = 1; i <= 31; i++) { if (checked[i]) s++; else break; }
    return s;
  })();

  const today = new Date().getDate();
  const selectedDay = days.find(d => d.day === selected);

  return (
    <div style={{
      fontFamily: "'Apple SD Gothic Neo', 'Noto Sans KR', sans-serif",
      minHeight: "100vh",
      background: "#F0F2FA",
      padding: "16px 16px max(16px, env(safe-area-inset-bottom))"
    }}>

      {/* TOAST */}
      {toast && (
        <div style={{
          position: "fixed", top: 20, left: "50%", transform: "translateX(-50%)",
          background: toast.color, color: "white",
          padding: "12px 22px", borderRadius: 999,
          fontSize: 14, fontWeight: 800,
          boxShadow: "0 6px 24px rgba(0,0,0,0.25)",
          zIndex: 9999, animation: "fadeSlide 0.3s ease", whiteSpace: "nowrap"
        }}>
          {toast.msg}
        </div>
      )}
      <style>{`
        @keyframes fadeSlide {
          from { opacity: 0; transform: translateX(-50%) translateY(-10px); }
          to   { opacity: 1; transform: translateX(-50%) translateY(0); }
        }
      `}</style>

      {/* HEADER */}
      <div style={{
        background: "linear-gradient(135deg, #1a237e 0%, #4527a0 100%)",
        borderRadius: 20,
        padding: "22px 24px",
        color: "white",
        marginBottom: 16,
        boxShadow: "0 8px 32px rgba(26,35,126,0.35)"
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div>
            <div style={{ fontSize: 24, fontWeight: 900, marginBottom: 4 }}>🌙 자각몽 마스터 플래너</div>
            <div style={{ fontSize: 13, opacity: 0.85 }}>기초 → WBTB/SSILD → WILD 고수까지 31일</div>
          </div>
          <div style={{
            background: "rgba(105,240,174,0.18)", border: "1px solid rgba(105,240,174,0.4)",
            borderRadius: 999, padding: "4px 10px", fontSize: 11, fontWeight: 700,
            color: "#69F0AE", whiteSpace: "nowrap", marginTop: 2
          }}>
            💾 자동 저장됨
          </div>
        </div>

        <div style={{ marginTop: 14, background: "rgba(255,255,255,0.12)", borderRadius: 14, padding: "12px 14px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 8 }}>
            <span>진행률</span>
            <span style={{ fontWeight: 700 }}>{completedCount} / 31</span>
          </div>
          <div style={{ background: "rgba(255,255,255,0.2)", height: 10, borderRadius: 999 }}>
            <div style={{
              width: `${(completedCount / 31) * 100}%`,
              height: 10, borderRadius: 999,
              background: "#69F0AE",
              transition: "width 0.4s ease"
            }} />
          </div>
          <div style={{ marginTop: 12, display: "flex", gap: 8, flexWrap: "wrap" }}>
            <div style={{ background: "rgba(255,255,255,0.15)", padding: "5px 12px", borderRadius: 999, fontSize: 12, fontWeight: 700 }}>
              🔥 {streak}일 연속
            </div>
            <div style={{ background: "rgba(255,255,255,0.15)", padding: "5px 12px", borderRadius: 999, fontSize: 12, fontWeight: 700 }}>
              🌙 오늘 Day {today <= 31 ? today : "—"}
            </div>
            <div style={{ background: "rgba(255,255,255,0.15)", padding: "5px 12px", borderRadius: 999, fontSize: 12, fontWeight: 700 }}>
              ✅ {completedCount}일 완료
            </div>
          </div>
        </div>
      </div>

      {/* PHASE LEGEND */}
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 14 }}>
        {Object.entries(phases).map(([k, p]) => (
          <div key={k} style={{
            background: p.bg, border: `1px solid ${p.border}`,
            borderRadius: 20, padding: "4px 10px",
            fontSize: 11, color: p.color, fontWeight: 600
          }}>
            {p.emoji} {p.name} ({p.days})
          </div>
        ))}
      </div>

      {/* CALENDAR VIEW */}
      {view === "calendar" && (
        <div>
          {/* Badge legend */}
          <div style={{ marginBottom: 10, fontSize: 11, color: "#888", display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
            <span style={{ background: "#BBDEFB", borderRadius: 4, padding: "2px 6px", color: "#1565C0", fontWeight: 700 }}>W = WBTB</span>
            <span style={{ background: "#FFCCBC", borderRadius: 4, padding: "2px 6px", color: "#BF360C", fontWeight: 700 }}>🔥 = WILD</span>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 6 }}>
            {["월","화","수","목","금","토","일"].map(d => (
              <div key={d} style={{ textAlign: "center", fontSize: 11, color: "#999", fontWeight: 700, paddingBottom: 4 }}>{d}</div>
            ))}
            {days.map(d => {
              const ph = phases[d.phase];
              const done = checked[d.day];
              const isToday = d.day === today;
              return (
                <div
                  key={d.day}
                  onClick={() => { setSelected(d.day); setView("detail"); }}
                  style={{
                    background: done ? "#E8F5E9" : "white",
                    border: `2px solid ${done ? "#66BB6A" : isToday ? ph.color : "#E8E8EE"}`,
                    borderRadius: 12,
                    padding: "8px 6px",
                    cursor: "pointer",
                    minHeight: 72,
                    position: "relative",
                    transition: "transform 0.15s, box-shadow 0.15s",
                    boxShadow: isToday ? `0 4px 16px ${ph.color}44` : "0 2px 6px rgba(0,0,0,0.06)",
                  }}
                  onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.05)"; e.currentTarget.style.zIndex = 2; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = "scale(1)"; e.currentTarget.style.zIndex = 1; }}
                >
                  <div style={{ fontSize: 10, fontWeight: 800, color: ph.color }}>{ph.emoji}</div>
                  <div style={{ fontSize: done ? 16 : 15, fontWeight: 900, color: done ? "#2E7D32" : isToday ? ph.color : "#1a1a2e", marginTop: 2 }}>
                    {done ? "✓" : isToday ? "🌙" : d.day}
                  </div>
                  <div style={{ fontSize: 9, color: "#777", lineHeight: 1.3, marginTop: 3 }}>{d.title.slice(0, 8)}</div>

                  {d.wbtb && (
                    <div style={{ position: "absolute", top: 3, right: d.wild ? 22 : 3, background: "#BBDEFB", color: "#1565C0", fontSize: 8, fontWeight: 800, borderRadius: 3, padding: "1px 3px" }}>W</div>
                  )}
                  {d.wild && (
                    <div style={{ position: "absolute", top: 3, right: 3, background: "#FFCCBC", color: "#BF360C", fontSize: 8, fontWeight: 800, borderRadius: 3, padding: "1px 3px" }}>🔥</div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Phase progress bars */}
          <div style={{ background: "white", borderRadius: 16, padding: "14px 16px", marginTop: 14, boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: "#888", marginBottom: 10 }}>단계별 진행</div>
            {Object.entries(phases).map(([k, p]) => {
              const pDays = days.filter(d => d.phase === parseInt(k));
              const pDone = pDays.filter(d => checked[d.day]).length;
              return (
                <div key={k} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                  <div style={{ fontSize: 11, color: p.color, fontWeight: 700, minWidth: 90 }}>{p.emoji} {p.name}</div>
                  <div style={{ flex: 1, background: "#F0F0F0", borderRadius: 4, height: 7 }}>
                    <div style={{ width: `${(pDone / pDays.length) * 100}%`, background: p.color, height: 7, borderRadius: 4, transition: "width 0.4s" }} />
                  </div>
                  <div style={{ fontSize: 11, color: "#888", minWidth: 32, textAlign: "right" }}>{pDone}/{pDays.length}</div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* DETAIL VIEW */}
      {view === "detail" && selectedDay && (() => {
        const d = selectedDay;
        const ph = phases[d.phase];
        return (
          <div>
            {/* Nav */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
              <button onClick={() => setView("calendar")} style={{ background: "white", border: "1px solid #ddd", borderRadius: 10, padding: "8px 14px", cursor: "pointer", fontSize: 13, fontWeight: 700 }}>
                ← 달력으로
              </button>
              <div style={{ display: "flex", gap: 6 }}>
                <button onClick={() => setSelected(s => Math.max(1, s - 1))} disabled={d.day === 1}
                  style={{ background: d.day === 1 ? "#EEE" : "white", border: "1px solid #ddd", borderRadius: 10, padding: "8px 14px", cursor: d.day === 1 ? "not-allowed" : "pointer", fontSize: 13, fontWeight: 700 }}>◀</button>
                <button onClick={() => setSelected(s => Math.min(31, s + 1))} disabled={d.day === 31}
                  style={{ background: d.day === 31 ? "#EEE" : "white", border: "1px solid #ddd", borderRadius: 10, padding: "8px 14px", cursor: d.day === 31 ? "not-allowed" : "pointer", fontSize: 13, fontWeight: 700 }}>▶</button>
              </div>
            </div>

            {/* Card */}
            <div style={{ background: "white", borderRadius: 20, overflow: "hidden", boxShadow: "0 4px 20px rgba(0,0,0,0.1)" }}>
              {/* Card Header */}
              <div style={{ background: ph.bg, borderBottom: `4px solid ${ph.color}`, padding: "18px 20px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div>
                    <div style={{ fontSize: 12, fontWeight: 700, color: ph.color, marginBottom: 4 }}>{ph.emoji} {ph.name} · Day {d.day}</div>
                    <div style={{ fontSize: 22, fontWeight: 900, color: "#1a1a2e" }}>{d.title}</div>
                    <div style={{ fontSize: 12, color: "#777", marginTop: 4 }}>{d.tag}</div>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 4, alignItems: "flex-end" }}>
                    {d.wbtb && <span style={{ background: "#1565C0", color: "white", borderRadius: 6, padding: "3px 8px", fontSize: 11, fontWeight: 700 }}>WBTB</span>}
                    {d.wild && <span style={{ background: "#BF360C", color: "white", borderRadius: 6, padding: "3px 8px", fontSize: 11, fontWeight: 700 }}>WILD</span>}
                  </div>
                </div>
              </div>

              <div style={{ padding: "18px 20px" }}>
                {/* Time blocks */}
                {[
                  { label: "🌅 아침", val: d.morning, bg: "#FFF8E1" },
                  { label: "☀️ 낮", val: d.afternoon, bg: "#E8F5E9" },
                  { label: "🌙 밤", val: d.night, bg: "#E3F2FD" },
                ].map(row => (
                  <div key={row.label} style={{ background: row.bg, borderRadius: 14, padding: "12px 14px", marginBottom: 10 }}>
                    <div style={{ fontSize: 11, fontWeight: 800, color: "#555", marginBottom: 4 }}>{row.label}</div>
                    <div style={{ fontSize: 14, color: "#222", lineHeight: 1.6 }}>{row.val}</div>
                  </div>
                ))}

                {/* Tip */}
                <div style={{ background: "#FFFDE7", border: "1px solid #FFF176", borderRadius: 14, padding: "12px 14px", marginBottom: 10 }}>
                  <div style={{ fontSize: 12, fontWeight: 800, color: "#F57F17", marginBottom: 6 }}>💡 오늘의 팁</div>
                  <div style={{ fontSize: 13, color: "#333", lineHeight: 1.6 }}>{d.tip}</div>
                </div>

                {/* Warning */}
                <div style={{ background: "#FFEBEE", borderLeft: "5px solid #E53935", borderRadius: 14, padding: "12px 14px", marginBottom: 18 }}>
                  <div style={{ fontSize: 12, fontWeight: 800, color: "#B71C1C", marginBottom: 6 }}>⚠️ 주의사항</div>
                  <div style={{ fontSize: 13, color: "#333", lineHeight: 1.6 }}>{d.warn}</div>
                </div>

                {/* Complete button */}
                <button
                  onClick={() => toggle(d.day)}
                  style={{
                    width: "100%", padding: "16px", borderRadius: 14, border: "none",
                    background: checked[d.day] ? "#E8F5E9" : ph.color,
                    color: checked[d.day] ? "#2E7D32" : "white",
                    fontWeight: 900, fontSize: 15, cursor: "pointer",
                    outline: `2px solid ${checked[d.day] ? "#A5D6A7" : ph.color}`,
                    transition: "all 0.2s"
                  }}
                >
                  {checked[d.day] ? "✅ 완료됨! — 다음 날로 →" : `✓ Day ${d.day} 완료 체크`}
                </button>

                {/* RESET BUTTONS */}
                <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
                  <button
                    onClick={() => resetToday(d.day)}
                    disabled={!checked[d.day]}
                    style={{
                      flex: 1, padding: "12px", borderRadius: 12,
                      border: "1px solid #FFB74D",
                      background: checked[d.day] ? "#FFF3E0" : "#F5F5F5",
                      color: checked[d.day] ? "#E65100" : "#BDBDBD",
                      fontWeight: 800, fontSize: 13,
                      cursor: checked[d.day] ? "pointer" : "not-allowed",
                      transition: "all 0.2s"
                    }}
                  >
                    ↺ 오늘 초기화
                  </button>
                  <button
                    onClick={resetAll}
                    style={{
                      flex: 1, padding: "12px", borderRadius: 12,
                      border: "1px solid #EF9A9A",
                      background: "#FFEBEE", color: "#B71C1C",
                      fontWeight: 900, fontSize: 13, cursor: "pointer",
                      transition: "all 0.2s"
                    }}
                  >
                    🗑 전체 RESET
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
} 