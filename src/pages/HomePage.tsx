// The homepage. Approved by the owner on 2026-10-31 ("Make this the new home page") from version I of the mock-up at
// /home_mockup6 (HomePageMockup6.tsx, kept as the place to try further changes first): the city of chapters on the moving
// word wall with the six doorway squares beside it, the guide, the four parts under pointed banners, the questions, the gold
// marquee, the sources, Close to home, and Scroll A's blessing before the footer. The city's corners have no towers (from /home_mockup8, owner, 2026-10-31). Earlier homepage: approved 2026-10-22 from
// /home_mockup2. The opening and the closing scroll live in pages/mockup/home-openings/.
// Book tags (the ribbon call to action in each block) follow one rule from 2026-11-27: every part opens with a tag in
// its own banner colour, and the blocks under it keep a family that works with it. 01 gold -> salmon -> teal,
// 02 purple -> gold -> salmon -> teal, 03 blue -> violet -> teal (nothing warm against the blue), 04 gold -> purple -> green.
// Apologetics (03) is ONE section like the other parts (owner, 2026-11-27): the opening block carries the orbit, the
// facts and a bookmark tag, the six connected fields follow as library-style cards (the marks are drawn like /library's
// collection marks), then the trail of other ways in, Across beliefs and The debate room. No separate "There is more to
// explore" heading, no rules around the opening block, and the part is blue (prophets) like its banner.
import { BannerVerse } from "@/components/home/BannerVerses";
import { HOME_FIELDS, HOME_PREVIEWS, HOME_STUDIES, HOME_TOPICS } from "@/components/home/collection-data";
import "@/components/home/home-hub.css";
import "@/components/home/home-landing-options.css";
import "@/components/home/home-phone.css";
import { DebateScene, FieldMark, WorldviewsScene } from "@/components/home/HomeApologeticsScenes";
import { HomeArtwork, QuestionOrbit } from "@/components/home/HomeArtwork";
import { SectionBanner } from "@/components/home/HomeBanner";
import { usePauseOffscreen } from "@/lib/pause-offscreen";
import { CHAPTER_COUNT, ChaptersScene, ListenScene } from "@/components/home/HomeBibleScenes";
import { BibleScene, FeatureBlock, StudyScene } from "@/components/home/HomeFeatureArt";
import { FellowshipScene } from "@/components/home/HomeResourceScenes";
import { AtlasScene, TheologyScene } from "@/components/home/HomeStudyScenes";
import { LongCopyScene } from "@/components/home/mockups/AcademicMockups";
import { DeskScene } from "@/components/home/mockups/LearningMockups";
import { WayfinderScene } from "@/components/home/mockups/LifeMockups";
import { LancetsScene } from "@/components/home/mockups/OverviewMockupsMore";
import { Verse } from "@/components/Verse";
import { useCatalog } from "@/lib/catalog";
import { lastReadPath } from "@/lib/last-read";
import { formatNumber } from "@/lib/site-format";
import { useMediaQuery } from "@/lib/useMediaQuery";
import { ArrowRight, ArrowUpRight, BookMarked, BookOpen, GitBranch, Globe, Headphones, Landmark, LayoutGrid, LifeBuoy, Map, MessageCircle, NotebookPen, Scale, Signpost, Telescope, Users } from "lucide-react";
import { useContext, useLayoutEffect, useRef, useState, type CSSProperties, type MouseEvent as ReactMouseEvent, type ReactNode, type PointerEvent as ReactPointerEvent } from "react";
import { Link, useSearchParams } from "react-router-dom";
import "./home/home-mockup.css";
import { HomeGuide } from "./home/HomeGuide";
import { HomeNearby } from "./home/HomeNearby";
import { HomeQuiz } from "./home/HomeQuiz";
import { HomeSources } from "./home/HomeSources";
import { GoldMarquee } from "./mockup/home-openings/HomeOpenings";
import { Opening6 } from "./mockup/home-openings/HomeOpenings6";
import { ScrollBlessing } from "./mockup/home-openings/HomeOpenings6Blessing";
import { BrickCity } from "./mockup/home-openings/HomeOpenings6Chapters.shared";

const tint = (color: string) => ({ "--home-color": `var(--${color})` } as CSSProperties);

function SectionHeading({ number, level = "h2", label, title, children, to, action }: { number?: string; level?: "h2" | "h3"; label: string; title: ReactNode; children: ReactNode; to: string; action: string }) {
  const Heading = level;
  return <header className="home-section-heading"><div><p className="home-eyebrow">{number && <span>{number}</span>}{label}</p><Heading>{title}</Heading><p>{children}</p></div><Link className="home-text-link" to={to}>{action}<ArrowUpRight size={17} aria-hidden /></Link></header>;
}

function PreviewMarquee() {
  const [paused, setPaused] = useState(false);
  const [copies, setCopies] = useState(2);
  const viewport = useRef<HTMLDivElement>(null);
  const firstGroup = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const frame = viewport.current;
    const group = firstGroup.current;
    if (!frame || !group) return;
    const measure = () => {
      const width = group.getBoundingClientRect().width;
      if (!width) return;
      // Keep one complete sequence beyond the visible width at every animation phase.
      setCopies(Math.max(2, Math.ceil(frame.clientWidth / width) + 1));
      frame.style.setProperty("--home-marquee-shift", `${-width}px`);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(frame);
    observer.observe(group);
    return () => observer.disconnect();
  }, []);
  // Mouse drag: hold the strip's scroll animation, move it by hand, and let it carry on from there on release.
  // Touch keeps the native scrolling it already has; a drag never counts as a click on a card.
  const drag = useRef<{ x: number; time: number; moved: boolean } | null>(null);
  const dragged = useRef(false);
  const trackAnimation = () => viewport.current?.querySelector(".home-marquee-track")?.getAnimations()[0];
  const startDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    const animation = trackAnimation();
    if (event.pointerType !== "mouse" || event.button !== 0 || !animation) return;
    drag.current = { x: event.clientX, time: Number(animation.currentTime ?? 0), moved: false };
    dragged.current = false;
    if (viewport.current) viewport.current.dataset.dragging = "true";
  };
  const moveDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    const state = drag.current, animation = trackAnimation(), width = firstGroup.current?.getBoundingClientRect().width;
    if (!state || !animation || !width) return;
    const dx = event.clientX - state.x;
    if (!state.moved && Math.abs(dx) > 4) { state.moved = true; event.currentTarget.setPointerCapture(event.pointerId); }
    if (!state.moved) return;
    const duration = Number(animation.effect?.getComputedTiming().duration ?? 0);
    if (!duration) return;
    const time = state.time - (dx / width) * duration;
    animation.currentTime = ((time % duration) + duration) % duration;
  };
  const endDrag = () => {
    dragged.current = drag.current?.moved ?? false;
    drag.current = null;
    if (viewport.current) delete viewport.current.dataset.dragging;
  };
  const swallowDragClick = (event: ReactMouseEvent) => {
    if (!dragged.current) return;
    event.preventDefault();
    event.stopPropagation();
    dragged.current = false;
  };
  return <section className="home-preview-strip" aria-label="The collections">
    <div className="home-marquee" ref={viewport} data-paused={paused} onTouchStart={() => setPaused(true)} onPointerDown={startDrag} onPointerMove={moveDrag} onPointerUp={endDrag} onPointerCancel={endDrag} onClickCapture={swallowDragClick} onMouseDown={(event) => { if (event.button === 0) event.preventDefault(); }} onDragStart={(event) => event.preventDefault()}><div className="home-marquee-track">
      {Array.from({ length: copies }, (_, copy) => <div className="home-marquee-group" ref={copy === 0 ? firstGroup : undefined} key={copy} aria-hidden={copy > 0 ? true : undefined}>
        {HOME_PREVIEWS.map((item) => <Link key={item.to} to={item.to} tabIndex={copy ? -1 : undefined} className="home-preview" style={tint(item.color)} aria-label={item.label}><div><HomeArtwork kind={item.art} /></div><p>{item.label}<ArrowUpRight size={13} aria-hidden /></p><strong>{item.title}</strong></Link>)}
      </div>)}
    </div></div>
  </section>;
}

/** phoneLayout: which phone layout the page wears (home-phone.css). The homepage is "e"; only /home_mobile_mockups passes another. */
export default function HomePage({ phoneLayout = "e" }: { phoneLayout?: string }) {
  // On phones the city's chapters are laid as bricks; the desktop keeps its rings of stones. A mock-up can ask for bricks at any width.
  const bricks = useContext(BrickCity), phone = useMediaQuery("(max-width: 860px)");
  const [open, setOpen] = useState([false, false, false, false]);
  // Each banner's pointed ends run at 45 degrees, so their depth is half the banner's height: kept current as it resizes.
  useLayoutEffect(() => {
    const shapes = [...document.querySelectorAll<HTMLElement>(".home-banner-shape")];
    const observer = new ResizeObserver(() => shapes.forEach((shape) => shape.style.setProperty("--tip", `${(shape.firstElementChild as HTMLElement).offsetHeight / 2}px`)));
    shapes.forEach((shape) => observer.observe(shape));
    return () => observer.disconnect();
  }, []);
  const toggle = (part: number) => setOpen((now) => now.map((value, i) => (i === part ? !value : value)));
  // The guide's answers glide the page down to that part, then open it once the banner has arrived.
  const choose = (part: number) => {
    document.getElementById(`home-part-${part + 1}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
    window.setTimeout(() => setOpen((now) => now.map((value, i) => (i === part ? true : value))), 650);
  };
  const [searchParams, setSearchParams] = useSearchParams();
  const requestedLanding = searchParams.get("landing");
  const landingOptions = ["outline", "gallery", "rail"] as const;
  const comparing = landingOptions.some((option) => option === requestedLanding);
  const landing = comparing ? requestedLanding : "outline";
  const opening = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const header = document.querySelector("body header");
    if (!header) return;
    const measure = () => opening.current?.style.setProperty("--home-header-height", `${header.getBoundingClientRect().height}px`);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(header);
    return () => observer.disconnect();
  }, []);
  const catalog = useCatalog();
  const last = lastReadPath();
  const [, , slug, code, chapter] = last?.split("/") ?? [];
  const version = catalog.translations.find((item) => item.slug === slug && item.books[code]?.includes(chapter));
  const book = catalog.books.find((item) => item.code === code);
  const resume = version && last ? last : "/read/kjv/JHN/1";
  const resumeLabel = version ? `Continue: ${book?.name ?? code} ${chapter}` : "Begin with John 1";
  const languages = new Set(catalog.translations.map((item) => item.lang)).size;
  usePauseOffscreen(".home-hub > *, .home-hub .home-section");

  return <div className="home-hub hm6-page hm6-plain-corners" data-landing={landing} data-banners="inset" data-shape="point" data-phone={phoneLayout}>
    <div className="home-opening hm6-first" ref={opening}>
    {comparing && <nav className="home-landing-options home-wrap" aria-label="Landing designs">
      {landingOptions.map((option, index) => <button key={option} type="button" aria-pressed={landing === option} onClick={() => setSearchParams((current) => { const next = new URLSearchParams(current); next.set("landing", option); return next; }, { preventScrollReset: true })}><span>0{index + 1}</span>{option === "outline" ? "Outlined boxes" : option === "gallery" ? "Open gallery" : "Illustrated rail"}</button>)}
    </nav>}
    <BrickCity.Provider value={bricks || phone}><Opening6 version="i" resume={resume} resumeLabel={resumeLabel} versions={catalog.translations.length} languages={languages} /></BrickCity.Provider>
    </div>

    {/* The row of five doorways under the opening was taken out on the owner's word, 2026-10-31. */}
    <PreviewMarquee />
    <HomeGuide onChoose={choose} layout="side" boxed contactList number="01" />

    <div className="home-banner-shape" id="home-part-1" style={{ "--home-color": "var(--epistles)" } as CSSProperties}><SectionBanner ringOnce number="01" name="The Bible" line="One Word, read, heard and explored" tone="epistles" verse={<BannerVerse name="isaiah" />} reference="Isaiah 40:8" to="/read/bsb/ISA/40?hl=8" page="/bible" emblem="word" glint={["read", "heard", "explored"]} open={open[0]} onToggle={() => toggle(0)} flip={false} terms={[{ items: ["Law", "History", "Poetry", "Prophets", "Gospels", "Epistles", "Revelation"] }]} /></div>

    <div className="home-collapse" data-open={open[0] || undefined}><div>
    <div className="home-wrap">
      <section className="home-section" aria-label="Bible preview" style={tint("epistles")}>
        <FeatureBlock kicker={<><span>01</span>The Bible</>} title={<>It begins with <em>the Word.</em></>}
          art={<BibleScene versions={catalog.translations.length} languages={languages} />} artTo="/bible" artLabel="Explore the Bible"
          facts={["66 books", `${catalog.translations.length} versions`, `${languages} languages`, "343,545 cross-references"]}
          cta={{ to: resume, label: "Read the Bible", note: resumeLabel, icon: <BookOpen size={22} strokeWidth={1.4} aria-hidden />, bookmark: true }}>
          <p>Sixty-six books, written across some fifteen centuries by shepherds, kings, prophets and apostles, telling one story: God making himself known. Read it here in the version you love, set it beside another, or listen to it read aloud.</p>
          <p>{`The reader is made for slow, attentive reading. Open any chapter in one of ${formatNumber(catalog.translations.length)} versions across ${formatNumber(languages)} languages and lay a second version beside it, line by line. Choose a verse to see the passages that echo it elsewhere in Scripture, and the places a chapter names on the map.`}</p>
          <p>It remembers where you stopped, so each visit picks up where the last one ended. There is nothing to sign up for and nothing to pay: the whole Bible, open to anyone.</p>
        </FeatureBlock>
        <FeatureBlock reverse tone="history" level="h3" kicker="Audio Bible" title={<>Hear <em>the Word.</em></>}
          art={<ListenScene />} artTo="/listen" artLabel="Listen to the Bible"
          facts={["Genesis to Revelation", "American Standard Version", "Read by Ron Altman", "Musical readings from Streetlights"]}
          cta={{ to: "/listen", label: "Listen to the Bible", note: "The whole Bible, read aloud", icon: <Headphones size={22} strokeWidth={1.4} aria-hidden />, bookmark: true }}>
          <p>Scripture was heard long before most people could read it: spoken in the assembly, sung in the temple, read aloud to the churches. Here you can listen to the complete American Standard Version from Genesis to Revelation, read in full by Ron Altman, and the player keeps your place on this device.</p>
          <p>For something more musical, selected books from Streetlights set Scripture to rhythm: the letters, the poetry of Psalms, the wisdom of Proverbs and the vivid imagery of Revelation, given room to resonate.</p>
          <p>Listen on a walk, on the drive to work, or with the text open beside you. The recording and its text are in the public domain, freely given and freely heard.</p>
        </FeatureBlock>
        <FeatureBlock tone="poetry" level="h3" kicker="Chapter by chapter" title={<>Every chapter, <em>a doorway.</em></>}
          art={<ChaptersScene />} artTo="/library" artLabel="Explore chapters"
          facts={[`${formatNumber(CHAPTER_COUNT)} chapters`, "31,102 verses", "Progress, book by book"]}
          cta={{ to: "/library", label: "Explore chapters", note: "The whole Bible at a glance", icon: <LayoutGrid size={22} strokeWidth={1.4} aria-hidden />, bookmark: true }}>
          <p>{`See the whole Bible at once: ${formatNumber(CHAPTER_COUNT)} chapters laid end to end, from the fifty chapters of Genesis to the single page of Jude. Choose a version, find a book, and open any chapter straight from the map of the whole.`}</p>
          <p>As you read, the library marks the chapters you have finished, book by book, so you can see how much of the story you have walked through and where you might go next.</p>
        </FeatureBlock>
      </section>
    </div>
    </div></div>

    <div className="home-banner-shape" id="home-part-2" style={{ "--home-color": "var(--gospels)" } as CSSProperties}><SectionBanner ringOnce number="02" name="Study" line="The passage, and the world behind it" tone="gospels" verse={<BannerVerse name="john" />} reference="John 5:39" to="/read/bsb/JHN/5?hl=39" page="/study" emblem="lens" open={open[1]} onToggle={() => toggle(1)} flip={true} terms={[{ items: ["Theological", "Scholarly", "World atlas", "Topics"] }]} /></div>

    <div className="home-collapse" data-open={open[1] || undefined}><div>
    <div className="home-wrap">
      <section className="home-section" aria-label="Study preview" style={tint("gospels")}>
        <FeatureBlock kicker={<><span>02</span>Study</>} title={<>There is more <em>to see.</em></>} art={<StudyScene />} artTo="/study" artLabel="Explore every study"
          facts={["Gospel harmony", "Cross-references", "Books & literary forms", "The names of God"]} cta={{ to: "/study", label: "Explore every study", note: "The passage, and the world behind it", icon: <Telescope size={22} strokeWidth={1.4} aria-hidden />, bookmark: true }}>
          <p>A study is a guided way of looking at Scripture. Set the four Gospels side by side, trace a reference from one book to another, see the whole Bible laid out by book and kind, or follow the names by which God makes himself known.</p>
          <p className="hf-why"><strong>Why it matters.</strong> Read alone, a verse is a sentence. Read beside its parallels and echoes, it joins a conversation that runs from Genesis to Revelation, and details you have read a hundred times begin to stand out.</p>
        </FeatureBlock>
        <div className="home-study-grid">{HOME_STUDIES.map((item) => <Link key={item.to} to={item.to} className="home-study-card" style={tint(item.color)}><div className="home-card-meta"><span>{item.note.split(" · ")[0]}</span><ArrowUpRight size={17} /></div><div className="home-study-art"><HomeArtwork kind={item.art} /></div><h3>{item.title}</h3><p>{item.text}</p><div className="home-card-bottom"><span>{item.note}</span><ArrowRight size={16} /></div></Link>)}</div>
        <FeatureBlock reverse tone="epistles" level="h3" kicker="Scripture & Theology" title={<>Read it. Understand it. <em>Live it.</em></>}
          art={<TheologyScene />} artTo="/study/theology" artLabel="Explore Scripture and theology"
          facts={["Books of the Bible", "Jesus Christ", "God & Christian faith", "The Christian life", "People of Scripture"]}
          cta={{ to: "/study/theology", label: "Explore theology", note: "Begin with the passage", icon: <BookMarked size={22} strokeWidth={1.4} aria-hidden />, bookmark: true }}>
          <p>Begin with the passage. The theological side of Study follows what Scripture itself teaches: the books of the Bible read in their context, the life and words of Jesus Christ, who God is and how he saves, and what it means to live as his people.</p>
          <p>Each subject gathers its passages, guided studies and charts in one place, from the parables and miracles to the creeds and hymns the church has confessed and sung for centuries, so a question you bring to one verse can be followed through the whole of Scripture.</p>
        </FeatureBlock>
        <FeatureBlock tone="history" level="h3" kicker="Academic Studies" title={<>Enter the world. <em>Weigh the evidence.</em></>}
          art={<LongCopyScene />} artTo="/study/academic" artLabel="Explore the academic studies"
          facts={["History & archaeology", "Manuscripts & canon", "Languages & translation", "Ancient cultures", "Church history"]}
          cta={{ to: "/study/academic", label: "Explore the evidence", note: "Follow the sources", icon: <Landmark size={22} strokeWidth={1.4} aria-hidden />, bookmark: true }}>
          <p>Behind every passage stands a real world. The scholarly side of Study examines it: the history and archaeology of the lands of the Bible, the manuscripts through which its words have come down to us, the languages it was written in and the choices translators make, and the daily life of the people who first heard it.</p>
          <p>Every study keeps what survives apart from what is concluded about it. You see the inscription or the manuscript, who made it and when, how scholars read it, and the limits of what it can tell us.</p>
        </FeatureBlock>
        <FeatureBlock reverse tone="poetry" level="h3" kicker="Atlas" title={<>Real places. <em>An unfolding story.</em></>}
          art={<AtlasScene />} artTo="/study/atlas/map" artLabel="Explore the map"
          facts={["Interactive map", "Ancient cities", "Gospel events"]}
          cta={{ to: "/study/atlas", label: "Enter the Atlas", note: "The world behind the Word", icon: <Map size={22} strokeWidth={1.4} aria-hidden />, bookmark: true }}>
          <p>Look beyond a name on the page. The Atlas sets the biblical story on the ground where it happened: the coast and the hill country, the Jordan running down to the Dead Sea, and the roads between the towns.</p>
          <p>Find a place on the map to read every passage that names it, enter the ancient cities to see what stood there, or follow the events of the Gospels across Galilee and Judea.</p>
        </FeatureBlock>
        <div className="home-subsection" style={tint("prophets")}>
          <SectionHeading level="h3" label="Topics" title={<>Follow a subject.<br /><em>Find its Scriptures.</em></>} to="/topics" action="Explore all topics">From the nature of God to the things of daily life. A subject leads to passages; the passages invite you to read.</SectionHeading>
          <div className="home-topics-grid">{HOME_TOPICS.map((item) => <Link to={item.to} key={item.to} className="home-topic-card" style={tint(item.color)}><HomeArtwork kind={item.art} /><div><h3>{item.title}</h3><p>{item.text}</p><ArrowUpRight size={21} /></div></Link>)}</div>
          <nav className="home-topic-trail" aria-label="Subjects to explore"><span>Begin with a word</span>{[["Grace", "grace"], ["Prayer", "prayer"], ["Faith", "faith"], ["Love of God", "love-of-god"], ["Hope", "hope"], ["Heaven", "heaven"]].map(([name, id]) => <Link key={id} to={`/topics/${id}`}>{name}<ArrowUpRight size={12} /></Link>)}</nav>
        </div>
      </section>
    </div>
    </div></div>

    <div className="home-banner-shape" id="home-part-3" style={{ "--home-color": "var(--prophets)" } as CSSProperties}><SectionBanner ringOnce number="03" name="Apologetics" line="Faith seeking understanding" tone="prophets" verse={<BannerVerse name="peter" />} reference="1 Peter 3:15" to="/read/bsb/1PE/3?hl=15" page="/apologetics" emblem="scales" open={open[2]} onToggle={() => toggle(2)} flip={false} terms={[{ items: ["Worldviews", "Debates", "Evidence", "Historic texts"] }]} /></div>

    <div className="home-collapse" data-open={open[2] || undefined}><div>
    <div className="home-wrap">
      <section className="home-section home-ap" aria-label="Apologetics preview" style={tint("prophets")}>
        <FeatureBlock kicker={<><span>03</span>Apologetics</>} title={<>Bring your<br /><em>hardest questions.</em></>}
          art={<QuestionOrbit />} artTo="/apologetics" artLabel="Explore apologetics"
          facts={["Worldviews", "Debates", "Evidence", "Historic texts"]}
          cta={{ to: "/apologetics", label: "A reason for the hope", note: "Six connected fields", icon: <Scale size={22} strokeWidth={1.4} aria-hidden />, bookmark: true }}>
          <p>Faith invites careful thought. Explore the reasons for Christian hope, read historic voices, and learn to speak with conviction and gentleness.</p>
          <p>Six connected fields divide the ground, each with its studies, its sources and a question to begin with: the existence of God, the life and resurrection of Jesus, the text we are reading, the weight of suffering, what other traditions actually teach, and the conversations that follow.</p>
          <p className="hf-why"><strong>Why it matters.</strong> A question left unasked rarely goes away. Here each one is met in the open: what the evidence shows, how the church has answered it before, and what is still held with humility.</p>
        </FeatureBlock>
        <div className="home-ap-fields">{HOME_FIELDS.map((field) => <Link key={field.to} to={field.to} className="home-ap-card" style={tint(field.color)}><span className="home-ap-card-art"><FieldMark id={field.art} /></span><span className="home-ap-card-copy"><strong>{field.title}</strong><small>{field.text}</small><em>{field.question}</em></span><ArrowRight size={16} aria-hidden /></Link>)}</div>
        <nav className="home-topic-trail home-ap-trail" aria-label="More ways into Apologetics"><span>Or start another way</span>{[["Learning paths", "/apologetics/paths"], ["Historic texts", "/apologetics/texts"], ["Practice & conversation", "/apologetics/practice"], ["The question library", "/apologetics/questions"]].map(([name, to]) => <Link key={to} to={to}>{name}<ArrowUpRight size={12} /></Link>)}</nav>
        <FeatureBlock reverse tone="gospels" level="h3" kicker="Across beliefs" title={<>Understand deeply. <em>Witness clearly.</em></>}
          art={<WorldviewsScene />} artTo="/apologetics/worldviews" artLabel="Explore the worldviews"
          facts={["Christianity & Islam", "Secular thought", "Buddhism", "Hinduism"]}
          cta={{ to: "/apologetics/worldviews", label: "Explore worldviews", note: "Four starting points", icon: <Globe size={22} strokeWidth={1.4} aria-hidden />, bookmark: true }}>
          <p>Start with a person, not a label. Four collections set the Christian faith beside Islam, secular thought, Buddhism and Hinduism, with each tradition’s own texts open beside Scripture: the Qur’an, early Buddhist discourses, the Bhagavad Gita, and the positive claims people make for a life without religious belief.</p>
          <p>Each one works through the questions that matter, such as who Jesus is and how we are forgiven, and lets the real differences stand clearly. They are focused introductions: ask your neighbour which texts and teachers they trust, and let them tell you what they believe.</p>
        </FeatureBlock>
        <FeatureBlock tone="poetry" level="h3" kicker="The debate room" title={<>Ideas meet <em>in the open.</em></>}
          art={<DebateScene />} artTo="/apologetics/debates" artLabel="Enter the debate room"
          facts={["Recorded exchanges", "Transcript sources", "Questions to follow the reasoning"]}
          cta={{ to: "/apologetics/debates", label: "Enter the debate room", note: "Listen closely. Think carefully.", icon: <MessageCircle size={22} strokeWidth={1.4} aria-hidden />, bookmark: true }}>
          <p>Great questions deserve a careful hearing. The debate room gathers recorded exchanges between Christian thinkers and their critics, among them “Does God exist?”, “Hoax or history?” and “The God Delusion debate”, each with its sources and questions that help you follow the reasoning.</p>
          <p>Watch a claim take shape, hear the strongest challenge to it, and slow down enough to tell a persuasive performance from a sound argument.</p>
        </FeatureBlock>
      </section>
    </div>
    </div></div>

    <div className="home-banner-shape" id="home-part-4" style={{ "--home-color": "var(--resource-life)" } as CSSProperties}><SectionBanner ringOnce number="04" name="Resources" line="Help for the road" tone="resource-life" verse={<BannerVerse name="galatians" />} reference="Galatians 6:2" to="/read/bsb/GAL/6?hl=2" page="/resources" emblem="lamp" open={open[3]} onToggle={() => toggle(3)} flip={true} terms={[{ items: ["Learning materials", "Fellowship", "Help for life"] }]} /></div>

    <div className="home-collapse" data-open={open[3] || undefined}><div>
    <div className="home-wrap">
      <section className="home-section" aria-label="Resources preview" style={tint("resource-life")}>
        <FeatureBlock kicker={<><span>04</span>Resources</>} title={<>Help for the road, <em>close at hand.</em></>}
          art={<LancetsScene />} artTo="/resources" artLabel="Explore the resources"
          facts={["Learning materials", "Fellowships", "Help for life"]}
          cta={{ to: "/resources", label: "Explore the resources", note: "Three kinds of help", icon: <Signpost size={22} strokeWidth={1.4} aria-hidden />, bookmark: true }}>
          <p>Some help is meant to be held. Resources gathers what the site offers beyond the page: workbooks, lessons and activity pages to study with, for every reader from little ones to leaders; free national fellowships that gather believers to pray and study the word together; and help for the hardest moments of life.</p>
          <p className="hf-why"><strong>Why it matters.</strong> Scripture is meant to be lived among others. A workbook gives a group somewhere to begin, a fellowship gives it company, and in a hard season a hotline, food, pregnancy care or grief care close by can be the first step toward help.</p>
          <p><Link to="/life-events" className="underline underline-offset-4">Verses and printable cards for life's big days</Link></p>
          <p><Link to="/sympathy" className="underline underline-offset-4">Words of comfort and sympathy cards</Link></p>
          <p><Link to="/baby-names" className="underline underline-offset-4">Biblical baby names: meanings and the people who bore them</Link></p>
          <p><Link to="/countdowns" className="underline underline-offset-4">Advent and Lent daily readings</Link></p>
          <p><Link to="/when-youre" className="underline underline-offset-4">What the Bible says when you're hurting</Link></p>
          <p><Link to="/prayers" className="underline underline-offset-4">Short prayers for life's occasions</Link></p>
          <p><Link to="/blessings" className="underline underline-offset-4">Blessings, graces and bedtime prayers for the home</Link></p>
        </FeatureBlock>
        <FeatureBlock reverse tone="epistles" level="h3" kicker="Learning materials" title={<>Study it <em>together.</em></>}
          art={<DeskScene />} artTo="/resources/learning" artLabel="Browse the learning materials"
          facts={["7 audiences", "9 kinds of material", "A4 & US Letter PDFs"]}
          cta={{ to: "/resources/learning", label: "Browse learning materials", note: "From little ones to leaders", icon: <NotebookPen size={22} strokeWidth={1.4} aria-hidden />, bookmark: true }}>
          <p>Workbooks, lessons and activity pages for every reader, from little ones to leaders, written from the site’s reviewed pages. Each one follows the shape Scripture itself gives its story, with the passage to read, its key verses in the King James Version, and questions with room to write.</p>
          <p>The first workbook is ready to print: Moses: three forties, eight sessions over forty-two pages. Around it a catalogue of forty-one titles is taking shape, from read-aloud stories and memory-verse cards to family devotionals and leader guides.</p>
        </FeatureBlock>
        <FeatureBlock tone="gospels" level="h3" kicker="Fellowships" title={<>Gather around <em>the Word.</em></>}
          art={<FellowshipScene />} artTo="/resources/fellowships" artLabel="Find a fellowship"
          facts={["Bible study", "Students & youth", "Prayer", "Find a local church"]}
          cta={{ to: "/resources/fellowships", label: "Find a fellowship", note: "Free and national", icon: <Users size={22} strokeWidth={1.4} aria-hidden />, bookmark: true }}>
          <p>Faith grows in company. Fellowships lists free national ministries that gather believers to pray and to study the word together: Bible study fellowships such as Bible Study Fellowship, Community Bible Study and Precept; student and discipleship ministries such as InterVarsity, The Navigators, Cru and Young Life; and prayer gatherings such as Moms in Prayer.</p>
          <p>If you are looking for a congregation, it also points to church directories, among them 9Marks and The Gospel Coalition, to help you find a local church. Every listing was last checked in October 2026.</p>
        </FeatureBlock>
        <FeatureBlock reverse tone="resource-life" level="h3" kicker="Help for life" title={<>Help for <em>the hardest moments.</em></>}
          art={<WayfinderScene />} artTo="/resources/life" artLabel="Find help for life"
          facts={["Crisis help", "Pregnancy & healing", "Food & families", "Grief & recovery", "15 city maps"]}
          cta={{ to: "/resources/life", label: "Find help", note: "Right now, and close to home", icon: <LifeBuoy size={22} strokeWidth={1.4} aria-hidden />, bookmark: true }}>
          <p>When life breaks open, help should be easy to find. Help for life gathers national hotlines and services for the moments that matter most: crisis help right now, pregnancy help, healing after an abortion, support for babies, children and families, food, grief care, and addiction and recovery.</p>
          <p>Beside the national lines, local maps show places in fifteen cities, from Miami and Atlanta to Dallas and Oklahoma City, so help can be found close to home. We would rather leave a place out than list one that is no longer open.</p>
        </FeatureBlock>
      </section>
      <section id="about" className="home-about-band" aria-label="An open invitation"><div><p className="home-eyebrow">An open invitation</p><h2>A lifetime of discovery.<br /><em>Freely shared.</em></h2><p>Scripture to read. Questions to explore. Sources you can follow. Built so anyone can begin, and keep going.</p><div className="home-about-links"><Link to="/sources">Sources & references<ArrowUpRight size={14} /></Link><a href="https://github.com/CypherPunkNFT/bible-project" target="_blank" rel="noreferrer">Open source<ArrowUpRight size={14} /></a></div></div><Link className="home-testimonies" to="/testimonies"><GitBranch size={28} strokeWidth={1.3} /><span className="home-eyebrow">Testimonies</span><h3>The story continues<br />in ordinary lives.</h3><p>Explore the testimony collection and the invitation to share your story.</p><span className="home-card-action">Explore testimonies<ArrowRight size={16} /></span></Link></section>
      <div className="home-final"><BookOpen size={22} strokeWidth={1.2} aria-hidden /><p>“<Verse id={19119105} unquoted />”</p><Link to="/read/bsb/PSA/119?hl=105">Psalm 119:105<ArrowUpRight size={12} /></Link></div>
    </div>
    </div></div>
    {/* The gold marquee runs between the questions (02) and the sources (03), and Scroll A's blessing ends the page. */}
    <HomeQuiz number="02" /><GoldMarquee /><div className="hm6-sources-band"><HomeSources number="03" foot={false} /></div><HomeNearby resourcesTab number="04" /><ScrollBlessing />
  </div>;
}
