export default function App() {
  return (
    <>
      <canvas id="bgCanvas"></canvas>
      <div className="container">
        <header className="section header">
          <h1>Английский для путешествий</h1>
          <p className="hero-subtitle">
            Мечтаете, чтобы ваш ребёнок свободно общался за границей —
            от заказа кофе до поиска утраченного чемодана?
          </p>
        </header>

        <section className="section">
          <h2>📌 Для кого курс</h2>
          <ul className="audience-list">
            <li>Первая группа: <strong>4–5 класс</strong></li>
            <li>Вторая группа: <strong>6–8 класс</strong></li>
          </ul>
        </section>

        <section className="section call-to-action">
          <h2>📢 Набор открыт!</h2>
          <p>Места ограничены. Запишитесь заранее.</p>
          <button className="cta-button" onClick={() => alert('Свяжитесь со мной для записи')}>
            Записаться
          </button>
        </section>
      </div>
    </>
  )
}
