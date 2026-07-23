/** Корневой компонент, собирает все блоки страницы */
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import NewsList from './components/NewsList';
import Weather from './components/Weather';
import Visited from './components/Visited';
import Map from './components/Map';
import TVProgram from './components/TVProgram';
import Logo from './components/Logo';
import Ether from './components/Ether';
import CurrencyRates from './components/CurrencyRates';
import ErrorCorrection from './components/ErrorCorrection';

function App() {
  // Данные для новостей - передаются в компонент NewsList через проп items
  const news = [
    { icon: '•', text: 'Путин упростил получение номеров', link: '#' },
    { icon: '•', text: 'В команде Зеленского раскрыли план реформ', link: '#' },
    { icon: '•', text: '«Турпомощь» прокомментировала гибель десятков россиян в Анталье', link: '#' },
    { icon: '•', text: 'Суд закрыл дело Демпартии США против России', link: '#' },
    { icon: '•', text: 'На Украине призвали создать ракеты для удара по Москве', link: '#' },
  ];

  const rates = [
    { currency: 'USD MOEX', value: '63,52', change: '+0,09' },
    { currency: 'EUR MOEX', value: '70,86', change: '+0,14' },
    { currency: 'НЕФТЬ', value: '64,90', change: '+1,63%' },
  ];

  return (
    // инлайн стили
    <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
      {/* 1. Верхняя секция: новости + работа над ошибками */}
      <div style={{ display: 'flex', gap: '20px', marginBottom: '20px' }}>
        {/* Левая колонка: новости + курсы валют */}
        <div style={{ flex: '2' }}>
          <NewsList items={news} showHeader={true} date="31 июля, среда 02:32" />
          <CurrencyRates rates={rates} />
        </div>
        {/* Правая колонка: работа над ошибками */}
        <div style={{ flex: '1' }}>
          <ErrorCorrection />
        </div>
      </div>

      {/* 2. Навигация (Header) – идёт после новостей */}
      <Header />

      {/* 3. Строка с логотипом и поиском (в одну строку) */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px', margin: '20px 0' }}>
        <Logo />               {/* Логотип слева */}
        <SearchBar />          {/* Поиск справа, растягивается */}
      </div>

      {/* 4. три колонки */}
      <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
        {/* Колонка 1: Погода + Посещаемое */}
        <div style={{ flex: 1, minWidth: '200px' }}>
          <Weather />
          <Visited />
        </div>

        {/* Колонка 2: Карта + Телепрограмма */}
        <div style={{ flex: 1, minWidth: '200px' }}>
          <Map />
          <TVProgram />
        </div>

        {/* Колонка 3: Эфир */}
        <div style={{ flex: 1, minWidth: '200px' }}>
          <Ether />   {/* создайте компонент Ether */}
        </div>
      </div>
    </div>
  );
}

export default App;