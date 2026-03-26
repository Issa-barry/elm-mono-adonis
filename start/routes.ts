/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

import { middleware } from '#start/kernel'
import { controllers } from '#generated/controllers'
import ProduitsController from '#controllers/produits_controller'
import router from '@adonisjs/core/services/router'

router
  .get('/', async ({ inertia }) => {
    return inertia.render('home', {})
  })
  .as('home')

// Produits
router
  .group(() => {
    router.get('/produits', [ProduitsController, 'index']).as('produits.index')
    router.post('/produits', [ProduitsController, 'store']).as('produits.store')
    router.get('/produits/:id', [ProduitsController, 'show']).as('produits.show')
    router.put('/produits/:id', [ProduitsController, 'update']).as('produits.update')
    router.delete('/produits/:id', [ProduitsController, 'destroy']).as('produits.destroy')
    router
      .patch('/produits/:id/statut', [ProduitsController, 'changeStatut'])
      .as('produits.changeStatut')
    router
      .patch('/produits/:id/stock', [ProduitsController, 'updateStock'])
      .as('produits.updateStock')
  })
  .use(middleware.auth())

router
  .group(() => {
    router.get('signup', [controllers.NewAccount, 'create'])
    router.post('signup', [controllers.NewAccount, 'store'])

    router.get('login', [controllers.Session, 'create'])
    router.post('login', [controllers.Session, 'store'])
  })
  .use(middleware.guest())

router
  .group(() => {
    router.post('logout', [controllers.Session, 'destroy'])
  })
  .use(middleware.auth())
