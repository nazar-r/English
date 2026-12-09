const ConnectionPageContent = () => {
    return (
        <div className="section" id="reviews">
            <div className="reviews-section">
                <div className="reviews-section__content">
                    <div className="reviews-section__title" role="heading" aria-level={2}>Історії <span className="reviews-section__accent">учнів.</span></div>
                    <p className="reviews-section__description">Маленькі перемоги на шляху до великих розмов. Гортай, щоб прочитати більше.</p>
                    <p className="reviews-section__disclaimer">Тексти нижче — приклади оформлення. Замініть їх реальними відгуками за згодою авторів.</p>
                </div>
                <ul className="reviews-section__list" tabIndex={0} aria-label="Приклади відгуків">
                    <li className="reviews-section__card" tabIndex={0}>
                        <span className="reviews-section__quote" aria-hidden="true">“</span>
                        <p className="reviews-section__text">Раніше я довго підбирала слова, а тепер не боюся говорити. На заняттях можна помилятися і просто бути собою.</p>
                        <div className="reviews-section__person">
                            <span className="reviews-section__avatar" aria-hidden="true">А</span>
                            <div className="reviews-section__author">
                                <p className="reviews-section__name">Аня</p>
                                <p className="reviews-section__detail">Демонстраційний текст</p>
                            </div>
                        </div>
                    </li>
                    <li className="reviews-section__card" tabIndex={0}>
                        <span className="reviews-section__quote" aria-hidden="true">“</span>
                        <p className="reviews-section__text">Граматика нарешті перестала бути страшним словом. Подобається, що нове одразу можна використати в розмові.</p>
                        <div className="reviews-section__person">
                            <span className="reviews-section__avatar" aria-hidden="true">М</span>
                            <div className="reviews-section__author">
                                <p className="reviews-section__name">Максим</p>
                                <p className="reviews-section__detail">Демонстраційний текст</p>
                            </div>
                        </div>
                    </li>
                    <li className="reviews-section__card" tabIndex={0}>
                        <span className="reviews-section__quote" aria-hidden="true">“</span>
                        <p className="reviews-section__text">Уроки стали моїм часом для себе. Крок за кроком англійська звучить усе природніше, навіть у подорожах.</p>
                        <div className="reviews-section__person">
                            <span className="reviews-section__avatar" aria-hidden="true">С</span>
                            <div className="reviews-section__author">
                                <p className="reviews-section__name">Софія</p>
                                <p className="reviews-section__detail">Демонстраційний текст</p>
                            </div>
                        </div>
                    </li>
                </ul>
            </div>
        </div>
    )
}

export default ConnectionPageContent