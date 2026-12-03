import useNavigation from '../../src.b.extentions/items.navigation'
import BackgroundAnimation from '../components.items/items.animations/background.animations'

const WelcomePageContent = () => {
    const navigateToPage = useNavigation()

    return (<>
        <div className="welcome-section" id="home">
            <div className="welcome-section__article">
                <div className="welcome-section__article--title">Good English!</div>
                <div className="welcome-section__article--description">Онлайн-школа Богдани Рожаловської</div>
            </div>
            <div className="welcome-section__article-bottom">
                <div className="welcome-section__article-bottom--title">Ознайомитись<div className="welcome-section__article-bottom--button">↘</div></div>
            </div>
        </div>
        <BackgroundAnimation />
    </>)
}

export default WelcomePageContent