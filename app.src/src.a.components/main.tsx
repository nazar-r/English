import { lazy, Suspense } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import '../src.b.styles/global.css'

const Header = lazy(() => import('./components.items/items.header'))
const SectionIndicator = lazy(() => import('./components.items/items.section.indicator'))
const InitialPageContent = lazy(() => import('./components.pages/page.initial'))
const AboutPageContent = lazy(() => import('./components.pages/page.about'))
const FeaturesPageContent = lazy(() => import('./components.pages/page.features'))
const ConnectionPageContent = lazy(() => import('./components.pages/page.connection'))
const StartPageContent = lazy(() => import('./components.pages/page.start'))

const router = createBrowserRouter([
    {
        path: '/:section?',
        element: (
            <Suspense fallback={null}>
                <Header />
                <div role="main">
                    <InitialPageContent />
                    <AboutPageContent />
                    <FeaturesPageContent />
                    <ConnectionPageContent />
                    <StartPageContent />
                </div>
                <SectionIndicator />
            </Suspense>
        ),
    },
])

const RouterRendering = () => {
    return <RouterProvider router={router} />
}

export default RouterRendering