<script setup lang="ts">
  const benefits = [
    {
      title: 'Free Delivery',
      description: 'On orders over ৳1,000',
      icon: 'M3 7h11v10H3z M14 10h4l3 3v4h-7z M7 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4z M17 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',
    },
    {
      title: 'Secure Payment',
      description: 'Safe & trusted checkout',
      icon: 'M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11z M9 12l2 2 4-4',
    },
    {
      title: 'Easy Returns',
      description: 'Hassle-free return policy',
      icon: 'M3 12a9 9 0 1 0 3-6.7L3 8 M3 3v5h5',
    },
    {
      title: 'Customer Support',
      description: 'Here when you need us',
      icon: 'M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5z',
    },
  ]
</script>

<template>
  <section class="relative z-10 mx-auto -mt-1 w-full max-w-[1400px] px-4 py-8 sm:px-6 lg:px-8 bg-white">
    <div class="grid grid-cols-1 gap-4 md:grid-cols-4 md:gap-6 md:p-7">
      <div v-for="benefit in benefits" :key="benefit.title" class="flex items-center gap-3 rounded-2xl border border-emerald-100 bg-white p-5 shadow-sm">
        <div class="flex size-12 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-800">
          <svg class="size-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path :d="benefit.icon" />
          </svg>
        </div>
        
        <div>
          <h3 class="text-sm font-bold text-gray-900 sm:text-base">{{ benefit.title }}</h3>
          <p class="mt-1 text-xs text-gray-500 sm:text-sm">{{ benefit.description }}</p>
        </div>
      </div>
    </div>
  </section>
</template>