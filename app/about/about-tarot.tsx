"use client";

import {
  ArrowRight,
  BookOpen,
  CircleHelp,
  Compass,
  Feather,
  History,
  Layers3,
  Menu,
  Moon,
  ShieldCheck,
  Sparkles,
  Star,
  Sun,
  WandSparkles,
  X
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const HISTORY = [
  {
    date: "15 世纪",
    title: "先是纸牌游戏",
    body: "目前所知的早期塔罗出现在意大利北部。它在普通花色牌之外加入一组王牌，最初主要用于一种吃墩类纸牌游戏，并不是为了占卜而发明。"
  },
  {
    date: "18—19 世纪",
    title: "走入神秘学世界",
    body: "欧洲神秘学作者开始把塔罗与占星、卡巴拉等象征系统联系起来，牌面也逐渐有了今天熟悉的占卜含义。"
  },
  {
    date: "1909 年前后",
    title: "RWS 牌组影响至今",
    body: "亚瑟·爱德华·韦特策划、帕梅拉·科尔曼·史密斯绘制的牌组，为小阿尔卡纳加入完整场景，让初学者也能从画面直观理解牌意。"
  },
  {
    date: "今天",
    title: "成为一种反思语言",
    body: "有人把塔罗用于占卜，也有人把它当成记录情绪、整理问题和打开新视角的工具。不同用法可以共存，但都不应代替现实判断。"
  }
];

const SUITS = [
  {
    icon: "♣",
    name: "权杖",
    element: "火",
    theme: "行动、热情、创造力",
    prompt: "我真正想推动什么？"
  },
  {
    icon: "♧",
    name: "圣杯",
    element: "水",
    theme: "情感、关系、直觉",
    prompt: "我正在感受什么？"
  },
  {
    icon: "♠",
    name: "宝剑",
    element: "风",
    theme: "思想、沟通、冲突",
    prompt: "我的想法如何影响选择？"
  },
  {
    icon: "◆",
    name: "星币",
    element: "土",
    theme: "现实、资源、身体与工作",
    prompt: "现实中有哪些条件？"
  }
];

const READING_STEPS = [
  ["01", "提出问题", "越具体、越聚焦自己能做什么，解读越有帮助。"],
  ["02", "确定牌阵", "每个位置都有任务，例如“现状”“阻碍”“建议”。"],
  ["03", "洗牌与抽牌", "随机抽取打破惯性，让意料之外的图像进入思考。"],
  ["04", "阅读象征", "综合画面、关键词、正逆位、牌阵位置与提问背景。"],
  ["05", "形成行动", "把抽象启示落到一个可验证、可调整的小行动上。"]
];

const FAQS = [
  {
    question: "塔罗牌是什么？",
    answer:
      "塔罗是一套通常由 78 张牌组成的图像与象征系统。它最初是纸牌游戏，后来才发展出占卜用途。今天，你可以把它理解为一面“会提出问题的镜子”：牌不会替你做决定，却能借由人物、场景和原型，帮助你看见被忽略的情绪、矛盾与可能性。"
  },
  {
    question: "算塔罗牌准不准？",
    answer:
      "目前没有可靠的科学证据证明塔罗能稳定、准确地预测未来。人觉得“很准”，有时来自牌面确实触发了贴合处境的联想，也可能受到确认偏误、宽泛描述和解读者引导的影响。更稳妥的用法，是把“准”理解为：它是否帮你说清问题、发现盲点，并做出更清醒的行动。"
  },
  {
    question: "同样的问题抽到不同的牌，为什么会有不同解答？",
    answer:
      "因为抽牌本身具有随机性，解读也取决于提问时的背景、牌阵位置、牌与牌之间的关系，以及你当下注意到的细节。不同牌更像从不同角度照向同一个问题：一次强调情绪，一次强调现实条件，另一次可能提醒沟通方式。它们不一定互相否定，而是在提供不同观察切面。"
  },
  {
    question: "可以对同一个问题反复抽牌吗？",
    answer:
      "可以，但短时间内反复抽到“满意答案”为止，通常只会增加混乱。更建议记录第一次解读，先采取一个行动或等待现实出现新信息；当问题、条件或你的选择真正发生变化后，再重新提问。"
  },
  {
    question: "逆位一定代表坏事吗？",
    answer:
      "不一定。逆位常用来表示能量受阻、转向内在、表现过度或尚未成熟。它可能是提醒，也可能是“需要换一种方式”的信号。正位同样不全是好事：任何能量走向极端，都可能带来问题。"
  },
  {
    question: "抽到死神、恶魔或高塔，需要害怕吗？",
    answer:
      "通常不需要按字面理解。死神常与结束和转变有关；恶魔常提醒依赖、执念或受困模式；高塔多指旧结构被冲击、真相显露。它们的画面强烈，是为了让人正视变化，并不等于现实中一定会发生灾难。"
  },
  {
    question: "怎样提出一个更好的塔罗问题？",
    answer:
      "把问题聚焦在你自己和可行动的部分。与其问“他什么时候一定会回来？”，不如问“我该如何看待这段关系，并照顾好自己的需要？”；与其问“我会不会成功？”，不如问“目前最值得投入的方向和主要阻碍是什么？”"
  },
  {
    question: "线上抽牌或 AI 解读可信吗？",
    answer:
      "线上随机抽牌与实体洗牌一样，都可以产生不可预先知道的组合；AI 擅长整理牌义和语言，但它不了解所有现实细节，也可能产生过度概括或错误联想。请把结果当作讨论材料，而不是权威结论，并以事实、专业意见和你的判断作最终依据。"
  },
  {
    question: "哪些问题不适合只问塔罗？",
    answer:
      "涉及疾病诊断、用药、法律责任、重大投资、人身安全和严重心理困扰的问题，都不应只依赖塔罗。遇到这些情况，请优先联系医生、律师、持牌心理专业人士、财务顾问或当地紧急支持。"
  }
];

export default function AboutTarot() {
  const [mobileNav, setMobileNav] = useState(false);

  return (
    <div className="site-shell about-shell">
      <div className="celestial-backdrop" aria-hidden="true">
        <span className="orb orb-one" />
        <span className="orb orb-two" />
        <span className="constellation c-one">✦ · · ✧ · ✦</span>
        <span className="constellation c-two">✧ · ✦ · · ✧</span>
      </div>

      <header className="site-header">
        <Link className="brand" href="/" aria-label="返回首页">
          <span className="brand-seal"><Moon size={19} /></span>
          <span><b>月隐塔罗</b><small>LUNAR ARCANA</small></span>
        </Link>
        <nav className={mobileNav ? "main-nav is-open" : "main-nav"} aria-label="主导航">
          <Link href="/">首页</Link>
          <Link href="/?view=reading">开始占卜</Link>
          <Link href="/?view=library">塔罗牌库</Link>
          <Link href="/?view=history">最近解读</Link>
          <Link className="is-active" href="/about">关于塔罗</Link>
        </nav>
        <Link className="header-cta" href="/?view=reading"><Sparkles size={16} />聆听启示</Link>
        <button
          className="menu-button"
          onClick={() => setMobileNav((value) => !value)}
          type="button"
          aria-label={mobileNav ? "收起导航" : "展开导航"}
        >
          {mobileNav ? <X /> : <Menu />}
        </button>
      </header>

      <main>
        <section className="about-hero section-frame">
          <div className="about-hero-copy">
            <p className="section-kicker"><BookOpen size={14} /> 一份写给好奇者的塔罗指南</p>
            <h1>认识塔罗，<em>不迷信塔罗。</em></h1>
            <p>
              它不是一台预告命运的机器，而是一套有数百年历史的图像语言。
              当你带着真实的问题翻开牌面，塔罗最有价值的地方，是帮助你换一个角度理解当下。
            </p>
            <div className="hero-actions">
              <Link className="button-primary" href="/?view=reading">
                <WandSparkles size={18} />带着理解开始占卜<ArrowRight size={17} />
              </Link>
              <a className="button-secondary" href="#faq">
                <CircleHelp size={17} />直接看常见问题
              </a>
            </div>
          </div>
          <div className="about-orbit" aria-hidden="true">
            <span className="orbit-label orbit-major">22<small>大阿尔卡纳</small></span>
            <span className="orbit-core"><Moon /><b>78</b><small>张象征之牌</small></span>
            <span className="orbit-label orbit-minor">56<small>小阿尔卡纳</small></span>
          </div>
        </section>

        <nav className="about-index section-frame" aria-label="本页目录">
          <span>快速浏览</span>
          <a href="#history">历史</a>
          <a href="#structure">牌组结构</a>
          <a href="#reading">如何解读</a>
          <a href="#faq">常见问题</a>
          <a href="#boundaries">理性边界</a>
        </nav>

        <section className="about-section section-frame" id="history">
          <div className="about-section-heading">
            <p className="section-kicker"><History size={14} /> 从游戏到象征系统</p>
            <h2>塔罗并非生来就用于占卜</h2>
            <p>
              把历史和后来的神秘学解释分开来看，反而更容易理解塔罗为何如此迷人：
              它先是一种纸牌，后来才被一代代人赋予新的文化意义。
            </p>
          </div>
          <div className="history-timeline">
            {HISTORY.map((item) => (
              <article key={item.date}>
                <span>{item.date}</span>
                <div><h3>{item.title}</h3><p>{item.body}</p></div>
              </article>
            ))}
          </div>
        </section>

        <section className="about-section structure-section" id="structure">
          <div className="section-frame">
            <div className="about-section-heading centered">
              <p className="section-kicker"><Layers3 size={14} /> 一副标准塔罗的结构</p>
              <h2>78 张牌，两种观察尺度</h2>
              <p>大阿尔卡纳像人生的“大章节”，小阿尔卡纳则把镜头拉近到日常生活。</p>
            </div>
            <div className="arcana-grid">
              <article className="arcana-card major-card">
                <div className="arcana-number">22</div>
                <span>MAJOR ARCANA</span>
                <h3>大阿尔卡纳</h3>
                <p>
                  从 0 号“愚人”到 21 号“世界”，常被理解为一段成长旅程。
                  它们谈论选择、关系、失去、转变、整合等影响较深的人生主题。
                </p>
                <small>看见：这件事背后的核心课题</small>
              </article>
              <article className="arcana-card minor-card">
                <div className="arcana-number">56</div>
                <span>MINOR ARCANA</span>
                <h3>小阿尔卡纳</h3>
                <p>
                  由四个花色组成，每个花色有 1—10 的数字牌，以及侍从、骑士、王后、国王四张宫廷牌，
                  描绘情绪、工作、沟通和行动中的具体处境。
                </p>
                <small>看见：事情正在怎样发生</small>
              </article>
            </div>
            <div className="suit-grid">
              {SUITS.map((suit) => (
                <article key={suit.name}>
                  <div><span>{suit.icon}</span><small>{suit.element}</small></div>
                  <h3>{suit.name}</h3>
                  <p>{suit.theme}</p>
                  <blockquote>{suit.prompt}</blockquote>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="about-section section-frame" id="reading">
          <div className="about-section-heading">
            <p className="section-kicker"><Compass size={14} /> 一次解读如何形成</p>
            <h2>牌义不是查字典，而是读一段关系</h2>
            <p>
              同一张牌放在不同问题、不同牌位和不同组合中，重点会改变。
              好的解读会交代依据，也会把选择权留给提问者。
            </p>
          </div>
          <div className="reading-process">
            {READING_STEPS.map(([number, title, body]) => (
              <article key={number}>
                <span>{number}</span>
                <div><h3>{title}</h3><p>{body}</p></div>
              </article>
            ))}
          </div>
          <aside className="meaning-formula">
            <Sparkles />
            <div>
              <span>一段解读通常来自</span>
              <p>牌面象征 ＋ 正逆位 ＋ 牌阵位置 ＋ 相邻牌关系 ＋ 提问背景</p>
            </div>
          </aside>
        </section>

        <section className="about-section faq-section" id="faq">
          <div className="section-frame faq-layout">
            <div className="about-section-heading">
              <p className="section-kicker"><CircleHelp size={14} /> 常见问题</p>
              <h2>好奇、怀疑，都可以带进来</h2>
              <p>
                塔罗不需要建立在盲目信任上。理解它能做什么、不能做什么，
                才能让一次解读真正服务于你。
              </p>
            </div>
            <div className="faq-list">
              {FAQS.map((item, index) => (
                <details key={item.question} open={index === 0}>
                  <summary><span>{String(index + 1).padStart(2, "0")}</span>{item.question}<b>＋</b></summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="about-section section-frame" id="boundaries">
          <div className="boundaries-card">
            <div className="boundary-symbol"><ShieldCheck /></div>
            <div>
              <p className="section-kicker">清醒地使用象征</p>
              <h2>让塔罗提供视角，不替你交出方向盘</h2>
              <p>
                一次负责任的解读应该帮助你扩大选择，而不是制造恐惧、依赖或“注定如此”的感觉。
                现实证据、专业意见、个人价值观和承担后果的能力，始终比任何一张牌更重要。
              </p>
              <ul>
                <li><Sun />把牌意写成可验证的观察，而不是绝对预言。</li>
                <li><Feather />允许自己不同意某个解读，也允许未来发生变化。</li>
                <li><ShieldCheck />医疗、法律、财务、安全和心理危机问题优先求助专业人士。</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="about-cta section-frame">
          <Star />
          <p className="section-kicker">现在，你已经知道牌面如何说话</p>
          <h2>带着一个更好的问题，<br />开始一次清醒的探索。</h2>
          <Link className="button-primary" href="/?view=reading">
            开始占卜<ArrowRight size={17} />
          </Link>
        </section>
      </main>

      <footer>
        <div className="footer-brand">
          <span className="brand-seal"><Moon size={18} /></span>
          <div><b>月隐塔罗</b><p>以古老象征照见当下，以清醒意志选择未来。</p></div>
        </div>
        <div className="footer-links">
          <Link href="/about">关于塔罗</Link>
          <Link href="/?view=library">完整牌库</Link>
          <Link href="/?view=history">最近解读</Link>
        </div>
        <p className="footer-note">
          历史部分参考 The Metropolitan Museum of Art 与 Victoria and Albert Museum 的馆藏研究。
          塔罗解读仅供自我探索与娱乐参考。
        </p>
        <div className="footer-copyright" aria-label="作者与版权">
          <span className="author-mark">J</span>
          <span><b>Jackle</b><small>© 2026 · 保留所有权利</small></span>
        </div>
      </footer>
    </div>
  );
}
