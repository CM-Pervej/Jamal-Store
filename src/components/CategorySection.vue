<script setup lang="ts">
    import { categories } from '../data/categories'
</script>

<template>
  <section class="py-16 px-4 md:px-8">
    <div class="text-center mb-10">
      <h2 class="text-3xl font-bold">Explore Our Categories</h2>
      <p class="text-base-content/60 mt-2">
        Discover different product collections at Jamal Store.
      </p>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      <div
        v-for="category in categories"
        :key="category.id"
        class="card bg-base-100 shadow-md hover:shadow-xl transition-shadow"
      >
        <figure>
          <img
            :src="category.image"
            :alt="category.name"
            class="w-full h-48 object-cover"
          />
        </figure>

        <div class="card-body">
          <h3 class="card-title">{{ category.name }}</h3>
          <p class="text-base-content/60">
            {{ category.description }}
          </p>
          <div class="card-actions justify-end mt-3">
            <button class="btn btn-primary btn-sm">
              Explore
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>