/* eslint-disable prettier/prettier */
import type { routes } from './index.ts'

export interface ApiDefinition {
  home: typeof routes['home']
  produits: {
    index: typeof routes['produits.index']
    store: typeof routes['produits.store']
    show: typeof routes['produits.show']
    update: typeof routes['produits.update']
    destroy: typeof routes['produits.destroy']
    changeStatut: typeof routes['produits.changeStatut']
    updateStock: typeof routes['produits.updateStock']
  }
  newAccount: {
    create: typeof routes['new_account.create']
    store: typeof routes['new_account.store']
  }
  session: {
    create: typeof routes['session.create']
    store: typeof routes['session.store']
    destroy: typeof routes['session.destroy']
  }
}
