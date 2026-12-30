<script setup lang="ts">
  import { computed, ref } from "vue";

  const base = {
    badge: "Welcome to Jamal Store",
    title: "Smart Shopping",
    highlight: "Better Living",
    description:
      "Discover amazing products at the best prices. Shop smart, save more!",
    button: "Shop Now",
    // Use a transparent PNG/WebP cut-out so the background shows around her
    image: "/images/Hero.png",
  };

  // Replace slides 2 and 3 with your own content
  const slides = [base, { ...base }, { ...base }];
  const current = ref(0);
  const slide = computed(() => slides[current.value]!);
  const go = (step: number) => {
    current.value = (current.value + step + slides.length) % slides.length;
  };

  const benefits = [
    {
      title: "Free Delivery",
      sub: "On ৳1,000+",
      icon: "M2 5h11v11H2zM13 9h4l4 4v3h-8M7 18a2 2 0 1 1-4 0 2 2 0 0 1 4 0M19 18a2 2 0 1 1-4 0 2 2 0 0 1 4 0",
    },
    {
      title: "Secure",
      sub: "Payment",
      icon: "M12 2l8 3v6c0 5-3.5 9-8 11-4.500-2-8-6-8-11V5zM8 12l3 3 5-6",
    },
    {
      title: "Easy Return",
      sub: "& Refund",
      icon: "M20 11a8 8 0 0 0-14-5L3 9M3 3v6h6M4 13a8 8 0 0 0 14 5l3-3M21 21v-6h-6",
    },
  ];
</script>

<template>
  <section class="relative isolate overflow-hidden bg-gradient-to-r from-[#fbfcf5] via-[#f3f8e9] to-[#e9f2da]">
    <!-- Curved background -->
    <svg class="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[50%] w-full lg:h-full" viewBox="0 0 1672 650" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="hero-green" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stop-color="#8fbc6a" />
          <stop offset="0.45" stop-color="#3f8f46" />
          <stop offset="1" stop-color="#075535" />
        </linearGradient>

        <filter id="hero-blur" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
      </defs>

      <path fill="#dcebc8" d="M1130 0C1020 80 960 230 850 380C760 500 630 530 540 650H1672V0Z" />
      <path fill="url(#hero-green)" d="M1490 0C1390 70 1340 180 1230 260C1100 355 1030 470 920 545C850 590 790 600 740 650H1672V0Z" />
      <path fill="#e8f1da" d="M1672 250C1580 290 1540 390 1575 480C1600 550 1640 580 1672 590Z" />

      <!-- Soft leaves on the right edge -->
      <g fill="#5f9a45" opacity="0.55" filter="url(#hero-blur)">
        <ellipse cx="1650" cy="390" rx="55" ry="18" transform="rotate(-40 1650 390)" />
        <ellipse cx="1630" cy="450" rx="60" ry="19" transform="rotate(20 1630 450)" />
        <ellipse cx="1665" cy="515" rx="55" ry="17" transform="rotate(-25 1665 515)" />
      </g>
    </svg>

    <div class="mx-auto grid max-w-[1672px] px-6 lg:min-h-[650px] lg:grid-cols-2 lg:px-[5%]">
      <!-- Content -->
      <div class="relative z-10 self-center py-12">
        <span class="inline-flex items-center gap-2 rounded-full bg-[#0b5a36] px-5 py-2.5 text-base font-bold text-white">
          🎉 {{ slide.badge }}
        </span>

        <h1 class="mt-6 text-[clamp(2.75rem,5vw,5.5rem)] font-extrabold leading-[1.05] tracking-tight text-[#063d27]">
          <span class="block">{{ slide.title }}</span>
          <span class="relative inline-block text-[#ff7a0a]">
            {{ slide.highlight }}
            <svg class="absolute -bottom-1 right-0 h-3 w-2/5" viewBox="0 0 200 12" preserveAspectRatio="none" aria-hidden="true">
              <path d="M3 9Q95 0 197 7" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" />
            </svg>
          </span>
        </h1>

        <p class="mt-6 max-w-xl text-lg leading-snug text-gray-600 lg:text-2xl">
          {{ slide.description }}
        </p>

        <ul class="mt-8 flex flex-wrap gap-y-4 sm:divide-x sm:divide-gray-300">
          <li v-for="item in benefits" :key="item.title" class="flex items-center gap-3 pr-6 sm:px-6 sm:first:pl-0">
            <svg class="h-11 w-11 text-[#0b6b3f]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path :d="item.icon" />
            </svg>

            <span class="text-base leading-tight text-gray-700">
              <strong class="block">{{ item.title }}</strong>{{ item.sub }}
            </span>
          </li>
        </ul>

        <RouterLink 
          to="/products" 
          class="mt-9 inline-flex items-center gap-6 rounded-full bg-[#0b5a36] px-9 py-4 text-xl font-bold text-white shadow-lg transition hover:bg-[#063d27] focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-amber-400">
            {{ slide.button }} <span aria-hidden="true">→</span>
        </RouterLink>
      </div>

      <!-- Image -->
      <div class="relative flex min-h-[420px] items-end justify-center">
        <!-- Burst strokes -->
        <svg class="absolute left-[2%] top-[13%] h-24 w-20 text-[#168244]" viewBox="0 0 80 96" aria-hidden="true">
          <path d="M45 8L62 45M15 40L47 62M8 77L40 82" fill="none" stroke="currentColor" stroke-width="9" stroke-linecap="round" />
        </svg>

        <img 
          :src="slide.image" 
          alt="Smiling customer holding Jamal Store shopping bags" 
          class="relative z-10 h-[420px] w-full object-contain object-bottom lg:absolute lg:inset-x-0 lg:bottom-0 lg:h-[97%]" />

        <!-- Best Choice seal -->
        <div class="absolute right-0 top-[9%] z-20 grid h-32 w-32 place-items-center lg:h-44 lg:w-44">
          <svg class="absolute inset-0 h-full w-full drop-shadow-lg" viewBox="0 0 110 110" aria-hidden="true">
            <circle cx="55" cy="55" r="48" fill="#ffc21c" stroke="#ffc21c" stroke-width="10" stroke-linecap="round"
              stroke-dasharray="0.1 12.466" />
          </svg>

          <p class="relative text-center font-extrabold leading-none text-[#063d27]">
            <span class="block text-3xl">♛</span>
            <span class="block text-xl lg:text-3xl">Best<br />Choice</span>
            <span class="block text-sm">★★★</span>
          </p>
        </div>
      </div>
    </div>

    <!-- Dots -->
    <div class="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 gap-3 rounded-full bg-white/80 px-3 py-2.5">
      <button 
        v-for="(_, i) in slides" 
        :key="i" type="button" class="h-4 w-4 rounded-full" 
        :class="i === current ? 'bg-[#0b6b3f]' : 'bg-gray-300'" :aria-label="`Show slide ${i + 1}`" 
        @click="current = i" />
    </div>

    <!-- Arrows -->
    <!-- <div class="absolute bottom-4 right-5 z-20 flex gap-5">
      <button type="button" class="h-11 w-11 rounded-full bg-white text-2xl text-gray-700 shadow" aria-label="Previous slide" @click="go(-1)"> ‹ </button>
      <button type="button" class="h-11 w-11 rounded-full bg-white text-2xl text-gray-700 shadow" aria-label="Next slide" @click="go(1)"> › </button>
    </div> -->
  </section>
</template>