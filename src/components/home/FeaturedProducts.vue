
<script setup lang="ts">
import { computed, ref } from 'vue'
type Division = 'mudi' | 'poultry' | 'lifestyle'
const activeDivision = ref<Division>('mudi')
const divisions: { id: Division; label: string }[] = [
  { id: 'mudi', label: 'Mudi Dokan' },
  { id: 'poultry', label: 'Poultry & Chicken' },
  { id: 'lifestyle', label: 'Fashion & Electronics' },
]
const products = [
  { id: 1, division: 'mudi', name: 'Premium Miniket Rice', category: 'Rice & Grains', price: 75, unit: 'kg', oldPrice: 85, image: '/images/Hero.png', badge: 'Popular' },
  { id: 2, division: 'mudi', name: 'Fresh Masoor Dal', category: 'Pulses', price: 120, unit: 'kg', oldPrice: null, image: '/images/Hero.png', badge: '' },
  { id: 3, division: 'mudi', name: 'Mustard Cooking Oil', category: 'Cooking Oil', price: 180, unit: 'litre', oldPrice: 195, image: '/images/Hero.png', badge: 'Save 8%' },
  { id: 4, division: 'mudi', name: 'Fresh Aromatic Spices', category: 'Spices', price: 45, unit: 'pack', oldPrice: null, image: '/images/Hero.png', badge: '' },
  { id: 5, division: 'poultry', name: 'Fresh Broiler Chicken', category: 'Chicken', price: 220, unit: 'kg', oldPrice: null, image: '/images/Hero.png', badge: 'Popular' },
  { id: 6, division: 'poultry', name: 'Farm Fresh Eggs', category: 'Eggs', price: 150, unit: 'dozen', oldPrice: 160, image: '/images/Hero.png', badge: 'Save 6%' },
  { id: 7, division: 'poultry', name: 'Deshi Chicken', category: 'Chicken', price: 550, unit: 'kg', oldPrice: null, image: '/images/Hero.png', badge: '' },
  { id: 8, division: 'poultry', name: 'Chicken Meat', category: 'Poultry Products', price: 280, unit: 'kg', oldPrice: null, image: '/images/Hero.png', badge: '' },
  { id: 9, division: 'lifestyle', name: 'Casual Cotton Shirt', category: 'Fashion', price: 650, unit: 'piece', oldPrice: 800, image: '/images/Hero.png', badge: 'Sale' },
  { id: 10, division: 'lifestyle', name: 'Everyday Sneakers', category: 'Shoes', price: 1200, unit: 'pair', oldPrice: null, image: '/images/Hero.png', badge: 'Popular' },
  { id: 11, division: 'lifestyle', name: 'Wireless Earbuds', category: 'Electronics', price: 950, unit: 'piece', oldPrice: 1200, image: '/images/Hero.png', badge: 'Save 20%' },
  { id: 12, division: 'lifestyle', name: 'Smart Watch', category: 'Electronics', price: 1450, unit: 'piece', oldPrice: null, image: '/images/Hero.png', badge: '' },
]
const visibleProducts = computed(() =>
  products.filter(product => product.division === activeDivision.value),
)
</script>
<template>
  <section class="mx-auto max-w-[1400px] px-4 py-16 sm:px-6 lg:px-8">
    <div class="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <span class="text-xs font-bold uppercase tracking-[0.2em] text-emerald-700">Handpicked for you</span>
        <h2 class="mt-2 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">Featured Products</h2>
        <p class="mt-2 text-sm text-gray-500 sm:text-base">Explore popular picks from every corner of Jamal Store.</p>
      </div>
      <RouterLink to="/products" class="text-sm font-bold text-emerald-700 hover:text-emerald-900">
        View all products →
      </RouterLink>
    </div>
    <div class="mb-7 flex gap-2 overflow-x-auto pb-2">
      <button
        v-for="division in divisions"
        :key="division.id"
        type="button"
        @click="activeDivision = division.id"
        class="shrink-0 rounded-full border px-5 py-2.5 text-sm font-semibold transition"
        :class="activeDivision === division.id ? 'border-emerald-800 bg-emerald-800 text-white shadow-sm' : 'border-gray-200 bg-white text-gray-600 hover:border-emerald-300 hover:text-emerald-800'"
      >
        {{ division.label }}
      </button>
    </div>
    <div class="grid grid-cols-2 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
      <article
        v-for="product in visibleProducts"
        :key="product.id"
        class="group overflow-hidden rounded-2xl border border-gray-100 bg-white transition hover:-translate-y-1 hover:shadow-lg"
      >
        <div class="relative aspect-square overflow-hidden bg-gray-50">
          <img
            :src="product.image"
            :alt="product.name"
            loading="lazy"
            class="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
          <span
            v-if="product.badge"
            class="absolute left-3 top-3 rounded-full bg-amber-100 px-3 py-1 text-[10px] font-bold text-amber-900"
          >
            {{ product.badge }}
          </span>
          <button type="button" :aria-label="`Add ${product.name} to wishlist`" class="absolute right-3 top-3 flex size-9 items-center justify-center rounded-full bg-white/90 text-gray-500 shadow-sm transition hover:text-rose-600">
            <svg viewBox="0 0 24 24" class="size-5" fill="none" stroke="currentColor" stroke-width="1.8">
              <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8z" />
            </svg>
          </button>
        </div>
        <div class="p-3 sm:p-4">
          <p class="text-[11px] font-medium text-gray-400">{{ product.category }}</p>
          <h3 class="mt-1 line-clamp-2 min-h-10 text-sm font-bold text-gray-900 sm:text-base">{{ product.name }}</h3>
          <div class="mt-3 flex flex-wrap items-baseline gap-2">
            <span class="text-base font-extrabold text-emerald-800">৳{{ product.price }}</span>
            <span v-if="product.oldPrice" class="text-xs text-gray-400 line-through">৳{{ product.oldPrice }}</span>
            <span class="text-xs text-gray-500">/ {{ product.unit }}</span>
          </div>
          <button type="button" class="mt-4 w-full rounded-xl bg-emerald-800 px-3 py-2.5 text-xs font-bold text-white transition hover:bg-emerald-950 sm:text-sm">
            Add to Cart
          </button>
        </div>
      </article>
    </div>
  </section>
</template>
