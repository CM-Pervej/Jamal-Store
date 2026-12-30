<script setup lang="ts">
  import { onMounted, onUnmounted, ref, watch } from 'vue'
  import { useRoute } from 'vue-router'

  const emit = defineEmits<{ search: [query: string] }>()
  const route = useRoute()
  const searchQuery = ref('')
  const menuOpen = ref(false)
  const menuRef = ref<HTMLElement | null>(null)

  // Change these to match the products you sell
  const categories = [
    { title: 'mudi dokan', label: 'Mudi Dokan' },
    { title: 'poultry', label: 'Poultry & Chicken' },
    { title: 'fashion', label: 'Fashion & Clothing' },
    { title: 'electronics', label: 'Electronics & Gadgets' },
    { title: 'furniture', label: 'Home & Furniture' },
    { title: 'beauty', label: 'Beauty & Personal Care' },
    { title: 'sports', label: 'Sports & Fitness' },
    { title: 'baby', label: 'Baby & Kids' },
    { title: 'books', label: 'Books & Stationery' },
    { title: 'garden', label: 'Agriculture & Garden' },
  ]

  const links = [
    { label: 'All Products', to: '/products' },
    { label: 'New Arrivals', to: '/new-arrivals', tag: 'New', color: 'bg-orange-500' },
    { label: 'Popular', to: '/popular' },
    { label: 'Special Offers', to: '/offers', tag: 'Hot', color: 'bg-red-500' },
    { label: 'Job', to: '/jobs', tag: 'Job', color: 'bg-blue-500' },
  ]

  const actions = [
    { label: 'Account', to: '/account', icon: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8M5 21a7 7 0 0 1 14 0' },
    { label: 'Wishlist', to: '/wishlist', icon: 'M20.8 4.600a5.500 5.500 0 0 0-7.800 0L12 5.700l-1-1.100a5.500 5.500 0 0 0-7.800 7.800L12 21l8.800-8.600a5.500 5.500 0 0 0 0-7.800Z' },
    { label: 'Cart', to: '/cart', icon: 'M3 3h2l2.500 13h11L21 7H6M10 21h.01M18 21h.01' },
  ]

  const slug = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-')

  const handleSearch = () => {
    const query = searchQuery.value.trim()
    if (query) emit('search', query)
  }

  // Hide the lower navigation on scroll down, show it on scroll up
  const showNav = ref(true)
  let lastY = 0
  const onScroll = () => {
    const y = window.scrollY
    if (y < 80) showNav.value = true
    else if (Math.abs(y - lastY) < 8) return // ignore tiny movements
    else showNav.value = y < lastY
    lastY = y
    if (!showNav.value) menuOpen.value = false
  }

  // Close the menu on page change, outside click or Escape
  watch(() => route.fullPath, () => (menuOpen.value = false))
  const onClick = (e: MouseEvent) => {
    if (!menuRef.value?.contains(e.target as Node)) menuOpen.value = false
  }
  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'Escape') menuOpen.value = false
  }
  onMounted(() => {
    lastY = window.scrollY
    window.addEventListener('scroll', onScroll, { passive: true })
    document.addEventListener('click', onClick)
    document.addEventListener('keydown', onKey)
  })
  onUnmounted(() => {
    window.removeEventListener('scroll', onScroll)
    document.removeEventListener('click', onClick)
    document.removeEventListener('keydown', onKey)
  })
</script>

<template>
  <header class="sticky top-0 z-50 w-full">
    <!-- Logo, search, actions -->
    <div class="relative z-10 border-b border-gray-100 bg-white shadow-sm">
      <div class="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 md:flex-nowrap md:gap-8">
        <RouterLink to="/" class="flex items-center gap-2">
          <span class="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-800 text-2xl font-black text-white">J</span>
          <span class="text-xl font-extrabold text-emerald-950">Jamal<span class="text-amber-500">Store</span></span>
        </RouterLink>

        <form
          class="order-last flex h-11 w-full items-center rounded-full bg-gray-100 p-1 focus-within:ring-2 focus-within:ring-emerald-700 md:order-none md:max-w-2xl"
          @submit.prevent="handleSearch"
        >
          <input v-model="searchQuery" type="search" placeholder="Search for products..." aria-label="Search products" class="min-w-0 flex-1 bg-transparent px-4 text-sm outline-none" />
          <button type="submit" class="h-full rounded-full bg-emerald-800 px-6 text-sm font-semibold text-white hover:bg-emerald-950">Search</button>
        </form>

        <div class="flex items-center gap-5">
          <RouterLink v-for="a in actions" :key="a.to" :to="a.to" :aria-label="a.label" class="flex items-center gap-2 text-sm font-medium text-gray-700 hover:text-emerald-800">
            <svg class="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path :d="a.icon" /></svg>
            <span class="hidden lg:inline">{{ a.label }}</span>
          </RouterLink>
        </div>
      </div>
    </div>

    <!-- Category menu and links -->
    <!-- It floats below the top row, so hiding it never shifts the page -->
    <div
      class="absolute inset-x-0 top-full bg-white shadow-sm transition-all duration-300 motion-reduce:transition-none"
      :class="showNav ? 'visible translate-y-0' : 'invisible -translate-y-full'"
      @focusin="showNav = true"
    >
    <div ref="menuRef" class="relative mx-auto flex h-14 max-w-7xl items-center gap-4 px-4">
      <button
        type="button"
        class="flex shrink-0 items-center gap-3 rounded-lg bg-emerald-800 px-4 py-2.5 text-sm font-bold text-white hover:bg-emerald-950"
        :aria-expanded="menuOpen"
        aria-controls="category-menu"
        @click="menuOpen = !menuOpen"
      >
        ☰ <span class="hidden sm:inline">All Categories</span>
        <span class="text-xs">{{ menuOpen ? '▲' : '▼' }}</span>
      </button>

      <nav class="flex min-w-0 flex-1 items-center gap-6 overflow-x-auto py-2 text-sm [scrollbar-width:none]">
        <RouterLink v-for="link in links" :key="link.to" :to="link.to" class="flex shrink-0 items-center gap-1.5 font-semibold text-gray-700 hover:text-emerald-800" active-class="!text-emerald-800 underline underline-offset-8">
          {{ link.label }}
          <span v-if="link.tag" class="rounded-full px-2 py-0.5 text-[10px] font-bold text-white" :class="link.color">{{ link.tag }}</span>
        </RouterLink>
      </nav>

      <RouterLink to="/support" class="hidden shrink-0 text-sm font-medium text-gray-600 hover:text-emerald-800 lg:block">🎧 Customer Support</RouterLink>

      <!-- Dropdown -->
      <div
        v-show="menuOpen"
        id="category-menu"
        class="absolute top-full grid max-h-[65vh] grid-cols-1 gap-2 overflow-y-auto rounded-b-xl border border-gray-100 bg-white p-6 shadow-xl"
      >
        <div v-for="group in categories" :key="group.title">
          <RouterLink
            :to="`${slug(group.title)}`"
            class="block py-1.5 text-sm text-gray-600 hover:text-emerald-800 border-b border-b-amber-200"
          >
            {{ group.label }}
          </RouterLink>
        </div>
      </div>
    </div>
    </div>
  </header>
  <!-- Keeps the space for the lower navigation at the top of the page -->
  <div class="h-14" aria-hidden="true"></div>
</template>