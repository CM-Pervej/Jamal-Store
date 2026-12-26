<script setup lang="ts">
import { ref } from 'vue'

defineProps<{
  product: {
    id: number
    name: string
    category: string
    price: number
    image: string
    description: string
  }
}>()

const showDetails = ref(false)
</script>

<template>
  <div class="card bg-base-100 shadow-md">
    <figure>
      <img
        :src="product.image"
        :alt="product.name"
        class="h-48 w-full object-cover"
      />
    </figure>

    <div class="card-body">
      <span class="badge badge-primary">{{ product.category }}</span>
      <h3 class="card-title">{{ product.name }}</h3>
      <p>{{ product.description }}</p>

      <div class="card-actions justify-between items-center mt-3">
        <span class="text-lg font-bold">৳{{ product.price }}</span>

        <button class="btn btn-primary btn-sm" @click="showDetails = true">
          View Details
        </button>
      </div>
    </div>
  </div>

  <dialog class="modal" :class="{ 'modal-open': showDetails }">
    <div class="modal-box">
      <img
        :src="product.image"
        :alt="product.name"
        class="w-full h-52 object-cover rounded-lg"
      />

      <h3 class="text-xl font-bold mt-4">{{ product.name }}</h3>
      <p class="text-base-content/60 mt-2">{{ product.category }}</p>
      <p class="py-4">{{ product.description }}</p>
      <p class="text-lg font-bold">৳{{ product.price }}</p>

      <div class="modal-action">
        <button class="btn" @click="showDetails = false">
          Close
        </button>
      </div>
    </div>

    <div class="modal-backdrop" @click="showDetails = false"></div>
  </dialog>
</template>