<script setup lang="ts">
    import { computed,ref } from 'vue'
    interface Product {
    id: number
    name: string
    category: string
    price: number
    unit: string
    image: string
    badge?: string
    }
    const activeCategory = ref('All')
    const categories = [
    { name: 'All',icon: '🛒' },
    { name: 'Rice & Grains',icon: '🌾' },
    { name: 'Dal & Pulses',icon: '🫘' },
    { name: 'Oil & Ghee',icon: '🫒' },
    { name: 'Spices',icon: '🌶️' },
    { name: 'Snacks',icon: '🍪' },
    { name: 'Beverages',icon: '☕' },
    { name: 'Household',icon: '🧹' }
    ]
    const products: Product[] = [
    { id: 1,name: 'Premium Miniket Rice',category: 'Rice & Grains',price: 75,unit: 'kg',image: '/images/Hero.png',badge: 'Popular' },
    { id: 2,name: 'Premium Basmati Rice',category: 'Rice & Grains',price: 160,unit: 'kg',image: '/images/Hero.png',badge: 'Premium' },
    { id: 3,name: 'Fresh Masoor Dal',category: 'Dal & Pulses',price: 120,unit: 'kg',image: '/images/Hero.png' },
    { id: 4,name: 'Mustard Cooking Oil',category: 'Oil & Ghee',price: 180,unit: 'litre',image: '/images/Hero.png',badge: 'Popular' },
    { id: 5,name: 'Fresh Turmeric Powder',category: 'Spices',price: 45,unit: 'pack',image: '/images/Hero.png' },
    { id: 6,name: 'Premium Tea',category: 'Beverages',price: 120,unit: 'pack',image: '/images/Hero.png' },
    { id: 7,name: 'Assorted Biscuits',category: 'Snacks',price: 35,unit: 'pack',image: '/images/Hero.png' },
    { id: 8,name: 'Dishwashing Liquid',category: 'Household',price: 95,unit: 'bottle',image: '/images/Hero.png' }
    ]
    const filteredProducts = computed(() => {
    if (activeCategory.value === 'All') return products
    return products.filter(product => product.category === activeCategory.value)
    })
</script>

<template>
  <main class="min-h-screen bg-base-100">
    <!-- Department hero -->
    <section class="relative overflow-hidden bg-emerald-950 text-white">
      <div class="absolute -right-20 -top-24 h-80 w-80 rounded-full bg-emerald-800/40 blur-3xl"></div>
      <div class="absolute -bottom-32 left-1/3 h-72 w-72 rounded-full bg-amber-400/10 blur-3xl"></div>
      <div class="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 md:py-20 lg:px-8">
        <div>
          <div class="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-700 bg-emerald-900/70 px-4 py-2 text-sm text-emerald-100">
            <span>🛒</span>
            <span>Jamal Store · Mudi Dokan</span>
          </div>
          <h1 class="max-w-xl text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
            Everyday Essentials,
            <span class="text-amber-300">Made Simple.</span>
          </h1>
          <p class="mt-5 max-w-lg text-base leading-7 text-emerald-100 sm:text-lg">
            From rice and lentils to cooking essentials and household needs, find the everyday products your family depends on.
          </p>
          <a href="#mudi-products" class="mt-8 inline-flex items-center gap-2 rounded-xl bg-amber-400 px-6 py-3.5 font-bold text-emerald-950 transition hover:bg-amber-300">
            Explore Products
            <span>→</span>
          </a>
          <div class="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-emerald-100">
            <span>✓ Everyday essentials</span>
            <span>✓ Convenient shopping</span>
            <span>✓ Local store service</span>
          </div>
        </div>
        <div class="relative mx-auto w-full max-w-md">
          <div class="absolute inset-4 rotate-3 rounded-[2rem] bg-amber-300/20"></div>
          <img src="/images/Hero.png" alt="Grocery and daily essentials at Jamal Store" class="relative aspect-[5/4] w-full rounded-[2rem] object-cover shadow-2xl" />
          <div class="absolute -bottom-5 -left-3 rounded-2xl bg-white px-5 py-4 text-emerald-950 shadow-xl sm:-left-8">
            <p class="text-xs font-medium text-gray-500">Your daily shopping place</p>
            <p class="mt-1 text-lg font-extrabold">Jamal Mudi Dokan</p>
          </div>
        </div>
      </div>
    </section>
    <!-- Category navigation -->
    <section class="border-b border-base-200 bg-white">
      <div class="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div class="mb-5">
          <p class="text-sm font-semibold uppercase tracking-wider text-emerald-700">Browse by category</p>
          <h2 class="mt-1 text-2xl font-extrabold text-gray-900">What do you need today?</h2>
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
    <section id="mudi-products" class="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div class="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p class="text-sm font-semibold uppercase tracking-wider text-emerald-700">Our selection</p>
          <h2 class="mt-1 text-3xl font-extrabold text-gray-900">
            {{ activeCategory === 'All' ? 'Popular Grocery Products' : activeCategory }}
          </h2>
          <p class="mt-2 text-sm text-gray-500">Explore everyday essentials from Jamal Store.</p>
        </div>
        <span class="rounded-full bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-800">
          {{ filteredProducts.length }} products
        </span>
      </div>
      <div class="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 lg:grid-cols-4">
        <article
            v-for="product in filteredProducts"
            :key="product.id"
            @click="$router.push(`/product/${product.id}`)"
            class="group cursor-pointer overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
          <div class="relative overflow-hidden bg-gray-50">
            <img :src="product.image" :alt="product.name" class="aspect-square w-full object-cover transition duration-500 group-hover:scale-105" />
            <span v-if="product.badge" class="absolute left-3 top-3 rounded-full bg-amber-400 px-3 py-1 text-xs font-bold text-emerald-950">
              {{ product.badge }}
            </span>
            <button type="button" :aria-label="`Add ${product.name} to wishlist`" class="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-white text-lg text-gray-500 shadow transition hover:text-red-500">
              ♡
            </button>
          </div>
          <div class="p-3 sm:p-4">
            <p class="text-xs font-medium text-emerald-700">{{ product.category }}</p>
            <h3 class="mt-1 min-h-10 text-sm font-bold leading-5 text-gray-900 sm:text-base">{{ product.name }}</h3>
            <div class="mt-3 flex items-center justify-between gap-2">
              <p class="font-extrabold text-emerald-900">
                ৳{{ product.price }}
                <span class="text-xs font-medium text-gray-500">/{{ product.unit }}</span>
              </p>
              <button type="button" class="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-emerald-900 text-xl font-medium text-white transition hover:bg-emerald-700" :aria-label="`Add ${product.name} to cart`">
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
    <!-- Store promise -->
    <section class="bg-emerald-50">
      <div class="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-3 lg:px-8">
        <div class="flex gap-4">
          <span class="text-3xl">🌾</span>
          <div>
            <h3 class="font-bold text-gray-900">Daily Essentials</h3>
            <p class="mt-1 text-sm leading-6 text-gray-600">Find the grocery items you need for everyday cooking and living.</p>
          </div>
        </div>
        <div class="flex gap-4">
          <span class="text-3xl">🛍️</span>
          <div>
            <h3 class="font-bold text-gray-900">Easy Shopping</h3>
            <p class="mt-1 text-sm leading-6 text-gray-600">Browse products by category and find what you are looking for.</p>
          </div>
        </div>
        <div class="flex gap-4">
          <span class="text-3xl">🏪</span>
          <div>
            <h3 class="font-bold text-gray-900">Jamal Store</h3>
            <p class="mt-1 text-sm leading-6 text-gray-600">Your everyday shopping destination, bringing different store divisions together.</p>
          </div>
        </div>
      </div>
    </section>
  </main>
</template>
