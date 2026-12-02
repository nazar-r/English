import { createRoot } from 'react-dom/client'
import React from 'react'
import Main from './main'

createRoot(document.querySelector('.main')!).render(
  <React.StrictMode>
    <Main />
  </React.StrictMode>,
)