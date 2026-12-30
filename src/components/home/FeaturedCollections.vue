<script setup lang="ts">
  const collections = [
    {
      id: 1,
      title: 'Daily Grocery Essentials',
      subtitle: 'Everything for your kitchen',
      category: 'Mudi Dokan',
      image: '/images/Hero.png',
      link: '/mudi-dokan',
      theme: 'from-amber-950/80 to-transparent',
    },
    {
      id: 2,
      title: 'Fresh Poultry Selection',
      subtitle: 'Explore chicken and poultry',
      category: 'Poultry & Chicken',
      image: '/images/Hero.png',
      link: '/poultry',
      theme: 'from-emerald-950/80 to-transparent',
    },
    {
      id: 3,
      title: 'Everyday Fashion',
      subtitle: 'Find your everyday style',
      category: 'Dresses & Shoes',
      image: '/images/Hero.png',
      link: '/fashion-electronics',
      theme: 'from-rose-950/80 to-transparent',
    },
    {
      id: 4,
      title: 'Smart Living',
      subtitle: 'Discover useful electronics',
      category: 'Electronics',
      image: '/images/Hero.png',
      link: '/fashion-electronics',
      theme: 'from-slate-950/80 to-transparent',
    },
  ]
</script>

<template>
  <section class="mx-auto max-w-[1400px] px-4 py-16 sm:px-6 lg:px-8 bg-white">
    <div class="mb-9 text-center">
      <span class="text-xs font-bold uppercase tracking-[0.2em] text-emerald-700">Explore More</span>
      <h2 class="mt-2 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">Collections Made for You</h2>
      <p class="mx-auto mt-3 max-w-xl text-sm leading-6 text-gray-500 sm:text-base">Discover carefully organized collections from groceries and poultry to fashion and electronics.</p>
    </div>

    <div class="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
      <RouterLink
        v-for="collection in collections"
        :key="collection.id"
        :to="collection.link"
        class="group relative isolate flex min-h-[340px] flex-col justify-end overflow-hidden rounded-2xl bg-gray-200 p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
      >
        <img
          :src="collection.image"
          :alt="collection.title"
          loading="lazy"
          class="absolute inset-0 -z-20 h-full w-full object-cover transition duration-700 group-hover:scale-110"
        />

        <div class="absolute inset-0 -z-10 bg-gradient-to-t" :class="collection.theme"></div>
        <span class="mb-3 w-fit rounded-full bg-white/90 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wide text-gray-800 backdrop-blur"> {{ collection.category }} </span>
        <h3 class="text-xl font-extrabold text-white sm:text-2xl"> {{ collection.title }} </h3>
        <p class="mt-2 text-sm text-white/80">{{ collection.subtitle }}</p>
        
        <span class="mt-5 inline-flex items-center gap-2 text-sm font-bold text-white transition group-hover:gap-3">
          Explore Collection <span aria-hidden="true">→</span>
        </span>
      </RouterLink>
    </div>
  </section>
</template>