<script setup lang="ts">
import { computed, ref } from 'vue'
import { usePage } from '@inertiajs/vue3'
import { Link, Form } from '@adonisjs/inertia/vue'
import type { Data } from '@generated/data'

const page = usePage<Data.SharedProps>()
const currentPath = computed(() => page.url.split('?')[0])
const isCurrent = (path: string) => currentPath.value === path

const userName = computed(() => page.props.user?.fullName ?? 'Guest user')
const userInitials = computed(() => page.props.user?.initials ?? 'GU')
const userEmail = computed(() => page.props.user?.email ?? '')

const userMenuOpen = ref(false)

const nav = [
  { label: 'Tableau de bord', icon: 'pi pi-objects-column', href: '/', active: true },
  { label: 'Produits', icon: 'pi pi-box', href: null },
  { label: 'Prestataires', icon: 'pi pi-briefcase', href: null },
  { label: 'Packings', icon: 'pi pi-inbox', href: null },
  { label: 'Propriétaires', icon: 'pi pi-user', href: null },
  { label: 'Livreurs', icon: 'pi pi-truck', href: null },
  { label: 'Véhicules', icon: 'pi pi-car', href: null },
]
</script>

<template>
  <aside class="sidebar">
    <!-- Logo -->
    <div class="sidebar-logo">
      <div class="sidebar-logo-icon">
        <i class="pi pi-globe" />
      </div>
      <span class="sidebar-logo-name">Eau la maman</span>
    </div>

    <!-- Nav -->
    <nav class="sidebar-nav">
      <p class="sidebar-section-label">Platform</p>
      <template v-for="item in nav" :key="item.label">
        <Link
          v-if="item.href"
          :href="item.href"
          class="sidebar-link"
          :class="{ 'sidebar-link--active': isCurrent(item.href) }"
        >
          <i :class="item.icon" />
          <span>{{ item.label }}</span>
        </Link>
        <span
          v-else
          class="sidebar-link sidebar-link--disabled"
        >
          <i :class="item.icon" />
          <span>{{ item.label }}</span>
        </span>
      </template>
    </nav>

    <!-- Footer -->
    <div class="sidebar-footer">
      <!-- Popup avec bordure (visible seulement si ouvert) -->
      <Transition name="slide-up">
        <div v-if="userMenuOpen" class="user-popup">
          <!-- Info utilisateur -->
          <div class="user-popup-header">
            <div class="sidebar-avatar">{{ userInitials }}</div>
            <div class="sidebar-user-info">
              <p class="sidebar-user-name">{{ userName }}</p>
              <p class="sidebar-user-email">{{ userEmail }}</p>
            </div>
          </div>

          <div class="user-popup-sep" />

          <!-- Actions -->
          <span class="sidebar-footer-link sidebar-link--disabled">
            <i class="pi pi-cog" />
            <span>Settings</span>
          </span>
          <Form v-if="page.props.user" route="session.destroy" class="sidebar-footer-form">
            <button type="submit" class="sidebar-footer-link sidebar-footer-link--btn sidebar-footer-link--logout">
              <i class="pi pi-sign-out" />
              <span>Log out</span>
            </button>
          </Form>
          <a v-else href="/login" class="sidebar-footer-link sidebar-footer-link--action">
            <i class="pi pi-sign-in" />
            <span>Log in</span>
          </a>
        </div>
      </Transition>

      <!-- Bouton trigger (toujours visible) -->
      <button class="sidebar-user-bottom" @click="userMenuOpen = !userMenuOpen">
        <div class="sidebar-avatar sidebar-avatar--sm">{{ userInitials }}</div>
        <span class="sidebar-user-name">{{ userName }}</span>
        <i
          class="pi pi-chevron-up sidebar-chevron"
          :style="{ transform: userMenuOpen ? 'rotate(0deg)' : 'rotate(180deg)' }"
        />
      </button>
    </div>
  </aside>
</template>

<style scoped>
.sidebar {
  width: 200px;
  flex-shrink: 0;
  background: #fff;
  border-right: 1px solid #e4e4e7;
  display: flex;
  flex-direction: column;
  height: 100vh;
  position: sticky;
  top: 0;
  padding: 0;
  gap: 0;
  color: #3f3f46;
}

/* Logo */
.sidebar-logo {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 18px 16px 14px;
  border-bottom: 1px solid #f0f0f1;
}

.sidebar-logo-icon {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  background: #18181b;
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.85rem;
  flex-shrink: 0;
}

.sidebar-logo-name {
  font-size: 0.92rem;
  font-weight: 600;
  color: #18181b;
  white-space: nowrap;
}

/* Nav */
.sidebar-nav {
  flex: 1;
  padding: 12px 10px;
  display: flex;
  flex-direction: column;
  gap: 2px;
  overflow-y: auto;
}

.sidebar-section-label {
  font-size: 0.7rem;
  font-weight: 500;
  color: #a1a1aa;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  padding: 4px 8px 6px;
}

.sidebar-link {
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 7px 9px;
  border-radius: 7px;
  color: #52525b;
  font-size: 0.85rem;
  font-weight: 500;
  text-decoration: none;
  transition: background 0.12s, color 0.12s;
}

.sidebar-link i {
  font-size: 0.82rem;
  color: #a1a1aa;
  flex-shrink: 0;
}

.sidebar-link:hover {
  background: #f4f4f5;
  color: #18181b;
}

.sidebar-link:hover i {
  color: #52525b;
}

.sidebar-link--active {
  background: #f4f4f5;
  color: #18181b;
  font-weight: 600;
}

.sidebar-link--active i {
  color: #18181b;
}

.sidebar-link--disabled {
  opacity: 0.45;
  cursor: not-allowed;
  pointer-events: none;
}

/* Footer */
.sidebar-footer {
  border: none;
  background: transparent;
  padding: 10px 10px 12px;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

/* Popup */
.user-popup {
  border: 1px solid #e4e4e7;
  border-radius: 10px;
  background: #fff;
  padding: 6px;
  margin-bottom: 6px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.07);
}

.user-popup-header {
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 8px 8px 10px;
}

.user-popup-sep {
  height: 1px;
  background: #f0f0f1;
  margin: 2px 0 4px;
}

.sidebar-avatar {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: #e4e4e7;
  color: #3f3f46;
  font-size: 0.72rem;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.sidebar-avatar--sm {
  width: 26px;
  height: 26px;
  font-size: 0.65rem;
}

.sidebar-user-info {
  min-width: 0;
}

.sidebar-user-name {
  font-size: 0.78rem;
  font-weight: 600;
  color: #18181b;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.sidebar-user-email {
  font-size: 0.7rem;
  color: #a1a1aa;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.sidebar-footer-actions {
  display: flex;
  flex-direction: column;
  gap: 1px;
}

.sidebar-footer-link {
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 7px 9px;
  border-radius: 7px;
  color: #52525b;
  font-size: 0.85rem;
  font-weight: 500;
  text-decoration: none;
  transition: background 0.12s, color 0.12s;
}

.sidebar-footer-link i {
  font-size: 0.82rem;
  color: #a1a1aa;
}

.sidebar-footer-link:hover {
  background: #f4f4f5;
  color: #18181b;
}

.sidebar-footer-form {
  display: block;
}

.sidebar-footer-link--btn {
  width: 100%;
  border: none;
  background: transparent;
  cursor: pointer;
  font-family: inherit;
  text-align: left;
}

.sidebar-footer-link--logout {
  color: #b91c1c;
  font-weight: 600;
}

.sidebar-footer-link--logout i {
  color: #f87171 !important;
}

.sidebar-footer-link--logout:hover {
  background: #fef2f2 !important;
  color: #991b1b;
}

.sidebar-footer-link--action {
  cursor: pointer;
  color: #18181b;
  font-weight: 600;
}

.sidebar-footer-link--action i {
  color: #18181b !important;
}

.sidebar-footer-link--action:hover {
  background: #f0fdf4;
  color: #15803d;
}

.sidebar-user-bottom {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 9px;
  border-radius: 7px;
  margin-top: 4px;
  cursor: pointer;
  transition: background 0.12s;
  width: 100%;
  border: none;
  background: transparent;
  font-family: inherit;
  text-align: left;
}

.sidebar-user-bottom:focus,
.sidebar-user-bottom:focus-visible {
  outline: none;
}

.sidebar-user-bottom:hover {
  background: #f4f4f5;
}

.sidebar-chevron {
  margin-left: auto;
  font-size: 0.7rem;
  color: #a1a1aa;
}

/* Transition slide-up */
.slide-up-enter-active,
.slide-up-leave-active {
  transition: all 0.2s ease;
  overflow: hidden;
}

.slide-up-enter-from,
.slide-up-leave-to {
  opacity: 0;
  max-height: 0;
  transform: translateY(6px);
}

.slide-up-enter-to,
.slide-up-leave-from {
  opacity: 1;
  max-height: 200px;
  transform: translateY(0);
}
</style>
