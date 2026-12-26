
<script setup lang="ts">
const businesses = [
  {
    number: '01',
    title: 'Mudi Dokan',
    subtitle: 'Everyday Essentials',
    description: 'Everything your home needs, from daily groceries to essential household products.',
    image: '/images/Hero.png',
    link: '/mudi-dokan',
    theme: 'from-amber-950/80 via-amber-900/30 to-transparent',
    accent: 'bg-amber-100 text-amber-900',
  },
  {
    number: '02',
    title: 'Poultry & Chicken',
    subtitle: 'Fresh Poultry Products',
    description: 'Explore our poultry and chicken products for your everyday needs.',
    image: '/images/Hero.png',
    link: '/poultry',
    theme: 'from-emerald-950/80 via-emerald-900/30 to-transparent',
    accent: 'bg-emerald-100 text-emerald-900',
  },
  {
    number: '03',
    title: 'Fashion & Electronics',
    subtitle: 'Style Meets Technology',
    description: 'Discover dresses, shoes and electronics for your lifestyle.',
    image: '/images/Hero.png',
    link: '/fashion-electronics',
    theme: 'from-slate-950/80 via-slate-900/30 to-transparent',
    accent: 'bg-sky-100 text-sky-900',
  },
]
</script>
<template>
  <section class="mx-auto max-w-[1400px] px-4 py-16 sm:px-6 lg:px-8">
    <div class="mb-9 flex flex-col items-center text-center">
      <span class="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-emerald-700">
        Explore Jamal Store
      </span>
      <h2 class="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
        Everything You Need, <span class="text-emerald-700">In One Place.</span>
      </h2>
      <p class="mt-3 max-w-2xl text-sm leading-6 text-gray-500 sm:text-base">
        From everyday essentials to lifestyle products, explore all three divisions of Jamal Store.
      </p>
    </div>
    <div class="grid grid-cols-1 gap-5 md:grid-cols-3">
      <article
        v-for="business in businesses"
        :key="business.number"
        class="group relative isolate min-h-[390px] overflow-hidden rounded-2xl bg-gray-200 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
      >
        <img
          :src="business.image"
          :alt="business.title"
          class="absolute inset-0 -z-20 h-full w-full object-cover transition duration-700 group-hover:scale-110"
        />
        <div class="absolute inset-0 -z-10 bg-gradient-to-t" :class="business.theme"></div>
        <div class="absolute left-5 top-5">
          <span class="rounded-full bg-white/90 px-3 py-1.5 text-xs font-bold text-gray-800 backdrop-blur">
            {{ business.number }}
          </span>
        </div>
        <div class="absolute inset-x-0 bottom-0 p-6 text-white sm:p-7">
          <span class="inline-block rounded-full px-3 py-1 text-[11px] font-bold" :class="business.accent">
            {{ business.subtitle }}
          </span>
          <h3 class="mt-3 text-2xl font-extrabold sm:text-3xl">
            {{ business.title }}
          </h3>
          <p class="mt-2 max-w-sm text-sm leading-6 text-white/85">
            {{ business.description }}
          </p>
          <RouterLink
            :to="business.link"
            class="mt-5 inline-flex items-center gap-2 text-sm font-bold text-white transition group-hover:gap-3"
          >
            Explore Division
            <span aria-hidden="true">→</span>
          </RouterLink>
        </div>
      </article>
    </div>
  </section>
</template>