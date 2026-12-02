import useNavigation from '../../src.b.extentions/items.navigation'

const ConnectionPageContent = () => {
    const { navigate: onNavigate } = useNavigation()

    return (
        <div className="connection section" id="connection">
            <div className="wrap section-inner">
                <div className="section-label light-label">
                    <div>03 / БЛИЖЧЕ ОДНЕ ДО ОДНОГО</div>
                    <div>ЗАВЖДИ НА ЗВ'ЯЗКУ</div>
                </div>
                <div className="connection-grid">
                    <div>
                        <div className="section-heading" role="heading" aria-level={2}>
                            <div>Твій світ.</div>
                            <div className="connection-heading-accent">Твої люди.</div>
                        </div>
                        <p>Від «ти як?» до розмов до ранку. Є повідомлення, які змінюють цілий день.</p>
                        <div className="pill-button light-button" role="button" tabIndex={0} onClick={() => onNavigate('start')} onKeyDown={event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); onNavigate('start') } }}>
                            Залишатися на зв'язку
                            <div className="icon" aria-hidden="true">↗</div>
                        </div>
                    </div>
                    <div className="conversation" aria-label="Приклад розмови">
                        <div className="conversation-header">
                            <div className="avatar">М</div>
                            <div>
                                <div className="conversation-name">Марта</div>
                                <div className="conversation-status">
                                    <div className="status-dot" />
                                    {' '}на зв'язку
                                </div>
                            </div>
                            <div className="conversation-dots">•••</div>
                        </div>
                        <div className="bubble incoming">
                            Привіт! Як твій день? ✨
                            <div className="bubble-time">14:02</div>
                        </div>
                        <div className="bubble outgoing">
                            Вже краще, бо ти написала ❤️
                            <div className="bubble-time">
                                14:03
                                <div className="icon" aria-hidden="true">✓</div>
                            </div>
                        </div>
                        <div className="bubble incoming">Тоді розповідай все!</div>
                        <div className="typing">
                            <div />
                            <div />
                            <div />
                        </div>
                    </div>
                </div>
                <div className="connection-foot">
                    <div>ДЛЯ ВСІХ ВАЖЛИВИХ «ПРИВІТ»</div>
                    <div>♥</div>
                </div>
            </div>
        </div>
    )
}

export default ConnectionPageContent