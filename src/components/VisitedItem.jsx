/** Одна ссылка в блоке "Посещаемое": заголовок, описание, ссылка */
// Компонент принимает объект props и сразу деструктурирует его, выделяя поля title, desc, link
// пропсы пришли от родителя - Visited, последний передал их через спред {...item}
function VisitedItem({ title, desc, link }) {
  return (
    <div style={{ marginBottom: '3px' }}>
        {/* создаём гиперссылку - для кликабельности*/}
      <a href={link}>{title}</a> — {desc}
    </div>
  );
}

export default VisitedItem;