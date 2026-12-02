import { createBrowserRouter, type RouteObject } from 'react-router'
import { HomePage } from '../pages/HomePage'
import { AppShell } from './AppShell'
import { NotFoundPage } from './NotFoundPage'
import { filteredPanelIds, panelIds } from './routes'

/**
 * A página inicial fica montada por baixo das gavetas: as rotas filhas só existem
 * para casar o caminho (/cinema, /leitura/lidos); a HomePage lê o caminho e abre a gaveta.
 */
export const appRoutes: RouteObject[] = [
  {
    element: <AppShell />,
    children: [
      {
        path: '/',
        element: <HomePage />,
        children: [
          { index: true },
          ...panelIds.map((id) => ({ path: id })),
          ...filteredPanelIds.map((id) => ({ path: `${id}/:filtro` })),
        ],
      },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]

/** Criado só depois de converter os links antigos (ver main.tsx). */
export const createAppRouter = () => createBrowserRouter(appRoutes)
