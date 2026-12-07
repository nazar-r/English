import useNavigation from '../../src.b.extentions/items.navigation'

const StartPageContent = () => {
    const { navigate: onNavigate } = useNavigation()

    return (
        <div className="section" id="start">
            <div className="start-section">
                <div className="start-section__content">
                    <span className="start-section__sticker" aria-hidden="true">let's go!</span>
                    <p className="start-section__intro">Твоя англійська починається тут</p>
                    <div className="start-section__title" role="heading" aria-level={2}>Готові <span className="start-section__accent">знайомитись?</span></div>
                    <p className="start-section__description">Почнімо з простого: дізнайся більше про мене та навчання.</p>
                    <div className="start-section__link" role="button" tabIndex={0} onClick={() => onNavigate('about')} onKeyDown={event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); onNavigate('about') } }}>
                        Дізнатися більше <span className="start-section__arrow" aria-hidden="true">↗</span>
                    </div>
                </div>
                <div className="start-section__footer">
                    <p className="start-section__brand">Good English</p>
                    <div className="start-section__back" role="button" tabIndex={0} onClick={() => onNavigate('home')} onKeyDown={event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); onNavigate('home') } }}>На початок ↑</div>
                </div>
            </div>
        </div>
    )
}

export default StartPageContent