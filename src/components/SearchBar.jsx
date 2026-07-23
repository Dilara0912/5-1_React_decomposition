/** строка поиска */
function SearchBar() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
      {/* Строка поиска (инпут + кнопка) */}
      <div style={{ display: 'flex', gap: '10px' }}>
        <input
          type="text"
          placeholder="Введите запрос..."
          style={{ flex: 1, padding: '8px', fontSize: '16px' }}
        />
        <button style={{ padding: '8px 20px' }}>Найти</button>
      </div>
      {/* Текст-подсказка под строкой поиска */}
      <div style={{ marginTop: '8px', color: '#555', fontSize: '14px' }}>
        Найдётся всё. Например, фаза луны сегодня
      </div>
    </div>
  );
}

export default SearchBar;