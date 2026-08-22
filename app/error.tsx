"use client";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return <main className="state-page"><div className="state-card"><span>⚠</span><h1>Что-то пошло не так</h1><p>Твоё прослушивание и данные профиля не потеряны. Попробуй загрузить раздел ещё раз.</p><div><button onClick={reset}>Повторить</button><a href="/">На главную</a></div></div></main>;
}
