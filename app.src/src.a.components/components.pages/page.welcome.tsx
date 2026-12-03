import useNavigation from '../../src.b.extentions/items.navigation'
import BackgroundAnimation from '../components.items/items.animations/background.animations'

const WelcomePageContent = () => {
    const navigateToPage = useNavigation()

    return (<>
        <div className="welcome-section" id="home">
            <div className="welcome-section__article">
                <div className="welcome-section__article--title">Good English!</div>
                <div className="welcome-section__article--description">Онлайн-школа Богдани Рожаловської</div>
            </div>
            <div className="welcome-section__article-bottom">
                {/* <div className="welcome-section__article-bottom--title">Вчись</div> */}
                {/* <div className="welcome-section__article-bottom--title">Твори</div> */}
                <div className="welcome-section__article-bottom--title">Ознайомитись<div className="welcome-section__article-bottom--button">↘</div></div>
            </div>

            {/* <div className="hero-content wrap">
                <div className="hero-eyebrow">
                    <div className="status-dot" />
                    ПРОСТІР ДЛЯ СПРАВЖНІХ РОЗМОВ
                    <div className="hero-online">2026 / ONLINE</div>
                </div>
                <div className="hero-title" id="hero-title" role="heading" aria-level={1}>
                    <div>
                        GOOD ENGLISH
                        <div className="period">.</div>
                        </div>
                    <div className="hero-title-subtitle">Навчайся легко!</div>
                </div>
                <div className="hero-bottom">
                    <p>Думки, історії, моменти. Усе важливе починається з простого повідомлення.</p>
                    <div className="round-button hero-arrow" role="button" tabIndex={0} onClick={() => onNavigate('about')} onKeyDown={event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); onNavigate('about') } }} aria-label="Дізнатись більше">
                        <div className="hero-arrow-icon" aria-hidden="true">↘</div>
                    </div>
                </div>
            </div>
            <div className="hero-footer wrap">
                <div>ЗВ'ЯЗОК, ЯКИЙ ВІДЧУВАЄТЬСЯ</div>
                <div className="hero-footer-scroll">
                    ГОРТАЙТЕ, ЩОБ ВІДКРИТИ
                    <div className="icon" aria-hidden="true">↓</div>
                    </div>
            </div> */}
        </div>
        <BackgroundAnimation />
    </>)
}

export default WelcomePageContent