import { createBrowserRouter, type RouteObject } from 'react-router'
import { categories } from '../data/categories'
import { RecipesPage } from '../pages/RecipesPage'
import { AppShell } from './AppShell'
import { NotFoundPage } from './NotFoundPage'

/**
 * A lista fica montada por baixo da receita aberta: as rotas filhas só existem
 * para casar o caminho; a RecipesPage lê o caminho e abre o painel.
 */
export const appRoutes: RouteObject[] = [
  {
    element: <AppShell />,
    children: [
      {
        path: '/',
        element: <RecipesPage />,
        children: [
          { index: true },
          { path: 'receitas/:slug' },
          ...categories.flatMap((c) => [{ path: c.id }, { path: `${c.id}/receitas/:slug` }]),
        ],
      },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]

/** Criado só depois de converter os links antigos (ver main.tsx). */
export const createAppRouter = () => createBrowserRouter(appRoutes)
