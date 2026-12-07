import useNavigation from '../../src.b.extentions/items.navigation'

const WelcomePageContent = () => {
    const navigateToPage = useNavigation()

    return (<>
        <div className="welcome-section" id="home">
            <div className="welcome-section__article">
                <div className="welcome-section__article--title">Good <span className="welcome-section__accent">English</span><span className="welcome-section__accent-1">Enough!</span></div>
                <div className="welcome-section__article--description">Онлайн-школа Богдани Рожаловської</div>
            </div>
            <div className="welcome-section__article-bottom">
                <div className="welcome-section__article-bottom--title">Ознайомитись<div className="welcome-section__article-bottom--button">↘</div></div>
            </div>
        </div>
    </>)
}

export default WelcomePageContent