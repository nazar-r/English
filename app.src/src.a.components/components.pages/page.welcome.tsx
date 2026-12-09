import useNavigation from '../../src.b.extentions/items.navigation'

const WelcomePageContent = () => {
    const { navigate } = useNavigation()

    return (
        <div className="welcome-section">
            <div className="welcome-section__backdrop" aria-hidden="true">
                <div className="welcome-section__backdrop-orbit--one" />
                <div className="welcome-section__backdrop-orbit--two" />
                <div className="welcome-section__backdrop-glow" />
            </div>
            <div className="welcome-section__container">
                <div className="welcome-section__title">Good<span className="welcome-section__title-accent">Enough!</span></div>
                <div className="welcome-section__byline">школа Богдани Рожаловської</div>
                <div className="welcome-section__description">Слова, думки й маленькі відкриття про англійську та життя між рядків. Читай у своєму темпі й забирай із собою те, що відгукнулося.</div>
                <div className="welcome-section__button"> <div className="welcome-section__button--title">Ознайомитися</div><div className="welcome-section__button--icon">↘</div></div>
            </div>

            <div className="welcome-section__portrait">
                <img src="/DSC_5850.jpeg" fetchPriority="high" />
                <div className="welcome-section__portrait-title">
                    <div className="welcome-section__portrait-title__icon">B.</div>
                    <div className="welcome-section__portrait-title__description">Привіт, це я</div>
                </div>
                {/* <div className="welcome-section__floating-note--top">
                    <p className="welcome-section__note-icon">✳</p>
                    <p className="welcome-section__note-copy">Навчимось разом!</p>
                </div>
                <div className="welcome-section__floating-note--side">
                    <div className="welcome-section__note-dot" />
                    <p className="welcome-section__note-copy">Навчимось разом!</p>
                </div> */}
            </div>
        </div>
    )
}

export default WelcomePageContent
