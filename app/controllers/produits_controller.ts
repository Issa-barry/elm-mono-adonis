import type { HttpContext } from '@adonisjs/core/http'
import Produit from '#models/produit'
import { ProduitStatut, canTransitionTo } from '#enums/produit_statut'
import {
  createProduitValidator,
  updateProduitValidator,
  updateStockValidator,
  changeStatutValidator,
} from '#validators/produit'
import { DateTime } from 'luxon'

export default class ProduitsController {
  async index({ inertia, request }: HttpContext) {
    const page = request.input('page', 1)
    const search = request.input('search', '')
    const type = request.input('type', '')
    const statut = request.input('statut', '')

    const query = Produit.query().whereNull('deleted_at')

    if (search) {
      query.where((q) => {
        q.whereILike('nom', `%${search}%`)
          .orWhereILike('code_interne', `%${search}%`)
          .orWhereILike('code', `%${search}%`)
      })
    }

    if (type) query.where('type', type)
    if (statut) query.where('statut', statut)

    const produits = await query.orderBy('created_at', 'desc').paginate(page, 20)

    return inertia.render('produits/index', {
      produits: produits.serialize().data.map((p: any) => new Produit().fill(p).serialize()),
      meta: produits.getMeta(),
      filters: { search, type, statut },
    })
  }

  async store({ request, auth, response }: HttpContext) {
    const data = await request.validateUsing(createProduitValidator)

    // Auto-generate code if missing
    if (!data.code) {
      const today = DateTime.now().toFormat('yyyyMMdd')
      const count = await Produit.query().whereILike('code', `${today}%`).count('* as total')
      const seq = String((Number((count[0] as any).$extras.total) + 1)).padStart(4, '0')
      ;(data as any).code = `${today}${seq}`
    }

    if (!data.codeInterne) {
      ;(data as any).codeInterne = (data as any).code
    }

    const produit = await Produit.create({
      ...data,
      statut: data.statut ?? ProduitStatut.BROUILLON,
      createdBy: auth.user?.id,
      updatedBy: auth.user?.id,
    })

    return response.redirect().toRoute('produits.index')
  }

  async show({ params, inertia }: HttpContext) {
    const produit = await Produit.findOrFail(params.id)
    return inertia.render('produits/show', { produit: produit.serialize() })
  }

  async update({ params, request, auth, response }: HttpContext) {
    const produit = await Produit.findOrFail(params.id)
    const data = await request.validateUsing(updateProduitValidator)

    produit.merge({ ...data, updatedBy: auth.user?.id })
    await produit.save()

    return response.redirect().back()
  }

  async destroy({ params, auth, response }: HttpContext) {
    const produit = await Produit.findOrFail(params.id)
    produit.deletedAt = DateTime.now()
    produit.deletedBy = auth.user?.id ?? null
    await produit.save()

    return response.redirect().back()
  }

  async changeStatut({ params, request, auth, response }: HttpContext) {
    const produit = await Produit.findOrFail(params.id)
    const { statut } = await request.validateUsing(changeStatutValidator)

    if (!canTransitionTo(produit.statut, statut as ProduitStatut)) {
      return response.badRequest({
        message: `Transition ${produit.statut} → ${statut} non autorisée`,
      })
    }

    if (statut === ProduitStatut.ARCHIVE) {
      produit.archivedAt = DateTime.now()
      produit.archivedBy = auth.user?.id ?? null
    } else if (produit.statut === ProduitStatut.ARCHIVE) {
      produit.archivedAt = null
      produit.archivedBy = null
    }

    produit.statut = statut as ProduitStatut
    produit.updatedBy = auth.user?.id ?? null
    await produit.save()

    return response.redirect().back()
  }

  async updateStock({ params, request, response }: HttpContext) {
    const produit = await Produit.findOrFail(params.id)
    const { qteStock } = await request.validateUsing(updateStockValidator)

    produit.qteStock = qteStock
    await produit.save()

    return response.redirect().back()
  }
}
