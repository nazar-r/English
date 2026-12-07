import useNavigation from '../../src.b.extentions/items.navigation'
import BackgroundAnimation from '../components.items/items.animations/background.animations'

const WelcomePageContent = () => {
    const { navigate: onNavigate } = useNavigation()

    return (
        <div className="section" id="home">
            <div className="welcome-section">
                <div className="welcome-section__content">
                    <p className="welcome-section__intro">Привіт! Рада тебе бачити</p>
                    <div className="welcome-section__title" role="heading" aria-level={1}>Good English <span className="welcome-section__accent">Enough!</span></div>
                    <p className="welcome-section__subtitle">Англійська, яку хочеться говорити.</p>
                    <p className="welcome-section__description">Онлайн-уроки з Богданою Рожаловською: без страху помилок, із цікавими розмовами та у твоєму темпі.</p>
                    <div className="welcome-section__actions">
                        <div className="welcome-section__link" role="button" tabIndex={0} onClick={() => onNavigate('about')} onKeyDown={event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); onNavigate('about') } }}>Познайомитись <span className="welcome-section__arrow" aria-hidden="true">↗</span></div>
                        <div className="welcome-section__secondary" role="button" tabIndex={0} onClick={() => onNavigate('features')} onKeyDown={event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); onNavigate('features') } }}>Про навчання</div>
                    </div>
                </div>
                <span className="welcome-section__sticker" aria-hidden="true">you can!</span>
            </div>
            <BackgroundAnimation />
        </div>
    )
}

export default WelcomePageContent