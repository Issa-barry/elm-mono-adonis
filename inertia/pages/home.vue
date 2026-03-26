<script setup lang="ts">
import { ref, computed } from 'vue'
import { Head } from '@inertiajs/vue3'

type ProductType = 'Fabricable' | 'Matériel' | 'Service'
type ProductStatus = 'Actif' | 'Inactif' | 'Archivé'

interface Product {
  id: number
  image: string | null
  barcode: string
  name: string
  type: ProductType
  status: ProductStatus
  sellPrice: number | null
  buyPrice: number | null
  factoryPrice: number | null
  stock: number
}

const products = ref<Product[]>([
  {
    id: 1,
    image: null,
    barcode: '2026032298194',
    name: 'Pack de 30',
    type: 'Fabricable',
    status: 'Actif',
    sellPrice: 5000,
    buyPrice: null,
    factoryPrice: 4500,
    stock: 200,
  },
  {
    id: 2,
    image: null,
    barcode: '2026032211809',
    name: 'Pack de 6 bouteilles',
    type: 'Fabricable',
    status: 'Actif',
    sellPrice: 5000,
    buyPrice: null,
    factoryPrice: 4500,
    stock: 150,
  },
  {
    id: 3,
    image: null,
    barcode: '2026032228968',
    name: 'Rouleau',
    type: 'Matériel',
    status: 'Actif',
    sellPrice: 500,
    buyPrice: 300,
    factoryPrice: null,
    stock: 500,
  },
  {
    id: 4,
    image: null,
    barcode: '2026032245123',
    name: 'Bouteille 1.5L',
    type: 'Fabricable',
    status: 'Actif',
    sellPrice: 1500,
    buyPrice: null,
    factoryPrice: 1200,
    stock: 320,
  },
  {
    id: 5,
    image: null,
    barcode: '2026032267890',
    name: 'Capsule standard',
    type: 'Matériel',
    status: 'Actif',
    sellPrice: 50,
    buyPrice: 30,
    factoryPrice: null,
    stock: 10000,
  },
  {
    id: 6,
    image: null,
    barcode: '2026032281234',
    name: 'Étiquette 1.5L',
    type: 'Matériel',
    status: 'Inactif',
    sellPrice: 25,
    buyPrice: 15,
    factoryPrice: null,
    stock: 5000,
  },
  {
    id: 7,
    image: null,
    barcode: '2026032292345',
    name: 'Pack de 12',
    type: 'Fabricable',
    status: 'Actif',
    sellPrice: 3000,
    buyPrice: null,
    factoryPrice: 2500,
    stock: 80,
  },
])

const search = ref('')
const sortKey = ref<keyof Product | null>(null)
const sortOrder = ref<1 | -1>(1)

const filtered = computed(() => {
  let list = products.value
  if (search.value.trim()) {
    const q = search.value.toLowerCase()
    list = list.filter(
      (p) => p.name.toLowerCase().includes(q) || p.barcode.includes(q)
    )
  }
  if (sortKey.value) {
    const key = sortKey.value
    list = [...list].sort((a, b) => {
      const va = a[key] ?? ''
      const vb = b[key] ?? ''
      return va < vb ? -sortOrder.value : va > vb ? sortOrder.value : 0
    })
  }
  return list
})

function toggleSort(key: keyof Product) {
  if (sortKey.value === key) {
    sortOrder.value = sortOrder.value === 1 ? -1 : 1
  } else {
    sortKey.value = key
    sortOrder.value = 1
  }
}

function sortIcon(key: keyof Product) {
  if (sortKey.value !== key) return 'pi pi-sort-alt'
  return sortOrder.value === 1 ? 'pi pi-sort-amount-up-alt' : 'pi pi-sort-amount-down-alt'
}

function formatPrice(v: number | null) {
  if (v === null) return '—'
  return v.toLocaleString('fr-FR') + ' GNF'
}

const typeClass: Record<ProductType, string> = {
  Fabricable: 'badge badge--orange',
  Matériel: 'badge badge--blue',
  Service: 'badge badge--purple',
}

const statusClass: Record<ProductStatus, string> = {
  Actif: 'badge badge--green',
  Inactif: 'badge badge--gray',
  Archivé: 'badge badge--red',
}

const openMenu = ref<number | null>(null)

function toggleMenu(id: number) {
  openMenu.value = openMenu.value === id ? null : id
}

function closeMenus() {
  openMenu.value = null
}
</script>

<template>
  <Head title="Produits" />

  <div class="page" @click="closeMenus">
    <header class="page-topbar">
      <nav class="breadcrumb">
        <i class="pi pi-book breadcrumb-icon" />
        <span class="breadcrumb-item">Tableau de bord</span>
        <i class="pi pi-angle-right breadcrumb-sep" />
        <span class="breadcrumb-item breadcrumb-item--current">Produits</span>
      </nav>
    </header>

    <div class="page-content">
      <!-- Header -->
      <div class="page-header">
      <div>
        <h1 class="page-title">Produits</h1>
        <p class="page-subtitle">{{ filtered.length }} produit{{ filtered.length > 1 ? 's' : '' }} dans le catalogue</p>
      </div>
      <button class="btn-primary">
        <i class="pi pi-plus" />
        Nouveau produit
      </button>
      </div>

    <!-- Table card -->
    <div class="table-card">
      <!-- Toolbar -->
      <div class="table-toolbar">
        <div class="search-wrap">
          <i class="pi pi-search search-icon" />
          <input
            v-model="search"
            type="text"
            class="search-input"
            placeholder="Rechercher un produit..."
          />
        </div>
        <span v-if="search" class="result-count">{{ filtered.length }} résultat{{ filtered.length > 1 ? 's' : '' }}</span>
      </div>

      <!-- Table -->
      <div class="table-wrap">
        <table class="table">
          <thead>
            <tr>
              <th class="th-img">Image</th>
              <th @click="toggleSort('barcode')" class="th-sort">
                Code-barres <i :class="sortIcon('barcode')" />
              </th>
              <th @click="toggleSort('name')" class="th-sort">
                Produit <i :class="sortIcon('name')" />
              </th>
              <th @click="toggleSort('type')" class="th-sort">
                Type <i :class="sortIcon('type')" />
              </th>
              <th @click="toggleSort('status')" class="th-sort">
                Statut <i :class="sortIcon('status')" />
              </th>
              <th @click="toggleSort('sellPrice')" class="th-sort">
                Prix vente <i :class="sortIcon('sellPrice')" />
              </th>
              <th @click="toggleSort('buyPrice')" class="th-sort">
                Prix achat <i :class="sortIcon('buyPrice')" />
              </th>
              <th @click="toggleSort('factoryPrice')" class="th-sort">
                Prix usine <i :class="sortIcon('factoryPrice')" />
              </th>
              <th @click="toggleSort('stock')" class="th-sort">
                Stock <i :class="sortIcon('stock')" />
              </th>
              <th class="th-action"></th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="product in filtered" :key="product.id" class="table-row">
              <!-- Image -->
              <td>
                <div class="product-img">
                  <img v-if="product.image" :src="product.image" :alt="product.name" />
                  <i v-else class="pi pi-box img-placeholder" />
                </div>
              </td>

              <!-- Barcode -->
              <td class="td-barcode">{{ product.barcode }}</td>

              <!-- Name -->
              <td class="td-name">{{ product.name }}</td>

              <!-- Type -->
              <td><span :class="typeClass[product.type]">{{ product.type }}</span></td>

              <!-- Status -->
              <td><span :class="statusClass[product.status]">{{ product.status }}</span></td>

              <!-- Prices -->
              <td class="td-price">{{ formatPrice(product.sellPrice) }}</td>
              <td class="td-price">{{ formatPrice(product.buyPrice) }}</td>
              <td class="td-price">{{ formatPrice(product.factoryPrice) }}</td>

              <!-- Stock -->
              <td class="td-stock">{{ product.stock.toLocaleString('fr-FR') }}</td>

              <!-- Actions -->
              <td class="td-action">
                <div class="action-wrap">
                  <button class="action-btn" @click.stop="toggleMenu(product.id)">
                    <i class="pi pi-ellipsis-v" />
                  </button>
                  <div v-if="openMenu === product.id" class="action-menu">
                    <button class="action-menu-item">
                      <i class="pi pi-pencil" /> Modifier
                    </button>
                    <button class="action-menu-item">
                      <i class="pi pi-eye" /> Voir
                    </button>
                    <hr class="action-menu-sep" />
                    <button class="action-menu-item action-menu-item--danger">
                      <i class="pi pi-trash" /> Supprimer
                    </button>
                  </div>
                </div>
              </td>
            </tr>

            <tr v-if="filtered.length === 0">
              <td colspan="10" class="td-empty">Aucun produit trouvé.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
    </div>
  </div>
</template>

<style scoped>
.page {
  width: 100%;
}

.page-topbar {
  height: 70px;
  display: flex;
  align-items: center;
  padding: 0 32px;
  border-bottom: 1px solid #e4e4e7;
  background: #fff;
}

.page-content {
  padding: 28px 32px;
  max-width: 1400px;
}

/* Breadcrumb */
.breadcrumb {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 0;
}

.breadcrumb-icon {
  font-size: 0.9rem;
  color: #18181b;
}

.breadcrumb-item {
  font-size: 0.82rem;
  color: #71717a;
}

.breadcrumb-item--current {
  color: #18181b;
  font-weight: 500;
}

.breadcrumb-sep {
  font-size: 0.7rem;
  color: #a1a1aa;
}

/* Header */
.page-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 24px;
}

.page-title {
  font-size: 1.6rem;
  font-weight: 700;
  color: #18181b;
  letter-spacing: -0.02em;
  margin: 0;
}

.page-subtitle {
  margin-top: 4px;
  font-size: 0.85rem;
  color: #71717a;
}

.btn-primary {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  background: #18181b;
  color: #fff;
  border: none;
  border-radius: 8px;
  padding: 9px 16px;
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
  font-family: inherit;
  transition: background 0.15s;
  white-space: nowrap;
}

.btn-primary:hover {
  background: #27272a;
}

.btn-primary i {
  font-size: 0.8rem;
}

/* Table card */
.table-card {
  background: #fff;
  border: 1px solid #e4e4e7;
  border-radius: 12px;
  overflow: hidden;
}

/* Toolbar */
.table-toolbar {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 16px;
  border-bottom: 1px solid #f4f4f5;
}

.search-wrap {
  position: relative;
  width: 280px;
}

.search-icon {
  position: absolute;
  left: 11px;
  top: 50%;
  transform: translateY(-50%);
  font-size: 0.8rem;
  color: #a1a1aa;
  pointer-events: none;
}

.search-input {
  width: 100%;
  height: 36px;
  border: 1px solid #e4e4e7;
  border-radius: 8px;
  padding: 0 12px 0 32px;
  font-size: 0.85rem;
  font-family: inherit;
  color: #18181b;
  background: #fafafa;
  transition: border-color 0.15s, box-shadow 0.15s;
}

.search-input:focus {
  outline: none;
  border-color: #a1a1aa;
  box-shadow: 0 0 0 3px rgba(0, 0, 0, 0.04);
  background: #fff;
}

.result-count {
  font-size: 0.8rem;
  color: #71717a;
}

/* Table */
.table-wrap {
  overflow-x: auto;
}

.table {
  width: 100%;
  border-collapse: collapse;
}

.table thead tr {
  border-bottom: 1px solid #f4f4f5;
}

.table th {
  padding: 10px 14px;
  text-align: left;
  font-size: 0.78rem;
  font-weight: 600;
  color: #71717a;
  white-space: nowrap;
  background: #fff;
}

.th-sort {
  cursor: pointer;
  user-select: none;
}

.th-sort:hover {
  color: #18181b;
}

.th-sort i {
  font-size: 0.7rem;
  margin-left: 4px;
}

.th-img {
  width: 64px;
}

.th-action {
  width: 48px;
}

.table-row {
  border-bottom: 1px solid #f4f4f5;
  transition: background 0.1s;
}

.table-row:last-child {
  border-bottom: none;
}

.table-row:hover {
  background: #fafafa;
}

.table td {
  padding: 10px 14px;
  font-size: 0.85rem;
  color: #3f3f46;
  vertical-align: middle;
}

/* Product image */
.product-img {
  width: 36px;
  height: 36px;
  border-radius: 6px;
  border: 1px solid #e4e4e7;
  background: #f4f4f5;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.product-img img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.img-placeholder {
  font-size: 1rem;
  color: #a1a1aa;
}

/* Cells */
.td-barcode {
  font-size: 0.78rem;
  color: #71717a;
  font-variant-numeric: tabular-nums;
}

.td-name {
  font-weight: 500;
  color: #2563eb;
}

.td-price {
  font-variant-numeric: tabular-nums;
  color: #3f3f46;
}

.td-stock {
  font-weight: 600;
  color: #18181b;
  font-variant-numeric: tabular-nums;
}

.td-empty {
  text-align: center;
  padding: 40px !important;
  color: #a1a1aa;
}

/* Badges */
.badge {
  display: inline-flex;
  align-items: center;
  padding: 3px 9px;
  border-radius: 999px;
  font-size: 0.75rem;
  font-weight: 600;
  white-space: nowrap;
}

.badge--orange {
  background: #fff7ed;
  color: #c2410c;
  border: 1px solid #fed7aa;
}

.badge--blue {
  background: #eff6ff;
  color: #1d4ed8;
  border: 1px solid #bfdbfe;
}

.badge--purple {
  background: #faf5ff;
  color: #7e22ce;
  border: 1px solid #e9d5ff;
}

.badge--green {
  background: #f0fdf4;
  color: #15803d;
  border: 1px solid #bbf7d0;
}

.badge--gray {
  background: #f4f4f5;
  color: #52525b;
  border: 1px solid #e4e4e7;
}

.badge--red {
  background: #fef2f2;
  color: #b91c1c;
  border: 1px solid #fecaca;
}

/* Action menu */
.td-action {
  text-align: right;
}

.action-wrap {
  position: relative;
  display: inline-block;
}

.action-btn {
  width: 30px;
  height: 30px;
  border: none;
  background: transparent;
  border-radius: 6px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #71717a;
  font-size: 0.85rem;
  transition: background 0.12s;
}

.action-btn:hover {
  background: #f4f4f5;
  color: #18181b;
}

.action-menu {
  position: absolute;
  right: 0;
  top: calc(100% + 4px);
  background: #fff;
  border: 1px solid #e4e4e7;
  border-radius: 8px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
  min-width: 150px;
  z-index: 100;
  padding: 4px;
}

.action-menu-item {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  padding: 7px 10px;
  border: none;
  background: transparent;
  font-size: 0.83rem;
  font-family: inherit;
  color: #3f3f46;
  cursor: pointer;
  border-radius: 6px;
  text-align: left;
  transition: background 0.1s;
}

.action-menu-item i {
  font-size: 0.78rem;
  color: #a1a1aa;
}

.action-menu-item:hover {
  background: #f4f4f5;
}

.action-menu-item--danger {
  color: #b91c1c;
}

.action-menu-item--danger i {
  color: #f87171;
}

.action-menu-item--danger:hover {
  background: #fef2f2;
}

.action-menu-sep {
  border: none;
  border-top: 1px solid #f4f4f5;
  margin: 3px 0;
}
</style>
