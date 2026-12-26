
<script setup lang="ts">
const reviews = [
  {
    id: 1,
    name: 'Customer Name',
    location: 'Khulna',
    division: 'Mudi Dokan',
    review: 'Replace this with genuine feedback from a grocery customer.',
    rating: 5,
    initials: 'CN',
  },
  {
    id: 2,
    name: 'Customer Name',
    location: 'Dacope',
    division: 'Poultry & Chicken',
    review: 'Replace this with genuine feedback from a poultry customer.',
    rating: 5,
    initials: 'CN',
  },
  {
    id: 3,
    name: 'Customer Name',
    location: 'Khulna',
    division: 'Fashion & Electronics',
    review: 'Replace this with genuine feedback from a fashion or electronics customer.',
    rating: 5,
    initials: 'CN',
  },
]
</script>
<template>
  <section class="bg-[#f7faf6] py-16 sm:py-20">
    <div class="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
      <div class="mb-10 text-center">
        <span class="text-xs font-bold uppercase tracking-[0.2em] text-emerald-700">
          Customer Experiences
        </span>
        <h2 class="mt-2 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
          What Our Customers Say
        </h2>
        <p class="mx-auto mt-3 max-w-xl text-sm leading-6 text-gray-500 sm:text-base">
          We value every customer and every experience shared with Jamal Store.
        </p>
      </div>
      <div class="grid grid-cols-1 gap-5 md:grid-cols-3">
        <article
          v-for="review in reviews"
          :key="review.id"
          class="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
        >
          <div class="flex items-center justify-between">
            <div class="flex gap-1" aria-label="5 star rating">
              <span v-for="star in review.rating" :key="star" class="text-lg text-amber-400">★</span>
            </div>
            <span class="rounded-full bg-emerald-50 px-3 py-1 text-[10px] font-bold text-emerald-800">
              {{ review.division }}
            </span>
          </div>
          <blockquote class="mt-5 text-sm leading-7 text-gray-600">
            “{{ review.review }}”
          </blockquote>
          <div class="mt-7 flex items-center gap-3 border-t border-gray-100 pt-5">
            <div class="flex size-11 items-center justify-center rounded-full bg-emerald-100 text-sm font-extrabold text-emerald-800">
              {{ review.initials }}
            </div>
            <div>
              <h3 class="text-sm font-bold text-gray-900">{{ review.name }}</h3>
              <p class="mt-0.5 text-xs text-gray-500">{{ review.location }}</p>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
