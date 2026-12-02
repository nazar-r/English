const FeatureCard = () => {
    return (
        <>
            <div className="feature-card peach">
                <div className="feature-top">
                    <div>01 / 03</div>
                    <div className="feature-icon" aria-hidden="true">◌</div>
                </div>
                <div>
                    <div className="feature-title" role="heading" aria-level={3}>На одній хвилі</div>
                    <p>Розмови, які починаються легко і тривають стільки, скільки потрібно.</p>
                </div>
                <div className="feature-arrow icon" aria-hidden="true">↗</div>
            </div>
            <div className="feature-card lavender">
                <div className="feature-top">
                    <div>02 / 03</div>
                    <div className="feature-icon" aria-hidden="true">◇</div>
                </div>
                <div>
                    <div className="feature-title" role="heading" aria-level={3}>Особистий простір</div>
                    <p>Твоє спілкування заслуговує на увагу, повагу та приватність.</p>
                </div>
                <div className="feature-arrow icon" aria-hidden="true">↗</div>
            </div>
            <div className="feature-card lime">
                <div className="feature-top">
                    <div>03 / 03</div>
                    <div className="feature-icon" aria-hidden="true">◎</div>
                </div>
                <div>
                    <div className="feature-title" role="heading" aria-level={3}>Без кордонів</div>
                    <p>Залишайся поруч із важливими людьми, де б ви не були.</p>
                </div>
                <div className="feature-arrow icon" aria-hidden="true">↗</div>
            </div>
        </>
    )
}

export default FeatureCard