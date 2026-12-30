<script setup lang="ts">
  import { computed } from 'vue'
  import { divisions, products, getDivisionProducts } from '@/data/home/products';

  const availableDivisions = computed(() =>
    divisions.filter(division =>
      products.some(product => product.division === division.id)
    )
  )
</script>

<template>
  <section class="bg-slate-50 py-12 sm:py-16">
    <div class="mx-auto max-w-7xl px-3 sm:px-5 lg:px-8">

      <!-- Section heading -->
      <div class="mb-10 text-center">
        <span class="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-emerald-700">
          <span class="h-2 w-2 rounded-full bg-emerald-500"></span> Discover Jamal Store
        </span>
        <h2 class="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl"> Explore Our Collections </h2>
        <p class="mx-auto mt-2 max-w-xl text-sm leading-6 text-slate-500 sm:text-base"> From everyday essentials to lifestyle products, discover everything you need in one place. </p>
      </div>

      <!-- Division sections -->
      <div class="space-y-12 sm:space-y-16">
        <section v-for="division in availableDivisions" :key="division.id" class="division-section">
          <!-- Division heading -->
          <div class="mb-5 flex items-end justify-between gap-3 border-b border-slate-200 pb-4 sm:mb-6">
            <div class="flex min-w-0 items-center gap-3">
              <div class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-2xl sm:h-14 sm:w-14 sm:rounded-2xl sm:text-3xl">
                {{ division.icon }}
              </div>

              <div class="min-w-0">
                <h3 class="text-lg font-extrabold text-slate-900 sm:text-2xl"> {{ division.label }} </h3>
                <p class="mt-1 hidden text-sm text-slate-500 sm:block"> {{ division.description }} </p>
                <p class="mt-1 text-xs text-slate-500 sm:hidden"> {{ getDivisionProducts(division.id).length }} products available </p>
              </div>
            </div>

            <a href="/products" class="shrink-0 rounded-lg px-2 py-2 text-xs font-bold text-emerald-700 transition hover:bg-emerald-50 sm:px-4 sm:text-sm">
              View All <span aria-hidden="true">→</span>
            </a>
          </div>

          <!-- Product grid -->
          <div class="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
            <article
              v-for="product in getDivisionProducts(division.id)"
              :key="product.id"
              class="product-card group overflow-hidden rounded-xl border border-slate-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-xl hover:shadow-slate-200/70 sm:rounded-2xl"
            >
              <!-- Product image -->
              <div class="relative aspect-square overflow-hidden bg-slate-100">
                <img 
                  :src="product.image" 
                  :alt="product.name" loading="lazy" 
                  class="h-full w-full object-cover transition duration-500 group-hover:scale-105">

                <span v-if="product.badge" class="absolute left-2 top-2 rounded-md bg-emerald-600 px-2 py-1 text-[10px] font-bold text-white shadow sm:left-3 sm:top-3 sm:text-xs"> {{ product.badge }} </span>

                <button type="button" aria-label="Add to wishlist" class="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-slate-500 shadow-sm backdrop-blur transition hover:bg-rose-50 hover:text-rose-500 sm:right-3 sm:top-3 sm:h-9 sm:w-9">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="h-4 w-4 sm:h-5 sm:w-5">
                    <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/>
                  </svg>
                </button>
              </div>

              <!-- Product details -->
              <div class="p-3 sm:p-4">
                <p class="mb-1 truncate text-[10px] font-semibold uppercase tracking-wider text-emerald-600 sm:text-xs"> {{ product.category }} </p>
                <h4 class="line-clamp-2 min-h-10 text-xs font-bold leading-5 text-slate-800 sm:text-sm"> {{ product.name }} </h4>

                <div class="mt-2 flex flex-wrap items-baseline gap-1.5">
                  <span class="text-base font-extrabold text-slate-900 sm:text-lg"> ৳{{ product.price }} </span>
                  <span class="text-[10px] text-slate-400"> / {{ product.unit }} </span>
                  <span v-if="product.oldPrice" class="text-xs text-slate-400 line-through"> ৳{{ product.oldPrice }} </span>
                </div>

                <button type="button" class="mt-3 flex w-full items-center justify-center gap-1.5 rounded-lg bg-emerald-600 px-2 py-2.5 text-xs font-bold text-white transition hover:bg-emerald-700 active:scale-95 sm:text-sm">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="h-4 w-4">
                    <path d="M3 3h2l2.4 12.4a2 2 0 0 0 2 1.6h8.8a2 2 0 0 0 2-1.6L22 7H6"/>
                    <circle cx="10" cy="21" r="1"/>
                    <circle cx="19" cy="21" r="1"/>
                  </svg>
                  Add to Cart
                </button>
              </div>
            </article>
          </div>
        </section>
      </div>

      <!-- Empty state -->
      <div v-if="availableDivisions.length === 0" class="rounded-2xl border border-dashed border-slate-300 bg-white py-16 text-center">
        <span class="text-5xl">🛍️</span>
        <h3 class="mt-4 text-xl font-bold text-slate-800"> Products Coming Soon </h3>
        <p class="mt-2 text-sm text-slate-500"> We're preparing our collections. Please check back soon. </p>
      </div>
    </div>
  </section>
</template>

<style scoped>
  .product-card { will-change:transform; }
  .division-section { scroll-margin-top:100px; }
  
  @media(prefers-reduced-motion:reduce) {
    .product-card { transition:none; }
    .product-card:hover { transform:none; }
  }
</style>