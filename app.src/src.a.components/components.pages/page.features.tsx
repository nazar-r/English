import FeatureCard from '../components.items/items.feature.card'

const FeaturesPageContent = () => {
    return (
        <div className="section" id="features">
            <div className="features-section">
                <div className="features-section__content">
                    <p className="features-section__intro">Вчимося разом</p>
                    <div className="features-section__title" role="heading" aria-level={2}>
                        Англійська <span className="features-section__accent">для тебе.</span>
                    </div>
                    <p className="features-section__description">Кожен крок — ближче до розмов без перекладача в голові.</p>
                </div>
                <ul className="features-section__list" tabIndex={0} aria-label="Можливості навчання">
                    <FeatureCard />
                </ul>
            </div>
        </div>
    )
}

export default FeaturesPageContent
