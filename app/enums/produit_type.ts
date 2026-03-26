export enum ProduitType {
  MATERIEL = 'materiel',
  SERVICE = 'service',
  FABRICABLE = 'fabricable',
  ACHAT_VENTE = 'achat_vente',
}

export const produitTypeLabels: Record<ProduitType, string> = {
  [ProduitType.MATERIEL]: 'Matériel',
  [ProduitType.SERVICE]: 'Service',
  [ProduitType.FABRICABLE]: 'Fabricable',
  [ProduitType.ACHAT_VENTE]: 'Achat/Vente',
}

export function produitTypeLabel(type: ProduitType): string {
  return produitTypeLabels[type]
}

export function produitTypeHasStock(type: ProduitType): boolean {
  return type !== ProduitType.SERVICE
}

export function produitTypeRequiredPrices(type: ProduitType): string[] {
  switch (type) {
    case ProduitType.MATERIEL:
      return ['prix_achat']
    case ProduitType.SERVICE:
      return [] // prix_achat OR prix_vente
    case ProduitType.FABRICABLE:
      return ['prix_usine', 'prix_vente']
    case ProduitType.ACHAT_VENTE:
      return ['prix_achat', 'prix_vente']
  }
}
