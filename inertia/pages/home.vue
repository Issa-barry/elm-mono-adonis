<script setup lang="ts">
import { computed } from 'vue'
import { Head } from '@inertiajs/vue3'

interface PersistedUser {
  id: number
  fullName: string | null
  email: string
  createdAt: string | null
}

const props = defineProps<{
  users: PersistedUser[]
}>()

const users = computed(() => props.users ?? [])

const getDisplayName = (user: PersistedUser) => {
  if (user.fullName && user.fullName.trim().length > 0) return user.fullName
  return user.email.split('@')[0]
}

const formatDate = (value: string | null) => {
  if (!value) return '-'
  return new Intl.DateTimeFormat('fr-FR', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(value))
}
</script>

<template>
  <Head title="Dashboard" />

  <div class="section-stack">
    <section class="surface hero-card">
      <p class="eyebrow">Donnees persistees</p>
      <h2>Utilisateurs enregistres en base de donnees</h2>
      <p>
        Cette section affiche uniquement les donnees venant de la table <strong>users</strong>.
      </p>
    </section>

    <section class="surface data-card">
      <div class="data-header">
        <h3>Table users</h3>
        <span class="data-count">{{ users.length }} enregistrements</span>
      </div>

      <div v-if="users.length === 0" class="data-empty">
        Aucune donnee persistante trouvee pour le moment.
      </div>

      <div v-else class="data-table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Nom</th>
              <th>Email</th>
              <th>Cree le</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="user in users" :key="user.id">
              <td>#{{ user.id }}</td>
              <td>{{ getDisplayName(user) }}</td>
              <td>{{ user.email }}</td>
              <td>{{ formatDate(user.createdAt) }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  </div>
</template>
