import { useState } from 'react'
import useNavigation from '../../src.b.extentions/items.navigation'

const Header = () => {
    const { active, navigate: onNavigate } = useNavigation()
    const [menuOpen, setMenuOpen] = useState(false)

    const navigateFromMenu = (id: string) => {
        onNavigate(id)
        setMenuOpen(false)
    }

    return (
        <div className="header">
            <div className="header-inner wrap">
                <div className="brand" role="button" tabIndex={0} onClick={() => onNavigate('home')} onKeyDown={event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); onNavigate('home') } }} aria-label="Bohdana — на головну">
                    Good English
                    <div className="brand-accent">.</div>
                </div>
                <div className={menuOpen ? 'navigation open' : 'navigation'} role="navigation" aria-label="Головна навігація">
                    <div className={active === 'about' ? 'navigation-item active' : 'navigation-item'} role="button" tabIndex={0} onClick={() => navigateFromMenu('about')} onKeyDown={event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); navigateFromMenu('about') } }}>Про викладача</div>
                    <div className={active === 'features' ? 'navigation-item active' : 'navigation-item'} role="button" tabIndex={0} onClick={() => navigateFromMenu('features')} onKeyDown={event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); navigateFromMenu('features') } }}>Компетенції</div>
                    <div className={active === 'features' ? 'navigation-item active' : 'navigation-item'} role="button" tabIndex={0} onClick={() => navigateFromMenu('features')} onKeyDown={event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); navigateFromMenu('features') } }}>Можливості</div>
                    <div className={active === 'connection' ? 'navigation-item active' : 'navigation-item'} role="button" tabIndex={0} onClick={() => navigateFromMenu('connection')} onKeyDown={event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); navigateFromMenu('connection') } }}>Час та Ціни</div>
                </div>
                <div className="header-cta" role="button" tabIndex={0} onClick={() => onNavigate('start')} onKeyDown={event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); onNavigate('start') } }}>
                    Почати
                    <div className="icon" aria-hidden="true">↗</div>
                </div>
                <div className="menu-toggle" role="button" tabIndex={0} aria-label={menuOpen ? 'Закрити меню' : 'Відкрити меню'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)} onKeyDown={event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); setMenuOpen(!menuOpen) } }}>
                    {menuOpen ? '×' : '☰'}
                </div>
            </div>
        </div>
    )
}

export default Header