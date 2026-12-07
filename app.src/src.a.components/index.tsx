import { createRoot } from 'react-dom/client'
import React, { useEffect } from 'react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import Main from './main'

const App = () => {
    useEffect(() => {
        const lenis = new Lenis({
            autoRaf: true,
            lerp: 0.07,
            wheelMultiplier: 0.8,
            smoothWheel: true,
            anchors: true
        })

        return () => lenis.destroy()
    }, [])

    return <Main />
}

createRoot(document.querySelector('.main')!).render(
    <React.StrictMode>
        <App />
    </React.StrictMode>,
)