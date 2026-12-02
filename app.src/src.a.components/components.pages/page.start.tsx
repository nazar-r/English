import useNavigation from '../../src.b.extentions/items.navigation'

const StartPageContent = () => {
    const { navigate: onNavigate } = useNavigation()

    return (
        <div className="start section" id="start">
            <div className="wrap section-inner">
                <div className="section-label">
                    <div>04 / ПОЧНИ РОЗМОВУ</div>
                    <div>ТУТ І ЗАРАЗ</div>
                </div>
                <div className="start-content">
                    <div className="start-symbol">✳</div>
                    <div className="section-heading" role="heading" aria-level={2}>Є що сказати?</div>
                    <p>Найкращий момент написати — зараз.</p>
                    <div className="pill-button dark-button" role="button" tabIndex={0} onClick={() => onNavigate('about')} onKeyDown={event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); onNavigate('about') } }}>
                        Дізнатися більше
                        <div className="icon" aria-hidden="true">↗</div>
                    </div>
                </div>
                <div className="footer">
                    <div className="brand footer-brand" role="button" tabIndex={0} onClick={() => onNavigate('home')} onKeyDown={event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); onNavigate('home') } }}>
                        Bohdana
                        <div className="brand-accent">.</div>
                    </div>
                    <div className="footer-copy">СТВОРЕНО ДЛЯ БЛИЗЬКОСТІ © 2026</div>
                    <div className="back-top" role="button" tabIndex={0} onClick={() => onNavigate('home')} onKeyDown={event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); onNavigate('home') } }}>
                        НА ПОЧАТОК
                        <div className="icon" aria-hidden="true">↗</div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default StartPageContent