<template>
  <q-layout view="lHh Lpr lFf" class="main-layout" dark>
    <q-header dark class="main-header">
      <q-toolbar class="main-toolbar">
        <q-btn
          flat
          dense
          round
          icon="menu"
          aria-label="Menu"
          class="menu-btn"
          @click="toggleLeftDrawer"
        />
        <q-toolbar-title class="main-title">
          <span class="logo-mark font-display text-gradient">DirectorioCorp</span>
        </q-toolbar-title>
        <div class="row items-center gap-sm">
          <q-avatar size="32px" class="user-avatar text-white">
            <q-icon name="admin_panel_settings" size="18px" />
          </q-avatar>
          <span class="user-name text-weight-medium">HR Admin</span>
        </div>
      </q-toolbar>
    </q-header>

    <q-drawer
      dark
      v-model="leftDrawerOpen"
      show-if-above
      bordered
      :width="240"
      class="main-drawer"
    >
      <div class="drawer-header">
        <div class="drawer-logo">
          <div class="drawer-logo-icon">
            <q-icon name="contacts" size="24px" color="white" />
          </div>
          <span class="drawer-brand font-display text-gradient">DirectorioCorp</span>
        </div>
      </div>
      <q-scroll-area class="drawer-scroll">
        <q-list padding class="nav-list">
          <div class="nav-section-label">General</div>
          
          <q-item clickable v-ripple to="/" exact active-class="nav-active" class="nav-item">
            <q-item-section avatar>
              <q-icon name="people" />
            </q-item-section>
            <q-item-section>
              <q-item-label>Colaboradores</q-item-label>
            </q-item-section>
          </q-item>

          <q-item clickable v-ripple to="/dashboard" active-class="nav-active" class="nav-item">
            <q-item-section avatar>
              <q-icon name="dashboard" />
            </q-item-section>
            <q-item-section>
              <q-item-label>Dashboard</q-item-label>
            </q-item-section>
          </q-item>

          <q-item clickable v-ripple to="/comparador" active-class="nav-active" class="nav-item">
            <q-item-section avatar>
              <q-icon name="compare_arrows" />
            </q-item-section>
            <q-item-section>
              <q-item-label>Comparador</q-item-label>
            </q-item-section>
          </q-item>
        </q-list>
      </q-scroll-area>
      <div class="drawer-footer">
        <div class="footer-version">DirectorioCorp v2.0</div>
      </div>
    </q-drawer>

    <q-page-container class="page-container bg-grid">
      <router-view v-slot="{ Component }">
        <transition name="page" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </q-page-container>
  </q-layout>
</template>

<script setup>
import { ref } from 'vue'

const leftDrawerOpen = ref(false)

function toggleLeftDrawer() {
  leftDrawerOpen.value = !leftDrawerOpen.value
}
</script>

<style scoped>
.main-layout {
  background: var(--color-bg);
}

.main-header {
  background: rgba(13, 18, 37, 0.8) !important;
  backdrop-filter: blur(16px) !important;
  border-bottom: 1px solid var(--color-border) !important;
  box-shadow: none !important;
}

.main-toolbar {
  min-height: 56px;
  padding: 0 12px;
}

.menu-btn {
  color: var(--color-text-secondary);
  margin-right: 4px;
}

.menu-btn:hover {
  color: var(--color-text);
}

.main-title {
  font-size: 1.1rem;
  letter-spacing: -0.01em;
}

.logo-mark {
  font-weight: 700;
  font-size: 1.2rem;
}

.user-avatar {
  background: rgba(124, 58, 237, 0.2) !important;
}

.user-name {
  font-family: var(--font-body);
  font-size: 0.85rem;
  color: var(--color-text-secondary);
}

.main-drawer {
  background: rgba(13, 18, 37, 0.85) !important;
  backdrop-filter: blur(20px) !important;
  border-right: 1px solid var(--color-border) !important;
}

.drawer-header {
  padding: 20px 16px 16px;
  border-bottom: 1px solid var(--color-border);
}

.drawer-logo {
  display: flex;
  align-items: center;
  gap: 10px;
}

.drawer-logo-icon {
  width: 36px;
  height: 36px;
  background: linear-gradient(
    135deg,
    var(--color-primary),
    var(--color-accent)
  );
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.drawer-brand {
  font-size: 1.1rem;
  font-weight: 700;
}

.drawer-scroll {
  height: calc(100vh - 140px);
}

.nav-list {
  padding: 8px 0;
}

.nav-section-label {
  font-family: var(--font-body);
  font-size: 0.65rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--color-text-muted);
  padding: 16px 16px 6px;
}

.nav-item {
  color: var(--color-text-secondary);
  border-radius: 8px;
  margin: 2px 8px;
  font-size: 0.9rem;
}

.nav-item:hover {
  background: rgba(124, 58, 237, 0.1);
  color: var(--color-text);
}

.nav-active {
  background: linear-gradient(
    135deg,
    rgba(124, 58, 237, 0.2),
    rgba(34, 211, 238, 0.2)
  ) !important;
  border: 1.5px solid var(--color-border);
  color: white !important;
  font-weight: 600;
}

.drawer-footer {
  padding: 12px 16px;
  border-top: 1px solid var(--color-border);
  text-align: center;
}

.footer-version {
  font-size: 0.7rem;
  color: var(--color-text-muted);
}

.page-container {
  min-height: 100vh;
  background: var(--color-bg);
}
</style>
