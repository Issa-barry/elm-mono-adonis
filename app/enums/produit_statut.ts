export enum ProduitStatut {
  BROUILLON = 'brouillon',
  ACTIF = 'actif',
  INACTIF = 'inactif',
  ARCHIVE = 'archive',
}

export const produitStatutLabels: Record<ProduitStatut, string> = {
  [ProduitStatut.BROUILLON]: 'Brouillon',
  [ProduitStatut.ACTIF]: 'Actif',
  [ProduitStatut.INACTIF]: 'Inactif',
  [ProduitStatut.ARCHIVE]: 'Archivé',
}

const allowedTransitions: Record<ProduitStatut, ProduitStatut[]> = {
  [ProduitStatut.BROUILLON]: [ProduitStatut.ACTIF, ProduitStatut.INACTIF, ProduitStatut.ARCHIVE],
  [ProduitStatut.ACTIF]: [ProduitStatut.INACTIF, ProduitStatut.ARCHIVE],
  [ProduitStatut.INACTIF]: [ProduitStatut.ACTIF, ProduitStatut.ARCHIVE],
  [ProduitStatut.ARCHIVE]: [ProduitStatut.ACTIF, ProduitStatut.INACTIF],
}

export function canTransitionTo(from: ProduitStatut, to: ProduitStatut): boolean {
  return allowedTransitions[from].includes(to)
}
