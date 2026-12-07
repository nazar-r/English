import { lazy, Suspense } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import '../src.b.styles/index.css'

const Header = lazy(() => import('./components.items/items.header'))
const SectionIndicator = lazy(() => import('./components.items/items.section.indicator'))
const FluidBackground = lazy(() => import('./components.items/items.animations/background.animations'))
const StartPageContent = lazy(() => import('./components.pages/page.start'))
const AboutPageContent = lazy(() => import('./components.pages/page.about'))
const WelcomePageContent = lazy(() => import('./components.pages/page.welcome'))
const FeaturesPageContent = lazy(() => import('./components.pages/page.features'))
const ConnectionPageContent = lazy(() => import('./components.pages/page.connection'))

const router = createBrowserRouter([{
    path: '/:section?',
    element: (
        <Suspense fallback={null}>
            <div className="fluid-bg">
                <FluidBackground />
            </div>
            <ul className="main-section">
                <li className="main-section--item"><WelcomePageContent /></li>
                <li className="main-section--item"><AboutPageContent /></li>
                <li className="main-section--item"><FeaturesPageContent /></li>
                <li className="main-section--item"><ConnectionPageContent /></li>
                <li className="main-section--item"><StartPageContent /></li>
            </ul>
            <SectionIndicator />
            <Header />
        </Suspense>
    ),
}])

const RouterRendering = () => {
    return <RouterProvider router={router} />
}

export default RouterRendering