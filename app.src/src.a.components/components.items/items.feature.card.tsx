const FeatureCard = () => {
    return (
        <>
            <li className="features-section__card">
                <span className="features-section__symbol" aria-hidden="true">✳</span>
                <div className="features-section__card-title" role="heading" aria-level={3}>Розмовна англійська</div>
                <p className="features-section__card-description">Тренуємо слова й фрази, які допомагають вільніше говорити у щоденних ситуаціях.</p>
            </li>
            <li className="features-section__card">
                <span className="features-section__symbol" aria-hidden="true">✽</span>
                <div className="features-section__card-title" role="heading" aria-level={3}>Англійська для роботи й подорожей</div>
                <p className="features-section__card-description">Працюємо з практичними темами та ситуаціями, які важливі саме для тебе.</p>
            </li>
            <li className="features-section__card">
                <span className="features-section__symbol" aria-hidden="true">✦</span>
                <div className="features-section__card-title" role="heading" aria-level={3}>Індивідуальний формат</div>
                <p className="features-section__card-description">Рухаємось крок за кроком, з увагою до твого рівня, цілей і темпу.</p>
            </li>
        </>
    )
}

export default FeatureCard
