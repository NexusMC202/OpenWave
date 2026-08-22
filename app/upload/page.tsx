import { requireChatGPTUser } from "../chatgpt-auth";

export const dynamic = "force-dynamic";

export default async function UploadPage() {
  const user = await requireChatGPTUser("/upload");
  return <main className="upload-page">
    <header className="upload-topbar shell">
      <a href="/" className="brand"><b>O</b><strong>OpenWave</strong></a>
      <div className="upload-user"><span>{user.displayName.slice(0, 1).toUpperCase()}</span><div><strong>{user.displayName}</strong><small>{user.email}</small></div></div>
      <a className="signout" href="/signout-with-chatgpt?return_to=%2F">Выйти</a>
    </header>
    <section className="upload-shell shell">
      <div className="upload-intro"><span>ПУБЛИКАЦИЯ РЕЛИЗА</span><h1>Поделись своим звучанием</h1><p>Загружать музыку и видео могут только зарегистрированные авторы. Перед публикацией проверь права и выбери понятную лицензию.</p></div>
      <form className="upload-form">
        <label className="dropzone"><input type="file" accept="audio/*,video/*" /><span className="drop-icon">＋</span><strong>Перетащи аудио или видео</strong><small>MP3, WAV, FLAC, MP4 или WEBM · до 2 ГБ</small><i>Выбрать файл</i></label>
        <div className="form-grid">
          <label><span>Название релиза</span><input placeholder="Например: За гранью времени" /></label>
          <label><span>Имя исполнителя</span><input defaultValue={user.fullName ?? user.displayName} /></label>
          <label><span>Тип творчества</span><select defaultValue="human"><option value="human">Human-made</option><option value="assisted">AI-assisted</option><option value="generated">AI-generated</option></select></label>
          <label><span>Лицензия</span><select defaultValue="listen"><option value="listen">Свободное прослушивание</option><option value="download">Разрешить скачивание</option><option value="noncommercial">Некоммерческое использование</option><option value="commercial">Коммерческое использование</option></select></label>
        </div>
        <label className="rights-check"><input type="checkbox" required /><span>Я подтверждаю, что владею правами на эту работу или имею разрешение на её публикацию.</span></label>
        <div className="form-actions"><a href="/">Отмена</a><button type="button" disabled>Опубликовать релиз</button></div>
        <p className="prototype-note">Загрузка файлов появится на следующем этапе. Сейчас форма демонстрирует защищённый процесс публикации.</p>
      </form>
    </section>
  </main>;
}
