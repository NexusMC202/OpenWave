"use client";

import { useEffect, useMemo, useState } from "react";

const releases = [
  { title: "За гранью времени", artist: "IKRAM", tone: "violet", length: "3:48", tag: "AI-assisted" },
  { title: "Осколки памяти", artist: "LUNARA", tone: "cyan", length: "4:12", tag: "Human-made" },
  { title: "Последний рассвет", artist: "KAIRO", tone: "rose", length: "2:57", tag: "Human-made" },
  { title: "Глубина сигнала", artist: "NULL/VOICE", tone: "blue", length: "5:04", tag: "AI-assisted" },
  { title: "Сердце машины", artist: "NORTHSTAR", tone: "amber", length: "3:31", tag: "Human-made" },
];
const moods = ["Босс-файт", "Воспоминания", "Для стрима", "Кинематографично", "Спокойствие"];

type IconName = "play" | "pause" | "search" | "heart" | "next" | "volume" | "video" | "audio" | "download" | "menu";
function Icon({ name }: { name: IconName }) {
  const paths: Record<IconName, React.ReactNode> = {
    play: <path d="m8 5 11 7-11 7V5Z" />, pause: <path d="M9 5v14M15 5v14" />,
    search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
    heart: <path d="M20.8 5.7a5.5 5.5 0 0 0-7.8 0L12 6.8l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 22l8.8-8.5a5.5 5.5 0 0 0 0-7.8Z" />,
    next: <><path d="m6 5 9 7-9 7V5Z" /><path d="M18 5v14" /></>,
    volume: <><path d="M11 5 6 9H2v6h4l5 4V5Z" /><path d="M15 9a4 4 0 0 1 0 6M18 6a8 8 0 0 1 0 12" /></>,
    video: <><rect x="3" y="5" width="14" height="14" rx="3" /><path d="m17 10 4-2v8l-4-2" /></>,
    audio: <><path d="M9 18V5l10-2v13" /><circle cx="6" cy="18" r="3" /><circle cx="16" cy="16" r="3" /></>,
    download: <><path d="M12 3v12m0 0 5-5m-5 5-5-5M4 20h16" /></>,
    menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  };
  return <svg viewBox="0 0 24 24" aria-hidden="true">{paths[name]}</svg>;
}

function Cover({ tone, large = false }: { tone: string; large?: boolean }) {
  return <div className={`cover cover-${tone} ${large ? "cover-large" : ""}`}><div className="orbit orbit-a" /><div className="orbit orbit-b" /><div className="core" /><span>OW</span></div>;
}

type Viewer = { displayName: string; email: string } | null;

export default function MusicClient({ user, signInPath }: { user: Viewer; signInPath: string }) {
  const [playing, setPlaying] = useState(false);
  const [watching, setWatching] = useState(false);
  const [activeTrack, setActiveTrack] = useState(0);
  const [progress, setProgress] = useState(36);
  const [liked, setLiked] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => setProgress((value) => value >= 100 ? 0 : value + .18), 250);
    return () => window.clearInterval(timer);
  }, [playing]);

  const visible = useMemo(() => releases.filter((release) => `${release.title} ${release.artist}`.toLowerCase().includes(query.toLowerCase())), [query]);
  const selectTrack = (index: number) => { setActiveTrack(index); setProgress(0); setPlaying(true); };

  return <main>
    <div className="ambient a1" /><div className="ambient a2" />
    <header className="topbar shell">
      <a href="#" className="brand"><b>O</b><strong>OpenWave</strong></a>
      <label className="search"><Icon name="search" /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Треки, авторы, настроение…" /><kbd>⌘ K</kbd></label>
      <nav><a className="active" href="#discover">Обзор</a><a href="#collections">Подборки</a><a href="#artists">Авторы</a></nav>
      {user ? <a className="account" href="/profile" title={user.email}><span>{user.displayName.slice(0, 1).toUpperCase()}</span><i>{user.displayName}</i></a> : null}
      <a className="upload" href={user ? "/upload" : signInPath}>Загрузить</a><button className="menu" aria-label="Меню"><Icon name="menu" /></button>
    </header>

    <section className="hero shell" id="discover">
      <div className="hero-copy">
        <div className="eyebrow"><i /> Релиз недели</div>
        <h1>Музыка принадлежит тем, кто её <em>чувствует.</em></h1>
        <p>Слушай, смотри и сохраняй творчество без искусственных границ. Поддерживай авторов напрямую.</p>
        <div className="actions">
          <button className="primary" onClick={() => setPlaying(!playing)}><Icon name={playing ? "pause" : "play"} />{playing ? "Поставить на паузу" : "Начать слушать"}</button>
          <button className="secondary" onClick={() => setWatching(!watching)}><Icon name="video" />{watching ? "Вернуться к обложке" : "Смотреть видео"}</button>
        </div>
        <div className="meta"><span>IKRAM</span><i /><span>Японский вокал</span><i /><span>Свободное скачивание</span></div>
      </div>
      <div className={`hero-art ${watching ? "watching" : ""}`}>
        <div className="art-frame"><Cover tone="violet" large /><div className="video-state"><small>VISUAL FILM</small><div className="bars">{Array.from({length:22}).map((_,i)=><i key={i}/>)}</div></div></div>
        <div className="featured"><div><small>НОВЫЙ РЕЛИЗ</small><strong>時の向こうで君を呼ぶ</strong><span>За гранью времени</span></div><button onClick={() => setPlaying(!playing)}><Icon name={playing ? "pause" : "play"}/></button></div>
      </div>
    </section>

    <section className="principles shell"><div><strong>Без аудиорекламы</strong><span>Ничто не прерывает музыку</span></div><div><strong>Честные лицензии</strong><span>Сразу видно, что разрешено</span></div><div><strong>Напрямую авторам</strong><span>Поддержка без посредников</span></div></section>

    <section className="content shell" id="collections">
      <div className="heading"><div><span>СЕЙЧАС ЗВУЧИТ</span><h2>Новые волны</h2></div><button>Смотреть все ↗</button></div>
      <div className="release-grid">{visible.map((release,index)=><article className="release" key={release.title} onClick={()=>selectTrack(index)}><div className="release-cover"><Cover tone={release.tone}/><button aria-label={`Слушать ${release.title}`}><Icon name="play"/></button><span>{release.length}</span></div><h3>{release.title}</h3><p>{release.artist}</p><small>{release.tag}</small></article>)}</div>
      {!visible.length && <div className="empty">Ничего не найдено. Попробуй другое название.</div>}
    </section>

    <section className="content shell"><div className="heading"><div><span>ПОДБЕРИ ЗВУЧАНИЕ</span><h2>По настроению</h2></div></div><div className="moods">{moods.map((mood,index)=><button key={mood}><span>0{index+1}</span>{mood}<i>↗</i></button>)}</div></section>

    <section className="manifesto shell" id="artists"><div className="quote">“</div><div><span>МАНИФЕСТ OPENWAVE</span><h2>Искусство создано, чтобы его чувствовали, а не запирали за подписками.</h2></div><div><p>Каждый релиз доступен для прослушивания. Автор сохраняет имя, права и самостоятельно выбирает условия скачивания и использования.</p><button className="secondary">Читать манифест ↗</button></div></section>
    <footer className="shell"><div className="brand"><b>O</b><strong>OpenWave</strong></div><p>Открытая сцена для музыки и визуального творчества.</p><span>© 2026 OpenWave</span></footer>

    <div className="player" role="region" aria-label="Музыкальный плеер">
      <div className="track"><Cover tone={releases[activeTrack].tone}/><div><strong>{releases[activeTrack].title}</strong><span>{releases[activeTrack].artist}</span></div><button className={liked?"liked":""} onClick={()=>setLiked(!liked)} aria-label="В избранное"><Icon name="heart"/></button></div>
      <div className="controls"><button className="play" onClick={()=>setPlaying(!playing)}><Icon name={playing?"pause":"play"}/></button><button onClick={()=>selectTrack((activeTrack+1)%releases.length)}><Icon name="next"/></button></div>
      <div className="timeline"><span>1:21</span><input aria-label="Позиция трека" type="range" min="0" max="100" value={progress} onChange={(e)=>setProgress(Number(e.target.value))} style={{"--progress":`${progress}%`} as React.CSSProperties}/><span>{releases[activeTrack].length}</span></div>
      <div className="modes"><button className={!watching?"selected":""} onClick={()=>setWatching(false)}><Icon name="audio"/>Аудио</button><button className={watching?"selected":""} onClick={()=>setWatching(true)}><Icon name="video"/>Видео</button><button aria-label="Скачать"><Icon name="download"/></button><Icon name="volume"/></div>
    </div>
  </main>;
}
