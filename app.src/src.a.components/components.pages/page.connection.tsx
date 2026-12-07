const ConnectionPageContent = () => {
    return (
        <div className="section" id="connection">
            <div className="reviews-section">
                <div className="reviews-section__content">
                    <p className="reviews-section__intro">Слова, що надихають</p>
                    <div className="reviews-section__title" role="heading" aria-level={2}>Історії <span className="reviews-section__accent">учнів.</span></div>
                    <p className="reviews-section__description">Маленькі перемоги на шляху до великих розмов. Гортай, щоб прочитати більше.</p>
                    <p className="reviews-section__disclaimer">Вигадані приклади відгуків. Фото ілюстративні.</p>
                </div>
                <ul className="reviews-section__list" tabIndex={0} aria-label="Приклади відгуків">
                    <li className="reviews-section__card" tabIndex={0}>
                        <span className="reviews-section__quote" aria-hidden="true">“</span>
                        <p className="reviews-section__text">Раніше я довго підбирала слова, а тепер не боюся говорити. На заняттях можна помилятися і просто бути собою.</p>
                        <div className="reviews-section__person">
                            <img className="reviews-section__avatar" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&amp;fit=crop&amp;w=120&amp;h=120&amp;q=80" alt="" loading="lazy" />
                            <div className="reviews-section__author">
                                <p className="reviews-section__name">Аня</p>
                                <p className="reviews-section__detail">Приклад відгуку</p>
                            </div>
                        </div>
                    </li>
                    <li className="reviews-section__card" tabIndex={0}>
                        <span className="reviews-section__quote" aria-hidden="true">“</span>
                        <p className="reviews-section__text">Граматика нарешті перестала бути страшним словом. Подобається, що нове одразу можна використати в розмові.</p>
                        <div className="reviews-section__person">
                            <img className="reviews-section__avatar" src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&amp;fit=crop&amp;w=120&amp;h=120&amp;q=80" alt="" loading="lazy" />
                            <div className="reviews-section__author">
                                <p className="reviews-section__name">Максим</p>
                                <p className="reviews-section__detail">Приклад відгуку</p>
                            </div>
                        </div>
                    </li>
                    <li className="reviews-section__card" tabIndex={0}>
                        <span className="reviews-section__quote" aria-hidden="true">“</span>
                        <p className="reviews-section__text">Уроки стали моїм часом для себе. Крок за кроком англійська звучить усе природніше, навіть у подорожах.</p>
                        <div className="reviews-section__person">
                            <img className="reviews-section__avatar" src="https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&amp;fit=crop&amp;w=120&amp;h=120&amp;q=80" alt="" loading="lazy" />
                            <div className="reviews-section__author">
                                <p className="reviews-section__name">Софія</p>
                                <p className="reviews-section__detail">Приклад відгуку</p>
                            </div>
                        </div>
                    </li>
                </ul>
            </div>
        </div>
    )
}

export default ConnectionPageContent