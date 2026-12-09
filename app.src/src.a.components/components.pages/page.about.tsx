import useNavigation from '../../src.b.extentions/items.navigation'

const AboutPageContent = () => {
    const { navigate: onNavigate } = useNavigation()

    return (
        <div className="section" id="about">
            <div className="about-section">
                {/* <div className="about-section__photo">
                    <img className="about-section__image" src="/DSC_5850.jpeg" alt="Богдана, викладачка англійської" loading="lazy" />
                </div> */}
                <div className="about-section__content">
                    <div className="about-section__title">
                        Привіт, я <span className="about-section__accent">Богдана.</span>
                    </div>
                    <p className="about-section__description">Я викладачка англійської. Допомагаю знайти свої слова — навіть коли здається, що знаєш тільки «London is the capital».</p>
                    <p className="about-section__description">А тут — мій особистий блог: нотатки про мову, викладання й маленькі відкриття, які роблять навчання частиною життя.</p>
                    <div className="about-section__title">
                        Мої <span className="about-section__accent">цінності</span>
                    </div>
                    <div className="about-section__values">
                        <div className="about-section__value">
                            <span className="about-section__number">1</span>
                            <div className="about-section__value-content">
                                <div className="about-section__value-title" role="heading" aria-level={3}>Підтримка</div>
                                <p className="about-section__value-text">Помилки — частина навчання, а не привід мовчати.</p>
                            </div>
                        </div>
                        <div className="about-section__value">
                            <span className="about-section__number">2</span>
                            <div className="about-section__value-content">
                                <div className="about-section__value-title" role="heading" aria-level={3}>Твій темп</div>
                                <p className="about-section__value-text">Рухаємося до твоїх цілей без зайвого поспіху.</p>
                            </div>
                        </div>
                        <div className="about-section__value">
                            <span className="about-section__number">3</span>
                            <div className="about-section__value-content">
                                <div className="about-section__value-title" role="heading" aria-level={3}>Жива мова</div>
                                <p className="about-section__value-text">Вчимо те, що знадобиться у справжніх розмовах.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default AboutPageContent
