import useNavigation from '../../src.b.extentions/items.navigation'

const AboutPageContent = () => {
    const { navigate: onNavigate } = useNavigation()

    return (
        <div className="about section" id="about">
            <div className="wrap section-inner">
                <div className="section-label">
                    <div>01 / ІДЕЯ</div>
                    <div className="icon" aria-hidden="true">✳</div>
                </div>
                <div className="about-grid">
                    <div className="section-heading" role="heading" aria-level={2}>
                        <div>Менше шуму.</div>
                        <div>
                            <div className="heading-accent">Більше</div>
                            {' '}тебе.
                        </div>
                    </div>
                    <div className="about-copy">
                        <div className="small-star">✳</div>
                        <p>Ми віримо, що технології мають зближувати. Без зайвого. Без складнощів. Просто ти та люди, які мають значення.</p>
                        <div className="text-link" role="button" tabIndex={0} onClick={() => onNavigate('features')} onKeyDown={event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); onNavigate('features') } }}>
                            Що всередині
                            <div className="icon" aria-hidden="true">↗</div>
                        </div>
                    </div>
                </div>
                <div className="about-foot">
                    <div>СТВОРЕНО ДЛЯ ЖИВОГО СПІЛКУВАННЯ</div>
                    <div>НЕЗАЛЕЖНО ВІД ВІДСТАНІ ↗</div>
                </div>
            </div>
        </div>
    )
}

export default AboutPageContent