/** отображ-е одной новости: иконка, текст, ссылка (все настраивается через props) */
// принимаем объект props и сразу деструктуризируем его, чтобы получить поля icon, text, link
// в родителе -NewsList - передаем их ч/з спред: {...item} - это как если бы мы их перечислили отдельными пропами
function NewsItem({ icon, text, link }) {
  return (
    <div style={{ display: 'flex', gap: '8px', marginBottom: '5px' }}>
      <span>{icon}</span>
      <a href={link}>{text}</a>
    </div>
  );
}

export default NewsItem;