import { useEffect } from 'react'
import { useLocation, useNavigate, useNavigationType } from 'react-router-dom'

const useNavigation = (observe = false) => {
    const location = useLocation()
    const navigateTo = useNavigate()
    const navigationType = useNavigationType()
    const active = location.pathname.slice(1) || 'home'

    const navigate = (id: string) => {
        const section = document.getElementById(id)
        if (!section) return
        if (window.location.pathname !== `/${id}`) navigateTo(`/${id}`)
        section.scrollIntoView({ behavior: 'smooth' })
    }

    useEffect(() => {
        if (!observe || navigationType !== 'POP') return
        const section = document.getElementById(active)
        if (section) section.scrollIntoView({ behavior: 'instant' })
    }, [active, navigationType, observe])

    useEffect(() => {
        if (!observe) return
        const observer = new IntersectionObserver(entries => {
            for (const entry of entries) {
                if (entry.isIntersecting) {
                    const id = entry.target.id
                    if (window.location.pathname !== `/${id}`) navigateTo(`/${id}`, { replace: true })
                }
            }
        }, { rootMargin: '-40% 0px -45% 0px' })

        document.querySelectorAll('.main-section [id]').forEach(section => observer.observe(section))

        return () => observer.disconnect()
    }, [navigateTo, observe])

    return { active, navigate }
}

export default useNavigation