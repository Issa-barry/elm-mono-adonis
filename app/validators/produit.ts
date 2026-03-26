import vine from '@vinejs/vine'
import { ProduitType } from '#enums/produit_type'
import { ProduitStatut } from '#enums/produit_statut'

export const createProduitValidator = vine.create({
  nom: vine.string().trim().minLength(1).maxLength(255),
  code: vine
    .string()
    .trim()
    .fixedLength(12)
    .regex(/^\d+$/)
    .unique({ table: 'produits', column: 'code' })
    .optional(),
  codeInterne: vine
    .string()
    .trim()
    .toUpperCase()
    .maxLength(50)
    .regex(/^[\x21-\x7E]+$/)
    .unique({ table: 'produits', column: 'code_interne' })
    .optional(),
  codeFournisseur: vine
    .string()
    .trim()
    .toUpperCase()
    .maxLength(100)
    .regex(/^[\x21-\x7E]+$/)
    .optional(),
  type: vine.enum(Object.values(ProduitType)),
  statut: vine.enum(Object.values(ProduitStatut)).optional(),
  prixUsine: vine.number().min(0).optional(),
  prixVente: vine.number().min(0).optional(),
  prixAchat: vine.number().min(0).optional(),
  cout: vine.number().min(0).optional(),
  description: vine.string().trim().maxLength(5000).optional(),
  isCritique: vine.boolean().optional(),
  isGlobal: vine.boolean().optional(),
})

export const updateProduitValidator = vine.create({
  nom: vine.string().trim().minLength(1).maxLength(255).optional(),
  type: vine.enum(Object.values(ProduitType)).optional(),
  statut: vine.enum(Object.values(ProduitStatut)).optional(),
  prixUsine: vine.number().min(0).optional(),
  prixVente: vine.number().min(0).optional(),
  prixAchat: vine.number().min(0).optional(),
  cout: vine.number().min(0).optional(),
  description: vine.string().trim().maxLength(5000).optional(),
  isCritique: vine.boolean().optional(),
})

export const updateStockValidator = vine.create({
  qteStock: vine.number().min(0),
})

export const changeStatutValidator = vine.create({
  statut: vine.enum(Object.values(ProduitStatut)),
})
