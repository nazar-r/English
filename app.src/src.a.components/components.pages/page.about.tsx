import useNavigation from '../../src.b.extentions/items.navigation'

const AboutPageContent = () => {
    const { navigate: onNavigate } = useNavigation()

    return (
        <div className="section" id="about">
            <div className="about-section">
                <div className="about-section__photo">
                    <img className="about-section__image" src="/DSC_5850.jpeg" alt="Богдана, викладачка англійської" loading="lazy" />
                    <span className="about-section__sticker" aria-hidden="true">hello!</span>
                </div>
                <div className="about-section__content">
                    <p className="about-section__intro">Приємно познайомитись!</p>
                    <div className="about-section__title" role="heading" aria-level={2}>
                        Привіт, я <span className="about-section__accent">Богдана.</span>
                    </div>
                    <p className="about-section__description">Я викладачка англійської. Допомагаю знайти свої слова — навіть коли здається, що знаєш тільки «London is the capital».</p>
                    <p className="about-section__description">Бо Past Simple — не привід ускладнювати життя, а помилки — просто частина розмови.</p>
                    <div className="about-section__link" role="button" tabIndex={0} onClick={() => onNavigate('features')} onKeyDown={event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); onNavigate('features') } }}>
                        Дізнатись більше <span className="about-section__arrow" aria-hidden="true">↗</span>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default AboutPageContent
