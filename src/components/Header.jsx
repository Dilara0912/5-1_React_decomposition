/** Верхняя панель с логотипом и ссылками на сервисы */

function Header() {
  return (
    <header style={{ display: 'flex', gap: '15px', alignItems: 'center', borderBottom: '1px solid #ccc', paddingBottom: '10px' }}>
      <nav>
        <a href="#">Видео</a> | <a href="#">Картинки</a> | <a href="#">Новости</a> | <a href="#">Карты</a> | <a href="#">Маркет</a> | <a href="#">Переводчик</a> | <a href="#">Эфир</a>
      </nav>
      {/* «ещё» прибито к правому краю -отделяем левую группу эл-ов от правой */}
      <span style={{ marginLeft: 'auto' }}>ещё</span>
    </header>
  );
}

export default Header;