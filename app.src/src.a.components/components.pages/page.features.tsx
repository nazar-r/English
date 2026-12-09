import FeatureCard from '../components.items/items.feature.card'

const FeaturesPageContent = () => {
    return (
        <div className="section" id="features">
            <div className="features-section">
                <div className="features-section__content">
                    <div className="features-section__title" role="heading" aria-level={2}>
                        Англійська <span className="features-section__accent">для твого життя.</span>
                    </div>
                    <p className="features-section__description">Обираємо ціль, темп і теми разом: на заняттях є місце живій розмові, практиці та твоїм справжнім інтересам.</p>
                </div>
                <ul className="features-section__list" tabIndex={0} aria-label="Можливості навчання">
                    <FeatureCard />
                </ul>
            </div>
        </div>
    )
}

export default FeaturesPageContent
