const FeatureCard = () => {
    return (
        <>
            <li className="features-section__card">
                <span className="features-section__symbol" aria-hidden="true">✳</span>
                <div className="features-section__card-title" role="heading" aria-level={3}>Жива мова</div>
                <p className="features-section__card-description">Говоримо про життя, а не лише про вправи з підручника.</p>
            </li>
            <li className="features-section__card">
                <span className="features-section__symbol" aria-hidden="true">✽</span>
                <div className="features-section__card-title" role="heading" aria-level={3}>Твій темп</div>
                <p className="features-section__card-description">Рухаємось крок за кроком, з увагою до твоїх цілей.</p>
            </li>
            <li className="features-section__card">
                <span className="features-section__symbol" aria-hidden="true">✦</span>
                <div className="features-section__card-title" role="heading" aria-level={3}>Більше впевненості</div>
                <p className="features-section__card-description">Помилятися можна. Не говорити через страх — необов’язково.</p>
            </li>
        </>
    )
}

export default FeatureCard
