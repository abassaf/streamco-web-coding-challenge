import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from '@tanstack/react-router'
import { router } from './router'
import { FavouritesProvider } from './utils/FavouritesContext'
import './index.css'

const rootEl = document.getElementById('root')!
createRoot(rootEl).render(
  <StrictMode>
    <FavouritesProvider>
      <RouterProvider router={router} />
    </FavouritesProvider>
  </StrictMode>,
)
