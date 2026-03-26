import { BaseModel, column, belongsTo } from '@adonisjs/lucid/orm'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'
import { DateTime } from 'luxon'
import User from '#models/user'
import { ProduitType } from '#enums/produit_type'
import { ProduitStatut } from '#enums/produit_statut'

export default class Produit extends BaseModel {
  static table = 'produits'

  @column({ isPrimary: true })
  declare id: number

  @column()
  declare nom: string

  @column()
  declare code: string | null

  @column()
  declare codeInterne: string | null

  @column()
  declare codeFournisseur: string | null

  @column()
  declare prixUsine: number | null

  @column()
  declare prixVente: number | null

  @column()
  declare prixAchat: number | null

  @column()
  declare cout: number | null

  @column()
  declare type: ProduitType

  @column()
  declare statut: ProduitStatut

  @column()
  declare description: string | null

  @column()
  declare imageUrl: string | null

  @column()
  declare isCritique: boolean

  @column()
  declare isGlobal: boolean

  @column()
  declare qteStock: number

  @column.dateTime()
  declare archivedAt: DateTime | null

  @column()
  declare createdBy: number | null

  @column()
  declare updatedBy: number | null

  @column()
  declare deletedBy: number | null

  @column()
  declare archivedBy: number | null

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime | null

  @column.dateTime()
  declare deletedAt: DateTime | null

  // Relations
  @belongsTo(() => User, { foreignKey: 'createdBy' })
  declare creator: BelongsTo<typeof User>

  // Computed helpers
  get inStock(): boolean {
    return this.type === ProduitType.SERVICE || this.qteStock > 0
  }

  get isArchived(): boolean {
    return this.statut === ProduitStatut.ARCHIVE
  }

  get isOutOfStock(): boolean {
    return this.type !== ProduitType.SERVICE && this.qteStock <= 0
  }

  // Serialization for Inertia
  serialize() {
    return {
      id: this.id,
      nom: this.nom,
      code: this.code,
      codeInterne: this.codeInterne,
      codeFournisseur: this.codeFournisseur,
      prixUsine: this.prixUsine,
      prixVente: this.prixVente,
      prixAchat: this.prixAchat,
      cout: this.cout,
      type: this.type,
      statut: this.statut,
      description: this.description,
      imageUrl: this.imageUrl,
      isCritique: this.isCritique,
      isGlobal: this.isGlobal,
      qteStock: this.qteStock,
      inStock: this.inStock,
      isArchived: this.isArchived,
      isOutOfStock: this.isOutOfStock,
      archivedAt: this.archivedAt?.toISO() ?? null,
      createdAt: this.createdAt?.toISO() ?? null,
    }
  }
}
