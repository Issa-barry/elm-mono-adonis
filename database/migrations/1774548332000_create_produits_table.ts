import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'produits'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id').notNullable()

      table.string('nom').notNullable()
      table.string('code', 12).nullable().unique()
      table.string('code_interne', 50).nullable().unique()
      table.string('code_fournisseur', 100).nullable()

      table.bigInteger('prix_usine').unsigned().nullable()
      table.bigInteger('prix_vente').unsigned().nullable()
      table.bigInteger('prix_achat').unsigned().nullable()
      table.bigInteger('cout').unsigned().nullable()

      table
        .enum('type', ['materiel', 'service', 'fabricable', 'achat_vente'])
        .notNullable()
        .defaultTo('materiel')
      table
        .enum('statut', ['brouillon', 'actif', 'inactif', 'archive'])
        .notNullable()
        .defaultTo('brouillon')

      table.text('description').nullable()
      table.text('image_url').nullable()
      table.boolean('is_critique').notNullable().defaultTo(false)
      table.boolean('is_global').notNullable().defaultTo(true)
      table.integer('qte_stock').unsigned().notNullable().defaultTo(0)

      table.timestamp('archived_at').nullable()
      table.integer('created_by').unsigned().nullable().references('id').inTable('users')
      table.integer('updated_by').unsigned().nullable().references('id').inTable('users')
      table.integer('deleted_by').unsigned().nullable().references('id').inTable('users')
      table.integer('archived_by').unsigned().nullable().references('id').inTable('users')

      table.timestamp('created_at').notNullable()
      table.timestamp('updated_at').nullable()
      table.timestamp('deleted_at').nullable()
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
