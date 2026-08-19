"use client";

import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  BriefcaseBusiness,
  Check,
  ChevronRight,
  Clock3,
  Compass,
  Dices,
  Feather,
  Heart,
  History,
  GraduationCap,
  LibraryBig,
  Loader2,
  Menu,
  Moon,
  RefreshCcw,
  Route,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  Sun,
  WandSparkles,
  X
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import type { Reading } from "../lib/reading";
import {
  RANDOM_QUESTIONS,
  USER_IDENTITIES,
  type UserIdentityId
} from "../lib/random-questions";
import {
  QUESTION_TYPES,
  SPREADS,
  TAROT_DECK,
  type DrawnCard,
  type Orientation,
  type QuestionTypeId,
  type TarotCard
} from "../lib/tarot";

type View = "home" | "reading" | "library" | "history";
type Depth = "quick" | "standard" | "deep";
type Stage = "question" | "depth" | "draw" | "result";
type ExtendedCard = TarotCard & {
  image?: string;
  number?: number | string;
  uprightMeaning?: string;
  reversedMeaning?: string;
  description?: string;
};
type ValidationResult = {
  valid: boolean;
  reason: string;
  suggestion?: string;
  normalizedQuestion?: string;
  mode?: "ai" | "local";
};
type ApiReading = {
  mode: "ai" | "local" | "demo";
  notice?: string;
  reading: Reading;
};
type SavedReading = {
  id: string;
  createdAt: string;
  question: string;
  questionType: QuestionTypeId;
  depth: Depth;
  spreadTitle: string;
  cards: DrawnCard[];
  reading: Reading;
  mode: string;
};

const DEPTHS: Array<{
  id: Depth;
  title: string;
  eyebrow: string;
  count: number;
  description: string;
}> = [
  {
    id: "quick",
    title: "一念指引",
    eyebrow: "单张牌",
    count: 1,
    description: "从当下最核心的能量切入，适合需要一句清晰提醒的时刻。"
  },
  {
    id: "standard",
    title: "三相启示",
    eyebrow: "三牌阵",
    count: 3,
    description: "沿所选问题类型的三个位置展开，兼顾脉络、矛盾与方向。"
  },
  {
    id: "deep",
    title: "凯尔特十字",
    eyebrow: "十张牌",
    count: 10,
    description: "从核心、环境、潜意识到未来走向，适合信息较完整的深度探索。"
  }
];

const TYPE_META: Record<QuestionTypeId, { icon: typeof Heart; caption: string }> = {
  trend: { icon: Clock3, caption: "过去 · 现在 · 未来" },
  action: { icon: Compass, caption: "现状 · 阻碍 · 建议" },
  love: { icon: Heart, caption: "我 · 对方 · 关系" },
  choice: { icon: ChevronRight, caption: "选择 A · 选择 B · 建议" },
  self: { icon: Moon, caption: "问题核心 · 表面原因 · 深层原因" }
};

const IDENTITY_META: Record<UserIdentityId, { icon: typeof GraduationCap }> = {
  student: { icon: GraduationCap },
  working: { icon: BriefcaseBusiness },
  exploring: { icon: Route }
};

const CELTIC_POSITIONS = [
  "问题核心",
  "当前阻力",
  "意识目标",
  "潜意识根源",
  "近期过去",
  "近期未来",
  "你的立场",
  "外部环境",
  "希望与恐惧",
  "发展指引"
];

const SUIT_LABELS: Record<string, string> = {
  major: "大阿尔卡纳",
  wands: "权杖",
  cups: "圣杯",
  swords: "宝剑",
  pentacles: "星币"
};

function cardImage(card: ExtendedCard): string {
  if (card.image) return card.image;
  if (card.arcana === "major") {
    return `/tarot-cards/${Number(card.id.split("-")[1])}.jpg`;
  }
  const suitPrefix = { wands: "w", cups: "c", swords: "s", pentacles: "p" }[
    card.suit || "wands"
  ];
  const rank = card.id.split("-")[2];
  const rankNumber: Record<string, number> = {
    ace: 1,
    two: 2,
    three: 3,
    four: 4,
    five: 5,
    six: 6,
    seven: 7,
    eight: 8,
    nine: 9,
    ten: 10,
    page: 11,
    knight: 12,
    queen: 13,
    king: 14
  };
  return `/tarot-cards/${suitPrefix}${rankNumber[rank]}.jpg`;
}

function randomOrientation(): Orientation {
  return Math.random() < 0.3 ? "reversed" : "upright";
}

function shuffle<T>(items: T[]): T[] {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index -= 1) {
    const target = Math.floor(Math.random() * (index + 1));
    [result[index], result[target]] = [result[target], result[index]];
  }
  return result;
}

export default function TarotExperience() {
  const [view, setView] = useState<View>("home");
  const [mobileNav, setMobileNav] = useState(false);
  const [stage, setStage] = useState<Stage>("question");
  const [identity, setIdentity] = useState<UserIdentityId | null>(null);
  const [questionType, setQuestionType] = useState<QuestionTypeId>(QUESTION_TYPES[0].id);
  const [questionTypeSelected, setQuestionTypeSelected] = useState(false);
  const [question, setQuestion] = useState("");
  const [validatedQuestion, setValidatedQuestion] = useState("");
  const [validation, setValidation] = useState<ValidationResult | null>(null);
  const [depth, setDepth] = useState<Depth>("standard");
  const [deckOrder, setDeckOrder] = useState<ExtendedCard[]>([]);
  const [picked, setPicked] = useState<number[]>([]);
  const [cards, setCards] = useState<DrawnCard[]>([]);
  const [reading, setReading] = useState<ApiReading | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState<SavedReading | null>(null);
  const lastRandomQuestion = useRef<
    Partial<Record<UserIdentityId, Partial<Record<QuestionTypeId, string>>>>
  >({});

  const activeType = QUESTION_TYPES.find((item) => item.id === questionType)!;
  const activeDepth = DEPTHS.find((item) => item.id === depth)!;
  const positions = useMemo(() => {
    if (depth === "quick") return ["核心指引"];
    if (depth === "deep") return CELTIC_POSITIONS;
    return [...SPREADS[questionType].positions];
  }, [depth, questionType]);

  useEffect(() => {
    const requestedView = new URLSearchParams(window.location.search).get("view");
    if (requestedView === "reading" || requestedView === "library" || requestedView === "history") {
      setView(requestedView);
    }
    try {
      const raw = localStorage.getItem("astral-last-reading");
      if (raw) setSaved(JSON.parse(raw) as SavedReading);
    } catch {
      localStorage.removeItem("astral-last-reading");
    }
  }, []);

  function navigate(next: View) {
    setView(next);
    setMobileNav(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function startReading() {
    resetFlow();
    navigate("reading");
  }

  function resetFlow() {
    setStage("question");
    setQuestion("");
    setIdentity(null);
    setQuestionTypeSelected(false);
    setValidatedQuestion("");
    setValidation(null);
    setPicked([]);
    setCards([]);
    setReading(null);
    setError("");
  }

  function generateRandomQuestion() {
    if (!identity || !questionTypeSelected) return;

    const pool = RANDOM_QUESTIONS[identity][questionType];
    const previous = lastRandomQuestion.current[identity]?.[questionType];
    const candidates = pool.filter((item) => item !== previous && item !== question);
    const available = candidates.length > 0 ? candidates : pool;
    const generated = available[Math.floor(Math.random() * available.length)];

    lastRandomQuestion.current[identity] = {
      ...lastRandomQuestion.current[identity],
      [questionType]: generated
    };
    setQuestion(generated);
    setValidation(null);
    setError("");
  }

  function selectIdentity(value: UserIdentityId) {
    setIdentity(value);
    setQuestionType(QUESTION_TYPES[0].id);
    setQuestionTypeSelected(false);
    setQuestion("");
    setValidation(null);
    setError("");
  }

  async function validateQuestion(event: FormEvent) {
    event.preventDefault();
    setError("");
    setValidation(null);
    const trimmedQuestion = question.trim();

    if (identity && RANDOM_QUESTIONS[identity][questionType].includes(trimmedQuestion)) {
      const presetValidation: ValidationResult = {
        valid: true,
        reason: "这是与你当前身份和问题类型匹配的内置问题。",
        normalizedQuestion: trimmedQuestion,
        mode: "local"
      };
      setValidation(presetValidation);
      setValidatedQuestion(trimmedQuestion);
      setQuestion(trimmedQuestion);
      setStage("depth");
      return;
    }

    setBusy(true);
    try {
      const response = await fetch("/api/validate-question", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ questionType, question: trimmedQuestion })
      });
      const payload = (await response.json()) as ValidationResult | { error: string };
      if (!response.ok || "error" in payload) {
        throw new Error("error" in payload ? payload.error : "问题校验失败，请重新输入。");
      }
      setValidation(payload);
      if (payload.valid) {
        const normalized = payload.normalizedQuestion?.trim() || question.trim();
        setValidatedQuestion(normalized);
        setQuestion(normalized);
        setStage("depth");
      }
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "问题校验失败，请稍后重试。");
    } finally {
      setBusy(false);
    }
  }

  function prepareDraw(selectedDepth: Depth) {
    setDepth(selectedDepth);
    setDeckOrder(shuffle(TAROT_DECK as ExtendedCard[]));
    setPicked([]);
    setCards([]);
    setReading(null);
    setStage("draw");
  }

  function goBack() {
    if (busy) return;

    setError("");
    if (stage === "depth") {
      setStage("question");
      return;
    }
    if (stage === "draw") {
      setPicked([]);
      setCards([]);
      setReading(null);
      setStage("depth");
      return;
    }
    if (stage === "result") {
      setDeckOrder(shuffle(TAROT_DECK as ExtendedCard[]));
      setPicked([]);
      setCards([]);
      setReading(null);
      setStage("draw");
    }
  }

  function selectCard(index: number) {
    if (picked.includes(index) || picked.length >= activeDepth.count || busy) return;
    setPicked((current) => [...current, index]);
  }

  function autoPick() {
    const indices = deckOrder.slice(0, 30).map((_, index) => index);
    setPicked(shuffle(indices).slice(0, activeDepth.count));
  }

  async function revealCards() {
    if (picked.length !== activeDepth.count) return;
    const actualCards = shuffle(deckOrder).slice(0, activeDepth.count);
    const drawn = actualCards.map((card, index) => ({
      ...card,
      orientation: randomOrientation(),
      position: positions[index]
    })) as DrawnCard[];
    setCards(drawn);
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/reading", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          questionType,
          question: validatedQuestion,
          depth,
          spread: {
            title: depth === "standard" ? SPREADS[questionType].title : activeDepth.title,
            positions
          },
          cards: drawn
        })
      });
      const payload = (await response.json()) as ApiReading | { error: string };
      if (!response.ok || "error" in payload) {
        throw new Error("error" in payload ? payload.error : "解读暂时无法生成。");
      }
      setReading(payload);
      const record: SavedReading = {
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
        question: validatedQuestion,
        questionType,
        depth,
        spreadTitle: depth === "standard" ? SPREADS[questionType].title : activeDepth.title,
        cards: drawn,
        reading: payload.reading,
        mode: payload.mode
      };
      localStorage.setItem("astral-last-reading", JSON.stringify(record));
      setSaved(record);
      setStage("result");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "解读失败，请稍后重试。");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="site-shell">
      <CelestialBackdrop />
      <Header view={view} mobileNav={mobileNav} onMenu={() => setMobileNav((value) => !value)} onNavigate={navigate} onStart={startReading} />
      <main>
        {view === "home" && <HomeView onStart={startReading} onLibrary={() => navigate("library")} />}
        {view === "reading" && (
          <ReadingView
            activeDepth={activeDepth}
            activeType={activeType}
            busy={busy}
            cards={cards}
            deckOrder={deckOrder}
            depth={depth}
            error={error}
            identity={identity}
            onAutoPick={autoPick}
            onBack={goBack}
            onDepth={prepareDraw}
            onQuestion={setQuestion}
            onRandomQuestion={generateRandomQuestion}
            onIdentity={selectIdentity}
            onQuestionType={(value) => {
              setQuestionType(value);
              setQuestionTypeSelected(true);
              setQuestion("");
              setValidation(null);
              setError("");
            }}
            onReset={resetFlow}
            onReveal={revealCards}
            onSelect={selectCard}
            onValidate={validateQuestion}
            picked={picked}
            positions={positions}
            question={question}
            questionType={questionType}
            questionTypeSelected={questionTypeSelected}
            reading={reading}
            stage={stage}
            validation={validation}
          />
        )}
        {view === "library" && <LibraryView />}
        {view === "history" && <HistoryView record={saved} onClear={() => {
          localStorage.removeItem("astral-last-reading");
          setSaved(null);
        }} onStart={startReading} />}
      </main>
      <Footer onNavigate={navigate} />
    </div>
  );
}

function Header({ view, mobileNav, onMenu, onNavigate, onStart }: {
  view: View;
  mobileNav: boolean;
  onMenu: () => void;
  onNavigate: (view: View) => void;
  onStart: () => void;
}) {
  return (
    <header className="site-header">
      <button className="brand" onClick={() => onNavigate("home")} type="button" aria-label="返回首页">
        <span className="brand-seal"><Moon size={19} /></span>
        <span><b>月隐塔罗</b><small>LUNAR ARCANA</small></span>
      </button>
      <nav className={mobileNav ? "main-nav is-open" : "main-nav"} aria-label="主导航">
        {([
          ["home", "首页"],
          ["reading", "开始占卜"],
          ["library", "塔罗牌库"],
          ["history", "最近解读"]
        ] as Array<[View, string]>).map(([id, label]) => (
          <button className={view === id ? "is-active" : ""} key={id} onClick={() => id === "reading" ? onStart() : onNavigate(id)} type="button">{label}</button>
        ))}
        <Link href="/about">关于塔罗</Link>
      </nav>
      <button className="header-cta" onClick={onStart} type="button"><Sparkles size={16} />聆听启示</button>
      <button className="menu-button" onClick={onMenu} type="button" aria-label="展开导航">{mobileNav ? <X /> : <Menu />}</button>
    </header>
  );
}

function CelestialBackdrop() {
  return <div className="celestial-backdrop" aria-hidden="true"><span className="orb orb-one" /><span className="orb orb-two" /><span className="constellation c-one">✦ · · ✧ · ✦</span><span className="constellation c-two">✧ · ✦ · · ✧</span></div>;
}

function HomeView({ onStart, onLibrary }: { onStart: () => void; onLibrary: () => void }) {
  return (
    <>
      <section className="hero section-frame">
        <div className="hero-copy">
          <p className="section-kicker"><Star size={14} /> 在象征中遇见自己</p>
          <h1>月光落在牌面，<br /><em>答案浮出心底。</em></h1>
          <p className="hero-lead">塔罗不是命运的判决，而是一面由 78 个原型组成的镜子。带着一个真实的问题，在图像、直觉与 AI 的共同解读中，看见被忽略的线索。</p>
          <div className="hero-actions">
            <button className="button-primary" onClick={onStart} type="button"><WandSparkles size={18} />开始一次占卜<ArrowRight size={17} /></button>
            <button className="button-secondary" onClick={onLibrary} type="button"><LibraryBig size={17} />浏览完整牌库</button>
          </div>
          <div className="trust-row"><span><ShieldCheck size={15} />问题先经 AI 校验</span><span><Feather size={15} />仅保存最近一次</span><span><Moon size={15} />理性参考，不作宿命论</span></div>
        </div>
        <div className="hero-oracle" aria-hidden="true">
          <div className="moon-halo"><div className="moon-disc"><span>☾</span></div></div>
          <div className="floating-card card-left"><span>III</span><b>THE EMPRESS</b></div>
          <div className="floating-card card-center"><span>XVII</span><b>THE STAR</b></div>
          <div className="floating-card card-right"><span>XVIII</span><b>THE MOON</b></div>
        </div>
      </section>

      <section className="intro-section section-frame">
        <div className="section-heading"><p className="section-kicker"><BookOpen size={14} /> 塔罗的文化脉络</p><h2>从纸牌游戏，到心灵象征之书</h2><p>塔罗约在 15 世纪欧洲出现，最初用于纸牌游戏。18 世纪后，它逐渐与神秘学、占星和卡巴拉建立联系。今天，更多人把它作为反思工具：不预测唯一未来，而是理解当下如何塑造未来。</p></div>
        <div className="culture-grid">
          <article><span>01</span><Sun /><h3>大阿尔卡纳</h3><p>22 张牌描绘“愚人之旅”，从出发、试炼到整合，对应人生的重要课题与转折。</p></article>
          <article><span>02</span><Sparkles /><h3>小阿尔卡纳</h3><p>56 张牌分为权杖、圣杯、宝剑与星币，映照行动、情感、思想与现实资源。</p></article>
          <article><span>03</span><Moon /><h3>正位与逆位</h3><p>同一原型在不同方向呈现流动与受阻、显意识与阴影，让解读保留必要的复杂度。</p></article>
        </div>
      </section>

      <section className="method-section section-frame">
        <div className="section-heading centered"><p className="section-kicker"><Compass size={14} /> 一次完整的占卜</p><h2>先辨清问题，再翻开牌面</h2></div>
        <div className="method-line">
          {["选择身份与问题类型", "输入真实问题", "AI 检查匹配度", "选择占卜深度", "亲手选牌或一键抽取", "获得综合解读"].map((item, index) => <div key={item}><span>{String(index + 1).padStart(2, "0")}</span><p>{item}</p></div>)}
        </div>
        <button className="text-link" onClick={onStart} type="button">现在开始 <ArrowRight size={16} /></button>
      </section>
    </>
  );
}

function ReadingView(props: {
  activeDepth: (typeof DEPTHS)[number];
  activeType: (typeof QUESTION_TYPES)[number];
  busy: boolean;
  cards: DrawnCard[];
  deckOrder: ExtendedCard[];
  depth: Depth;
  error: string;
  identity: UserIdentityId | null;
  onAutoPick: () => void;
  onBack: () => void;
  onDepth: (depth: Depth) => void;
  onQuestion: (value: string) => void;
  onRandomQuestion: () => void;
  onIdentity: (value: UserIdentityId) => void;
  onQuestionType: (value: QuestionTypeId) => void;
  onReset: () => void;
  onReveal: () => void;
  onSelect: (index: number) => void;
  onValidate: (event: FormEvent) => void;
  picked: number[];
  positions: string[];
  question: string;
  questionType: QuestionTypeId;
  questionTypeSelected: boolean;
  reading: ApiReading | null;
  stage: Stage;
  validation: ValidationResult | null;
}) {
  return (
    <section className="reading-page section-frame">
      <div className="page-heading"><p className="section-kicker"><Moon size={14} /> 静心 · 提问 · 抽牌</p><h1>向牌面提出一个真实的问题</h1><p>先选择当前身份与问题类型，找到更贴近生活的提问；AI 会再判断问题是否有效、信息是否完整且与类型一致。</p></div>
      <div className="stepper" aria-label="占卜进度">
        {["question", "depth", "draw", "result"].map((item, index) => <div className={(["question", "depth", "draw", "result"].indexOf(props.stage) >= index) ? "is-active" : ""} key={item}><span>{index + 1}</span><p>{["确认问题", "选择深度", "抽取牌面", "查看解读"][index]}</p></div>)}
      </div>
      {props.stage !== "question" && <div className="stage-back-row"><button disabled={props.busy} onClick={props.onBack} type="button"><ArrowLeft />回到上一步</button></div>}

      {props.stage === "question" && (
        <form className="ritual-panel question-panel" onSubmit={props.onValidate}>
          <div className="panel-title"><span>01</span><div><h2>选择你的当前身份</h2><p>我们会据此匹配更贴近你生活处境的问题。</p></div></div>
          <div className="identity-types">
            {USER_IDENTITIES.map((item) => {
              const Icon = IDENTITY_META[item.id].icon;
              return <button className={props.identity === item.id ? "is-selected" : ""} key={item.id} onClick={() => props.onIdentity(item.id)} type="button"><Icon /><span><b>{item.label}</b><small>{item.description}</small></span>{props.identity === item.id && <Check className="identity-check" />}</button>;
            })}
          </div>
          <div className="panel-title question-type-title"><span>02</span><div><h2>选择问题类型</h2><p>{props.identity ? "请选择一种观察角度与对应牌位。" : "请先选择你的当前身份。"}</p></div></div>
          <div className="question-types">
            {QUESTION_TYPES.map((type) => {
              const meta = TYPE_META[type.id];
              const Icon = meta.icon;
              return <button className={props.questionType === type.id && props.questionTypeSelected ? "is-selected" : ""} disabled={!props.identity} key={type.id} onClick={() => props.onQuestionType(type.id)} type="button"><Icon /><b>{type.label}</b><span>{meta.caption}</span>{props.questionType === type.id && props.questionTypeSelected && <Check className="type-check" />}</button>;
            })}
          </div>
          <div className="question-input">
            <span>03</span>
            <label htmlFor="tarot-question"><b>写下你的问题</b><small>{props.questionTypeSelected ? props.activeType.microcopy : "选择问题类型后，我们会为你匹配合适的问题"}</small></label>
            <textarea disabled={!props.identity || !props.questionTypeSelected} id="tarot-question" maxLength={240} value={props.question} onChange={(event) => props.onQuestion(event.target.value)} placeholder={!props.identity ? "请先选择你的当前身份" : props.questionTypeSelected ? props.activeType.placeholder : "请先选择问题类型"} rows={4} />
            <div className="question-tools">
              <button className="random-question-button" disabled={!props.identity || !props.questionTypeSelected} onClick={props.onRandomQuestion} type="button"><Dices />不知道问什么？随机生成一个问题</button>
              <i>{props.question.length} / 240</i>
            </div>
          </div>
          {props.validation && !props.validation.valid && <div className="validation-box is-invalid"><X /><div><b>暂时不能抽牌</b><p>{props.validation.reason}</p>{props.validation.suggestion && <span>建议：{props.validation.suggestion}</span>}</div></div>}
          {props.error && <p className="form-error">{props.error}</p>}
          <button className="button-primary wide-button" disabled={!props.identity || !props.questionTypeSelected || props.busy || props.question.trim().length < 4} type="submit">{props.busy ? <Loader2 className="spin" /> : <ShieldCheck />} {props.busy ? "正在辨认问题" : "校验问题并继续"}<ArrowRight /></button>
        </form>
      )}

      {props.stage === "depth" && (
        <div className="ritual-panel">
          <div className="validation-box is-valid"><Check /><div><b>问题有效，可以进入抽牌</b><p>{props.question}</p>{props.validation?.suggestion && <span>{props.validation.suggestion}</span>}</div></div>
          <div className="panel-title"><span>02</span><div><h2>选择占卜深度</h2><p>牌阵结构由“{props.activeType.label}”自动确定，深度决定抽取张数。</p></div></div>
          <div className="depth-grid">{DEPTHS.map((item) => <button key={item.id} onClick={() => props.onDepth(item.id)} type="button"><span>{item.eyebrow}</span><div className="depth-count">{item.count}<small>张</small></div><h3>{item.title}</h3><p>{item.description}</p><i>选择此牌阵 <ArrowRight /></i></button>)}</div>
        </div>
      )}

      {props.stage === "draw" && (
        <div className="ritual-panel draw-panel">
          <div className="draw-heading"><div><p className="section-kicker"><Sparkles size={14} /> {props.activeDepth.eyebrow} · {props.activeType.label}</p><h2>从牌阵中选择 {props.activeDepth.count} 张牌</h2><p>在可见牌阵中完成直觉选择；翻牌时会从完整 78 张牌库中独立随机抽取实际牌面。已选择 {props.picked.length} / {props.activeDepth.count}。</p></div><button className="button-secondary" onClick={props.onAutoPick} type="button"><RefreshCcw size={16} />一键抽取</button></div>
          <div className={`deck-fan ${props.activeDepth.count === 10 ? "is-deep" : ""}`}>{props.deckOrder.slice(0, 30).map((card, index) => <button aria-label={`选择第 ${index + 1} 张牌`} className={props.picked.includes(index) ? "deck-card is-picked" : "deck-card"} key={`${card.id}-${index}`} onClick={() => props.onSelect(index)} type="button"><span className="card-back-symbol">☾</span>{props.picked.includes(index) && <i>{props.picked.indexOf(index) + 1}</i>}</button>)}</div>
          {props.error && <p className="form-error">{props.error}</p>}
          <button className="button-primary wide-button reveal-button" disabled={props.picked.length !== props.activeDepth.count || props.busy} onClick={props.onReveal} type="button">{props.busy ? <Loader2 className="spin" /> : <WandSparkles />} {props.busy ? "正在聆听牌意" : "翻开牌面，开始解读"}</button>
        </div>
      )}

      {props.stage === "result" && props.reading && <ResultView cards={props.cards} depth={props.depth} mode={props.reading.mode} notice={props.reading.notice} question={props.question} reading={props.reading.reading} onReset={props.onReset} />}
    </section>
  );
}

function TarotCardImage({ card, compact = false }: { card: ExtendedCard & Partial<DrawnCard>; compact?: boolean }) {
  const reversed = card.orientation === "reversed";
  return <div className={reversed ? "card-visual is-reversed" : "card-visual"}><div className="image-wrap"><Image alt={`${card.name}${reversed ? "逆位" : "正位"}`} fill sizes={compact ? "150px" : "(max-width: 640px) 44vw, 240px"} src={cardImage(card)} /></div>{card.position && <span className="position-badge">{card.position}</span>}</div>;
}

function ResultView({ cards, depth, mode, notice, question, reading, onReset }: { cards: DrawnCard[]; depth: Depth; mode: string; notice?: string; question: string; reading: Reading; onReset: () => void }) {
  return <div className="result-wrap">
    <div className="result-heading"><p className="section-kicker"><Sparkles size={14} /> {mode === "ai" ? "AI 深度解读" : "本地基础解读"}</p><h2>牌面已回应你的问题</h2><blockquote>“{question}”</blockquote>{notice && <p className="result-notice">{notice}</p>}</div>
    <div className={`revealed-cards ${depth === "deep" ? "is-celtic" : ""}`}>{cards.map((card) => <article key={`${card.position}-${card.id}`}><TarotCardImage card={card as ExtendedCard & DrawnCard} /><div><span>{card.orientation === "upright" ? "正位" : "逆位"}</span><h3>{card.name}</h3><p>{card.nameEn}</p><small>{(card.orientation === "upright" ? card.keywords : card.shadow).join(" · ")}</small></div></article>)}</div>
    <div className="interpretation-card"><div className="interpretation-title"><Moon /><div><span>整体能量</span><h2>综合解读</h2></div></div><p className="overview-text">{reading.overview}</p><div className="card-readings">{reading.cardReadings.map((item, index) => <article key={`${item.position}-${index}`}><span>{String(index + 1).padStart(2, "0")}</span><div><small>{item.position}</small><h3>{item.cardName} · {item.orientation === "upright" ? "正位" : "逆位"}</h3><p>{item.meaning}</p></div></article>)}</div><div className="advice-grid"><section><h3><Compass />行动建议</h3><p>{reading.advice}</p></section><section><h3><Feather />留给你的问题</h3><p>{reading.reflection}</p></section></div><p className="caution"><ShieldCheck />{reading.caution}</p></div>
    <button className="button-secondary center-button" onClick={onReset} type="button"><RefreshCcw size={16} />开始新的占卜</button>
  </div>;
}

function LibraryView() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const [selected, setSelected] = useState<ExtendedCard | null>(null);
  const cards = useMemo(() => (TAROT_DECK as ExtendedCard[]).filter((card) => {
    const group = card.arcana === "major" ? "major" : card.suit;
    const matchesFilter = filter === "all" || group === filter;
    const keyword = query.trim().toLowerCase();
    const matchesQuery = !keyword || `${card.name} ${card.nameEn} ${card.keywords.join(" ")} ${card.shadow.join(" ")}`.toLowerCase().includes(keyword);
    return matchesFilter && matchesQuery;
  }), [filter, query]);
  return <section className="library-page section-frame">
    <div className="page-heading"><p className="section-kicker"><LibraryBig size={14} /> 78 张象征原型</p><h1>塔罗牌库</h1><p>从大阿尔卡纳的人生旅程，到四组小阿尔卡纳的日常经验。搜索牌名或关键词，查看每张牌的正逆位含义。</p></div>
    <div className="library-toolbar"><label><Search /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="搜索牌名、英文名或关键词" /></label><div className="filter-chips">{[["all", "全部 78"], ["major", "大阿尔卡纳"], ["wands", "权杖"], ["cups", "圣杯"], ["swords", "宝剑"], ["pentacles", "星币"]].map(([id, label]) => <button className={filter === id ? "is-active" : ""} key={id} onClick={() => setFilter(id)} type="button">{label}</button>)}</div></div>
    <div className="library-summary"><span>当前显示 {cards.length} 张牌</span><i>点击牌面查看详细信息</i></div>
    <div className="card-library-grid">{cards.map((card) => <button key={card.id} onClick={() => setSelected(card)} type="button"><TarotCardImage card={card} compact /><div><small>{SUIT_LABELS[card.arcana === "major" ? "major" : card.suit || "major"]}</small><h2>{card.name}</h2><p>{card.nameEn}</p><span>{card.keywords.slice(0, 3).join(" · ")}</span></div></button>)}</div>
    {selected && <div className="modal-backdrop" role="presentation" onMouseDown={() => setSelected(null)}><article className="card-modal" role="dialog" aria-modal="true" onMouseDown={(event) => event.stopPropagation()}><button className="modal-close" onClick={() => setSelected(null)} type="button" aria-label="关闭"><X /></button><TarotCardImage card={selected} /><div className="modal-copy"><p className="section-kicker">{SUIT_LABELS[selected.arcana === "major" ? "major" : selected.suit || "major"]}</p><h2>{selected.name}</h2><em>{selected.nameEn}</em><p className="card-description">{selected.description || selected.essence}</p><section><h3><Sun />正位</h3><b>{selected.keywords.join(" · ")}</b><p>{selected.uprightMeaning || selected.essence}</p></section><section><h3><Moon />逆位</h3><b>{selected.shadow.join(" · ")}</b><p>{selected.reversedMeaning || `这张牌的能量可能受阻、内化或走向过度。${selected.essence}`}</p></section></div></article></div>}
  </section>;
}

function HistoryView({ record, onClear, onStart }: { record: SavedReading | null; onClear: () => void; onStart: () => void }) {
  if (!record) return <section className="history-page section-frame"><div className="page-heading"><p className="section-kicker"><History size={14} /> 本地记录</p><h1>最近一次解读</h1></div><div className="empty-history"><Moon /><h2>这里还没有牌面留下的痕迹</h2><p>网站只在当前浏览器中保存最近一次完整占卜，不会上传你的历史记录。</p><button className="button-primary" onClick={onStart} type="button">开始第一次占卜<ArrowRight /></button></div></section>;
  const type = QUESTION_TYPES.find((item) => item.id === record.questionType);
  return <section className="history-page section-frame"><div className="page-heading"><p className="section-kicker"><History size={14} /> 本地记录</p><h1>最近一次解读</h1><p>记录仅保存在当前浏览器；新的占卜会覆盖这一条。</p></div><div className="history-record"><div className="history-meta"><span>{new Date(record.createdAt).toLocaleString("zh-CN")}</span><i>{type?.label} · {record.spreadTitle}</i><button onClick={onClear} type="button">删除记录</button></div><blockquote>“{record.question}”</blockquote><div className="history-cards">{record.cards.map((card) => <div key={`${card.position}-${card.id}`}><TarotCardImage card={card as ExtendedCard & DrawnCard} compact /><span>{card.name} · {card.orientation === "upright" ? "正位" : "逆位"}</span></div>)}</div><div className="history-reading"><h2>综合解读</h2><p>{record.reading.overview}</p><h3>行动建议</h3><p>{record.reading.advice}</p></div><button className="button-secondary center-button" onClick={onStart} type="button"><RefreshCcw size={16} />重新占卜</button></div></section>;
}

function Footer({ onNavigate }: { onNavigate: (view: View) => void }) {
  return <footer><div className="footer-brand"><span className="brand-seal"><Moon size={18} /></span><div><b>月隐塔罗</b><p>以古老象征照见当下，以清醒意志选择未来。</p></div></div><div className="footer-links"><Link href="/about">关于塔罗</Link><button onClick={() => onNavigate("library")} type="button">完整牌库</button><button onClick={() => onNavigate("history")} type="button">最近解读</button></div><p className="footer-note">塔罗解读仅供自我探索与娱乐参考，不替代医疗、法律、财务及心理专业意见。</p><div className="footer-copyright" aria-label="作者与版权"><span className="author-mark">J</span><span><b>Jackle</b><small>© 2026 · 保留所有权利</small></span></div></footer>;
}
