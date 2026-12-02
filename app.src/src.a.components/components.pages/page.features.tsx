import FeatureCard from '../components.items/items.feature.card'

const FeaturesPageContent = () => {
    return (
        <div className="features section" id="features">
            <div className="wrap section-inner">
                <div className="section-label">
                    <div>02 / МОЖЛИВОСТІ</div>
                    <div>У ВСЬОМУ Є СЕНС</div>
                </div>
                <div className="features-heading">
                    <div className="section-heading" role="heading" aria-level={2}>
                        <div>Все для зв'язку.</div>
                        <div className="heading-accent">І нічого зайвого.</div>
                    </div>
                    <p>Маленькі деталі створюють великий комфорт.</p>
                </div>
                <div className="feature-grid">
                    <FeatureCard />
                </div>
            </div>
        </div>
    )
}

export default FeaturesPageContent