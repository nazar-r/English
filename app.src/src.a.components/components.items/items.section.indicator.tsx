import useNavigation from '../../src.b.extentions/items.navigation'

const SectionIndicator = () => {
    const { active } = useNavigation(true)
    const number = active === 'home' ? '01' : active === 'about' ? '02' : active === 'features' ? '03' : active === 'connection' ? '04' : '05'

    return (
        <div className="section-indicator" aria-hidden="true">
            <p>{number}</p>
            <div className="section-indicator-line" />
            <p>05</p>
        </div>
    )
}

export default SectionIndicator