
<script setup lang="ts">
const newArrivals = [
  {
    id: 1,
    name: 'Premium Basmati Rice',
    category: 'Mudi Dokan',
    price: 160,
    unit: 'kg',
    image: '/images/Hero.png',
  },
  {
    id: 2,
    name: 'Fresh Farm Eggs',
    category: 'Poultry & Chicken',
    price: 150,
    unit: 'dozen',
    image: '/images/Hero.png',
  },
  {
    id: 3,
    name: 'Classic Casual Shirt',
    category: 'Fashion',
    price: 750,
    unit: 'piece',
    image: '/images/Hero.png',
  },
  {
    id: 4,
    name: 'Comfortable Sports Shoes',
    category: 'Shoes',
    price: 1350,
    unit: 'pair',
    image: '/images/Hero.png',
  },
]
</script>
<template>
  <section class="mx-auto max-w-[1400px] px-4 py-16 sm:px-6 lg:px-8">
    <div class="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <span class="text-xs font-bold uppercase tracking-[0.2em] text-emerald-700">
          Just Arrived
        </span>
        <h2 class="mt-2 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
          New Arrivals
        </h2>
        <p class="mt-2 text-sm text-gray-500 sm:text-base">
          Fresh additions from all three divisions of Jamal Store.
        </p>
      </div>
      <RouterLink to="/products" class="text-sm font-bold text-emerald-700 transition hover:text-emerald-950">
        Discover More →
      </RouterLink>
    </div>
    <div class="grid grid-cols-2 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
      <article
        v-for="product in newArrivals"
        :key="product.id"
        class="group overflow-hidden rounded-2xl border border-gray-100 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-lg"
      >
        <div class="relative aspect-square overflow-hidden bg-gray-50">
          <img
            :src="product.image"
            :alt="product.name"
            loading="lazy"
            class="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
          <span class="absolute left-3 top-3 rounded-full bg-emerald-800 px-3 py-1 text-[10px] font-bold text-white">
            NEW
          </span>
        </div>
        <div class="p-3 sm:p-4">
          <p class="text-[11px] font-semibold text-emerald-700">{{ product.category }}</p>
          <h3 class="mt-1 min-h-10 text-sm font-bold text-gray-900 sm:text-base">
            {{ product.name }}
          </h3>
          <div class="mt-3 flex items-baseline gap-1.5">
            <span class="text-base font-extrabold text-emerald-800">৳{{ product.price }}</span>
            <span class="text-xs text-gray-500">/ {{ product.unit }}</span>
          </div>
          <button
            type="button"
            class="mt-4 w-full rounded-xl border border-emerald-800 px-3 py-2.5 text-xs font-bold text-emerald-800 transition hover:bg-emerald-800 hover:text-white sm:text-sm"
          >
            View Product
          </button>
        </div>
      </article>
    </div>
  </section>
</template>
