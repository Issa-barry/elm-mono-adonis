<script setup lang="ts">
import { computed, watch } from 'vue'
import { usePage } from '@inertiajs/vue3'
import { toast, Toaster } from 'vue-sonner'
import type { Data } from '@generated/data'
import { Link, Form } from '@adonisjs/inertia/vue'

const page = usePage<Data.SharedProps>()

watch(
  () => page.url,
  () => toast.dismiss()
)

watch(
  () => page.props.flash.error,
  (error) => {
    if (error) toast.error(error)
  },
  { immediate: true }
)

const currentPath = computed(() => page.url.split('?')[0])

const pageMeta = computed(() => {
  if (currentPath.value === '/login') {
    return {
      label: 'Authentication',
      title: 'Login',
      description: 'Sign in to access your workspace.',
    }
  }

  if (currentPath.value === '/signup') {
    return {
      label: 'Authentication',
      title: 'Create account',
      description: 'Register a new user and start building.',
    }
  }

  return {
    label: 'Workspace',
    title: 'Dashboard',
    description: 'Visualisation des donnees persistees en base.',
  }
})

const userInitials = computed(() => page.props.user?.initials ?? 'GU')
const userName = computed(() => page.props.user?.fullName ?? 'Guest user')
const userEmail = computed(() => page.props.user?.email ?? 'Not connected')

const isCurrent = (path: string) => currentPath.value === path
</script>

<template>
  <div class="app-shell">
    <aside class="sidebar">
      <div class="sidebar-brand">
        <Link class="brand-mark" route="home" aria-label="Back to home">
          <svg
            width="22"
            height="22"
            viewBox="0 0 105 38"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              d="M0 0h7.5v15H0ZM7.5 15h7.5v15H7.5ZM15 30h7.5v7.5H15ZM22.5 15h7.5v15H22.5ZM30 0h7.5v15H30ZM45 0h7.5v30h15v-30h7.5v37.5h-30v-37.5ZM82.5 37.5V0H105v7.5H90V15h15v7.5H90V30h15v7.5H82.5Z"
              fill="currentColor"
            />
          </svg>
        </Link>

        <div>
          <p class="sidebar-caption">Adonis project</p>
          <p class="sidebar-title">Control panel</p>
        </div>
      </div>

      <nav class="sidebar-nav">
        <Link route="home" class="sidebar-link" :class="{ current: isCurrent('/') }">Dashboard</Link>

        <Link
          v-if="!page.props.user"
          route="new_account.create"
          class="sidebar-link"
          :class="{ current: isCurrent('/signup') }"
        >
          Signup
        </Link>

        <Link
          v-if="!page.props.user"
          route="session.create"
          class="sidebar-link"
          :class="{ current: isCurrent('/login') }"
        >
          Login
        </Link>

      </nav>

      <div class="sidebar-footer">
        <p class="sidebar-footer-label">Current user</p>
        <p class="sidebar-footer-title">{{ userName }}</p>
        <p class="sidebar-footer-text">{{ userEmail }}</p>
      </div>
    </aside>

    <div class="app-main">
      <header class="topbar">
        <div>
          <p class="topbar-label">{{ pageMeta.label }}</p>
          <h1 class="topbar-title">{{ pageMeta.title }}</h1>
          <p class="topbar-description">{{ pageMeta.description }}</p>
        </div>

        <div class="topbar-actions">
          <div class="user-chip">
            <span class="user-avatar">{{ userInitials }}</span>
            <div>
              <p class="user-name">{{ userName }}</p>
              <p class="user-email">{{ userEmail }}</p>
            </div>
          </div>

          <Form v-if="page.props.user" route="session.destroy">
            <button type="submit" class="button button-ghost">Logout</button>
          </Form>

          <Link v-else route="session.create" class="button button-ghost">Login</Link>
        </div>
      </header>

      <main class="page-section">
        <slot />
      </main>
    </div>
  </div>

  <Toaster position="top-right" rich-colors />
</template>
