"use client";

import { useState } from "react";

type Profile = { handle:string; displayName:string; bio:string; accent:string; nameStyle:string; frameStyle:string; supporterTier:string; followers:number };
const accents = ["violet","cyan","rose"];

export default function ProfileClient({ initial }: { initial: Profile }) {
  const [profile,setProfile] = useState(initial);
  const [previewFrame,setPreviewFrame] = useState(initial.frameStyle);
  const [previewName,setPreviewName] = useState(initial.nameStyle);
  const [status,setStatus] = useState("");
  const save = async () => {
    setStatus("Сохраняем…");
    try {
      const response = await fetch("/api/profile",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({displayName:profile.displayName,bio:profile.bio,accent:profile.accent})});
      setStatus(response.ok ? "Профиль сохранён" : "Не удалось сохранить");
    } catch { setStatus("Нет соединения. Попробуй ещё раз"); }
  };
  return <main className={`profile-page accent-${profile.accent}`}>
    <header className="profile-top shell"><a href="/" className="brand"><b>O</b><strong>OpenWave</strong></a><div><a href={`/u/${profile.handle}`}>Публичный профиль</a><a href="/upload">Загрузить релиз</a></div></header>
    <section className="profile-hero shell">
      <div className="profile-banner"><div className="profile-wave"/></div>
      <div className={`profile-avatar frame-${previewFrame}`}><span>{profile.displayName.slice(0,1).toUpperCase()}</span></div>
      <div className="profile-identity"><div><span>АВТОР OPENWAVE</span><h1 className={`name-${previewName}`}>{profile.displayName}</h1><p>@{profile.handle} · {profile.followers} подписчиков</p></div><a href={`/u/${profile.handle}`}>Посмотреть как гость ↗</a></div>
    </section>
    <section className="profile-layout shell">
      <div className="profile-editor panel"><div className="panel-title"><span>ПРОФИЛЬ</span><h2>Основная информация</h2></div><label><span>Отображаемое имя</span><input maxLength={32} value={profile.displayName} onChange={e=>setProfile({...profile,displayName:e.target.value})}/></label><label><span>О себе</span><textarea maxLength={180} value={profile.bio} onChange={e=>setProfile({...profile,bio:e.target.value})}/><small>{profile.bio.length}/180</small></label><div className="accent-picker"><span>Цвет профиля</span><div>{accents.map(color=><button className={`${color} ${profile.accent===color?"active":""}`} key={color} onClick={()=>setProfile({...profile,accent:color})} aria-label={color}/>)}</div></div><div className="save-row"><span>{status}</span><button onClick={save}>Сохранить изменения</button></div></div>
      <aside className="support-panel panel"><div className="support-glow"/><span>ПОДДЕРЖКА АВТОРОВ</span><h2>Профиль, который звучит как ты</h2><p>Поддержи OpenWave и открой косметические украшения. Музыка и основные возможности всегда останутся бесплатными.</p><div className="support-benefits"><div><i>✦</i><span><strong>Цветной ник</strong><small>Градиенты и анимация имени</small></span></div><div><i>◈</i><span><strong>Рамки аватара</strong><small>Живые эффекты вокруг профиля</small></span></div><div><i>♫</i><span><strong>Тема страницы</strong><small>Особый фон и акцентный цвет</small></span></div></div><button disabled>Поддержка появится позже</button></aside>
    </section>
    <section className="custom-shop shell"><div className="panel-title"><span>ПРЕДПРОСМОТР УКРАШЕНИЙ</span><h2>Коллекция профиля</h2><p>Можно примерить бесплатно. Сохранение откроется после подключения поддержки.</p></div><div className="custom-grid"><button className={previewFrame==="aurora"?"chosen":""} onClick={()=>setPreviewFrame("aurora")}><i className="mini-avatar frame-aurora">I</i><strong>Аврора</strong><span>Рамка · Supporter</span></button><button className={previewFrame==="pulse"?"chosen":""} onClick={()=>setPreviewFrame("pulse")}><i className="mini-avatar frame-pulse">I</i><strong>Импульс</strong><span>Рамка · Supporter+</span></button><button className={previewName==="prism"?"chosen":""} onClick={()=>setPreviewName("prism")}><i className="sample-name name-prism">IKRAM</i><strong>Призма</strong><span>Ник · Supporter</span></button><button className={previewName==="ember"?"chosen":""} onClick={()=>setPreviewName("ember")}><i className="sample-name name-ember">IKRAM</i><strong>Пламя</strong><span>Ник · Supporter+</span></button></div><button className="reset-preview" onClick={()=>{setPreviewFrame(initial.frameStyle);setPreviewName(initial.nameStyle)}}>Сбросить примерку</button></section>
  </main>;
}
