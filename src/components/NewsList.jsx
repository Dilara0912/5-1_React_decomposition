/** вывод списка новостей: принимает массив объектов и рендерит NewsItem для каждого */
import NewsItem from './NewsItem';

function NewsList({ items, showHeader = false, date = '' }) {
    // showHeader – булевый проп (по умолчанию false). Определяет, показывать ли верхнюю часть с заголовком и датой
    // date – строковый проп. Содержит дату, которую нужно отобразить рядом с заголовком
  return (
    <div style={{ border: '1px solid #ddd', padding: '10px' }}>
      {showHeader && (
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <h4>Сейчас в СМИ</h4>
          <span>{date}</span>
        </div>
      )}
      {items.map((item, index) => (
        <NewsItem key={index} {...item} />
      ))}
    </div>
  );
}
export default NewsList;