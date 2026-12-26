
<script setup lang="ts">
import { computed,ref } from 'vue'
const activeCategory = ref('All')
const categories = [
  { name: 'All',icon: '🐔' },
  { name: 'Broiler Chicken',icon: '🍗' },
  { name: 'Deshi Chicken',icon: '🐓' },
  { name: 'Chicken Meat',icon: '🥩' },
  { name: 'Eggs',icon: '🥚' },
  { name: 'Duck',icon: '🦆' }
]
const products = [
  { id: 101,name: 'Fresh Broiler Chicken',category: 'Broiler Chicken',price: 220,unit: 'kg',image: '/images/Hero.png',badge: 'Popular' },
  { id: 102,name: 'Deshi Chicken',category: 'Deshi Chicken',price: 550,unit: 'kg',image: '/images/Hero.png',badge: 'Traditional' },
  { id: 103,name: 'Fresh Chicken Meat',category: 'Chicken Meat',price: 280,unit: 'kg',image: '/images/Hero.png',badge: '' },
  { id: 104,name: 'Farm Fresh Eggs',category: 'Eggs',price: 150,unit: 'dozen',image: '/images/Hero.png',badge: 'Popular' },
  { id: 105,name: 'Duck Eggs',category: 'Eggs',price: 180,unit: 'dozen',image: '/images/Hero.png',badge: '' },
  { id: 106,name: 'Fresh Duck',category: 'Duck',price: 450,unit: 'kg',image: '/images/Hero.png',badge: '' },
  { id: 107,name: 'Whole Broiler Chicken',category: 'Broiler Chicken',price: 230,unit: 'kg',image: '/images/Hero.png',badge: '' },
  { id: 108,name: 'Deshi Chicken Meat',category: 'Chicken Meat',price: 600,unit: 'kg',image: '/images/Hero.png',badge: '' }
]
const filteredProducts = computed(() => activeCategory.value === 'All' ? products : products.filter(product => product.category === activeCategory.value))
</script>
<template>
  <main class="min-h-screen bg-base-100">
    <!-- Department hero -->
    <section class="relative overflow-hidden bg-emerald-950 text-white">
      <div class="absolute -right-20 -top-24 h-80 w-80 rounded-full bg-lime-400/10 blur-3xl"></div>
      <div class="absolute -bottom-32 left-1/3 h-72 w-72 rounded-full bg-amber-400/10 blur-3xl"></div>
      <div class="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 md:py-20 lg:px-8">
        <div>
          <div class="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-700 bg-emerald-900/70 px-4 py-2 text-sm text-emerald-100">
            <span>🐔</span>
            <span>Jamal Store · Poultry & Chicken</span>
          </div>
          <h1 class="max-w-xl text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
            Fresh Choices,
            <span class="text-amber-300">Every Day.</span>
          </h1>
          <p class="mt-5 max-w-lg text-base leading-7 text-emerald-100 sm:text-lg">
            Explore chicken, eggs and poultry essentials for your family's everyday meals.
          </p>
          <a href="#poultry-products" class="mt-8 inline-flex items-center gap-2 rounded-xl bg-amber-400 px-6 py-3.5 font-bold text-emerald-950 transition hover:bg-amber-300">
            Explore Products
            <span>→</span>
          </a>
          <div class="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-emerald-100">
            <span>✓ Chicken & poultry</span>
            <span>✓ Eggs</span>
            <span>✓ Everyday food choices</span>
          </div>
        </div>
        <div class="relative mx-auto w-full max-w-md">
          <div class="absolute inset-4 rotate-3 rounded-[2rem] bg-amber-300/20"></div>
          <img src="/images/Hero.png" alt="Poultry and chicken products at Jamal Store" class="relative aspect-[5/4] w-full rounded-[2rem] object-cover shadow-2xl" />
          <div class="absolute -bottom-5 -left-3 rounded-2xl bg-white px-5 py-4 text-emerald-950 shadow-xl sm:-left-8">
            <p class="text-xs font-medium text-gray-500">Poultry shopping</p>
            <p class="mt-1 text-lg font-extrabold">Jamal Poultry</p>
          </div>
        </div>
      </div>
    </section>
    <!-- Categories -->
    <section class="border-b border-base-200 bg-white">
      <div class="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div class="mb-5">
          <p class="text-sm font-semibold uppercase tracking-wider text-emerald-700">Browse by category</p>
          <h2 class="mt-1 text-2xl font-extrabold text-gray-900">What are you looking for?</h2>
        </div>
        <div class="flex gap-3 overflow-x-auto pb-3">
          <button v-for="category in categories" :key="category.name" @click="activeCategory = category.name" class="flex shrink-0 items-center gap-2 rounded-full border px-5 py-3 text-sm font-semibold transition" :class="activeCategory === category.name ? 'border-emerald-800 bg-emerald-900 text-white' : 'border-gray-200 bg-white text-gray-700 hover:border-emerald-700 hover:text-emerald-800'">
            <span>{{ category.icon }}</span>
            {{ category.name }}
          </button>
        </div>
      </div>
    </section>
    <!-- Products -->
    <section id="poultry-products" class="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div class="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p class="text-sm font-semibold uppercase tracking-wider text-emerald-700">Our selection</p>
          <h2 class="mt-1 text-3xl font-extrabold text-gray-900">
            {{ activeCategory === 'All' ? 'Popular Poultry Products' : activeCategory }}
          </h2>
          <p class="mt-2 text-sm text-gray-500">Explore our poultry and chicken selection.</p>
        </div>
        <span class="rounded-full bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-800">
          {{ filteredProducts.length }} products
        </span>
      </div>
      <div class="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 lg:grid-cols-4">
        <article v-for="product in filteredProducts" :key="product.id" @click="$router.push(`/product/${product.id}`)" class="group cursor-pointer overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
          <div class="relative overflow-hidden bg-gray-50">
            <img :src="product.image" :alt="product.name" class="aspect-square w-full object-cover transition duration-500 group-hover:scale-105" />
            <span v-if="product.badge" class="absolute left-3 top-3 rounded-full bg-amber-400 px-3 py-1 text-xs font-bold text-emerald-950">
              {{ product.badge }}
            </span>
          </div>
          <div class="p-3 sm:p-4">
            <p class="text-xs font-medium text-emerald-700">{{ product.category }}</p>
            <h3 class="mt-1 min-h-10 text-sm font-bold leading-5 text-gray-900 sm:text-base">{{ product.name }}</h3>
            <div class="mt-3 flex items-center justify-between gap-2">
              <p class="font-extrabold text-emerald-900">
                ৳{{ product.price }}
                <span class="text-xs font-medium text-gray-500">/{{ product.unit }}</span>
              </p>
              <button type="button" @click.stop class="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-emerald-900 text-xl font-medium text-white transition hover:bg-emerald-700" :aria-label="`Add ${product.name} to cart`">
                +
              </button>
            </div>
          </div>
        </article>
      </div>
      <div v-if="filteredProducts.length === 0" class="py-16 text-center text-gray-500">
        No products are available in this category yet.
      </div>
    </section>
    <!-- Department highlights -->
    <section class="bg-emerald-50">
      <div class="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-3 lg:px-8">
        <div class="flex gap-4">
          <span class="text-3xl">🐔</span>
          <div>
            <h3 class="font-bold text-gray-900">Poultry Selection</h3>
            <p class="mt-1 text-sm leading-6 text-gray-600">Browse chicken and poultry options for your daily meals.</p>
          </div>
        </div>
        <div class="flex gap-4">
          <span class="text-3xl">🥚</span>
          <div>
            <h3 class="font-bold text-gray-900">Eggs & More</h3>
            <p class="mt-1 text-sm leading-6 text-gray-600">Explore eggs and other poultry products in one place.</p>
          </div>
        </div>
        <div class="flex gap-4">
          <span class="text-3xl">🏪</span>
          <div>
            <h3 class="font-bold text-gray-900">Jamal Store</h3>
            <p class="mt-1 text-sm leading-6 text-gray-600">One store for your everyday shopping needs.</p>
          </div>
        </div>
      </div>
    </section>
  </main>
</template>
