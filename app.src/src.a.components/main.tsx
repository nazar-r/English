import { useEffect, useState } from 'react'
import { ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, Check, Globe2, Menu, MessageCircle, ShieldCheck, Sparkles, X } from 'lucide-react'
import BackgroundAnimation from './components.items/items.animations/background.animations'
import '../src.b.styles/global.css'

const sections = [
    { id: 'home', label: 'Головна', number: '01' },
    { id: 'about', label: 'Про нас', number: '02' },
    { id: 'features', label: 'Можливості', number: '03' },
    { id: 'connection', label: 'Спілкування', number: '04' },
    { id: 'start', label: 'Почати', number: '05' },
]

function navigate(id: string) {
    const section = document.getElementById(id)
    if (!section) return
    if (window.location.pathname !== `/${id}`) window.history.pushState(null, '', `/${id}`)
    section.scrollIntoView({ behavior: 'smooth' })
}

function Hero() {
    return (
        <section className="hero section" id="home" aria-labelledby="hero-title">
            <BackgroundAnimation />
            <div className="hero-content wrap">
                <div className="hero-eyebrow"><span className="status-dot" /> ПРОСТІР ДЛЯ СПРАВЖНІХ РОЗМОВ <span>2026 / ONLINE</span></div>
                <h1 id="hero-title">GOOD ENGLISH<span className="period">.</span><br /><span>Навчайся легко!</span></h1>
                <div className="hero-bottom">
                    <p>Думки, історії, моменти. Усе важливе починається з простого повідомлення.</p>
                    <button className="round-button hero-arrow" onClick={() => navigate('about')} aria-label="Дізнатись більше"><ArrowDownRight size={30} /></button>
                </div>
            </div>
            <div className="hero-footer wrap"><span>ЗВ'ЯЗОК, ЯКИЙ ВІДЧУВАЄТЬСЯ</span><span>ГОРТАЙТЕ, ЩОБ ВІДКРИТИ <ArrowDown size={14} /></span></div>
        </section>
    )
}

function About() {
    return (
        <section className="about section" id="about">
            <div className="wrap section-inner">
                <div className="section-label"><span>01 / ІДЕЯ</span><Sparkles size={18} /></div>
                <div className="about-grid">
                    <h2>Менше шуму.<br /><span>Більше</span> тебе.</h2>
                    <div className="about-copy"><span className="small-star">✳</span><p>Ми віримо, що технології мають зближувати. Без зайвого. Без складнощів. Просто ти та люди, які мають значення.</p><button className="text-link" onClick={() => navigate('features')}>Що всередині <ArrowUpRight size={19} /></button></div>
                </div>
                <div className="about-foot"><span>СТВОРЕНО ДЛЯ ЖИВОГО СПІЛКУВАННЯ</span><span>НЕЗАЛЕЖНО ВІД ВІДСТАНІ ↗</span></div>
            </div>
        </section>
    )
}

function Features() {
    const items = [
        { number: '01', icon: <MessageCircle />, title: 'На одній хвилі', copy: 'Розмови, які починаються легко і тривають стільки, скільки потрібно.', color: 'peach' },
        { number: '02', icon: <ShieldCheck />, title: 'Особистий простір', copy: 'Твоє спілкування заслуговує на увагу, повагу та приватність.', color: 'lavender' },
        { number: '03', icon: <Globe2 />, title: 'Без кордонів', copy: 'Залишайся поруч із важливими людьми, де б ви не були.', color: 'lime' },
    ]
    return (
        <section className="features section" id="features">
            <div className="wrap section-inner">
                <div className="section-label"><span>02 / МОЖЛИВОСТІ</span><span>У ВСЬОМУ Є СЕНС</span></div>
                <div className="features-heading"><h2>Все для зв'язку.<br /><span>І нічого зайвого.</span></h2><p>Маленькі деталі створюють великий комфорт.</p></div>
                <div className="feature-grid">{items.map(item => <article className={`feature-card ${item.color}`} key={item.number}><div className="feature-top"><span>{item.number} / 03</span>{item.icon}</div><div><h3>{item.title}</h3><p>{item.copy}</p></div><ArrowUpRight className="feature-arrow" size={22} /></article>)}</div>
            </div>
        </section>
    )
}

function Connection() {
    return (
        <section className="connection section" id="connection">
            <div className="wrap section-inner">
                <div className="section-label light-label"><span>03 / БЛИЖЧЕ ОДНЕ ДО ОДНОГО</span><span>ЗАВЖДИ НА ЗВ'ЯЗКУ</span></div>
                <div className="connection-grid"><div><h2>Твій світ.<br /><span>Твої люди.</span></h2><p>Від «ти як?» до розмов до ранку. Є повідомлення, які змінюють цілий день.</p><button className="pill-button light-button" onClick={() => navigate('start')}>Залишатися на зв'язку <ArrowUpRight size={18} /></button></div><div className="conversation" aria-label="Приклад розмови"><div className="conversation-header"><div className="avatar">М</div><div><strong>Марта</strong><small><span className="status-dot" /> на зв'язку</small></div><span className="conversation-dots">•••</span></div><div className="bubble incoming">Привіт! Як твій день? ✨<small>14:02</small></div><div className="bubble outgoing">Вже краще, бо ти написала ❤️<small>14:03 <Check size={12} /></small></div><div className="bubble incoming">Тоді розповідай все!</div><div className="typing"><span /><span /><span /></div></div></div>
                <div className="connection-foot"><span>ДЛЯ ВСІХ ВАЖЛИВИХ «ПРИВІТ»</span><span>♥</span></div>
            </div>
        </section>
    )
}

function Start() {
    return (
        <section className="start section" id="start"><div className="wrap section-inner"><div className="section-label"><span>04 / ПОЧНИ РОЗМОВУ</span><span>ТУТ І ЗАРАЗ</span></div><div className="start-content"><div className="start-symbol">✳</div><h2>Є що сказати?</h2><p>Найкращий момент написати — зараз.</p><button className="pill-button dark-button" onClick={() => navigate('about')}>Дізнатися більше <ArrowUpRight size={19} /></button></div><footer><button className="brand footer-brand" onClick={() => navigate('home')}>Bohdana<i>.</i></button><span>СТВОРЕНО ДЛЯ БЛИЗЬКОСТІ © 2026</span><button className="back-top" onClick={() => navigate('home')}>НА ПОЧАТОК <ArrowUpRight size={16} /></button></footer></div></section>
    )
}

export default function Main() {
    const [active, setActive] = useState('home')
    const [menuOpen, setMenuOpen] = useState(false)

    useEffect(() => {
        const scrollToPath = () => {
            const id = window.location.pathname.slice(1) || 'home'
            const section = document.getElementById(id)
            if (section) section.scrollIntoView({ behavior: 'instant' })
        }
        scrollToPath()
        window.addEventListener('popstate', scrollToPath)
        const observer = new IntersectionObserver(entries => {
            for (const entry of entries) {
                if (entry.isIntersecting) {
                    const id = entry.target.id
                    setActive(id)
                    if (window.location.pathname !== `/${id}`) window.history.replaceState(null, '', `/${id}`)
                }
            }
        }, { rootMargin: '-40% 0px -45% 0px' })
        document.querySelectorAll('.section').forEach(section => observer.observe(section))
        return () => { observer.disconnect(); window.removeEventListener('popstate', scrollToPath) }
    }, [])

    return <><header className="header"><div className="header-inner wrap"><button className="brand" onClick={() => navigate('home')} aria-label="Bohdana — на головну">Good English<i>.</i></button><nav className={menuOpen ? 'navigation open' : 'navigation'} aria-label="Головна навігація">{sections.slice(1, 4).map(section => <button className={active === section.id ? 'active' : ''} key={section.id} onClick={() => { navigate(section.id); setMenuOpen(false) }}>{section.label}</button>)}</nav><button className="header-cta" onClick={() => navigate('start')}>Почати <ArrowUpRight size={16} /></button><button className="menu-toggle" aria-label={menuOpen ? 'Закрити меню' : 'Відкрити меню'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={22} /> : <Menu size={22} />}</button></div></header><main><Hero /><About /><Features /><Connection /><Start /></main><div className="section-indicator" aria-hidden="true"><span>{sections.find(section => section.id === active)?.number}</span><div /><span>05</span></div></>
}