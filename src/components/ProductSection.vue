<script setup lang="ts">
import { products } from '../data/products'
import ProductCard from './ProductCard.vue'
</script>

<template>
  <section class="px-4 py-16 md:px-8">
    <div class="mb-10 text-center">
      <h2 class="text-3xl font-bold">Featured Products</h2>
      <p class="mt-2 text-base-content/60">
        Discover some of our popular products.
      </p>
    </div>

    <div class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      <ProductCard
        v-for="product in products"
        :key="product.id"
        :product="product"
      />
    </div>
  </section>
</template>