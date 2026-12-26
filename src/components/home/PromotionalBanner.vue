
<template>
  <section class="mx-auto max-w-[1400px] px-4 py-10 sm:px-6 lg:px-8">
    <div class="relative isolate overflow-hidden rounded-3xl bg-emerald-950 px-6 py-10 sm:px-10 lg:px-14 lg:py-14">
      <div class="absolute -right-20 -top-28 -z-10 size-96 rounded-full bg-emerald-700/40 blur-3xl"></div>
      <div class="absolute -bottom-32 left-1/3 -z-10 size-80 rounded-full bg-amber-400/20 blur-3xl"></div>
      <div class="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div class="max-w-xl">
          <span class="inline-flex rounded-full border border-amber-300/30 bg-amber-300/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-amber-200">
            Special offers at Jamal Store
          </span>
          <h2 class="mt-5 text-3xl font-black leading-tight text-white sm:text-4xl lg:text-5xl">
            More Choices.
            <span class="text-amber-300">More Savings.</span>
          </h2>
          <p class="mt-4 max-w-lg text-sm leading-7 text-emerald-100/80 sm:text-base">
            Discover exciting deals on everyday groceries, poultry products, fashion and electronics—all in one place.
          </p>
          <RouterLink
            to="/offers"
            class="mt-7 inline-flex items-center gap-3 rounded-xl bg-amber-300 px-6 py-3.5 text-sm font-extrabold text-emerald-950 transition hover:bg-amber-200"
          >
            Explore All Offers
            <span aria-hidden="true">→</span>
          </RouterLink>
        </div>
        <div class="grid grid-cols-2 gap-3 sm:gap-4">
          <RouterLink to="/mudi-dokan" class="group rounded-2xl border border-white/10 bg-white/10 p-5 backdrop-blur transition hover:bg-white/15">
            <span class="text-3xl">🛒</span>
            <h3 class="mt-4 text-base font-bold text-white">Grocery Deals</h3>
            <p class="mt-1 text-xs leading-5 text-emerald-100/70">Everyday essentials</p>
            <span class="mt-4 inline-block text-xs font-bold text-amber-300 group-hover:translate-x-1 transition">Shop now →</span>
          </RouterLink>
          <RouterLink to="/poultry" class="group rounded-2xl border border-white/10 bg-white/10 p-5 backdrop-blur transition hover:bg-white/15">
            <span class="text-3xl">🐔</span>
            <h3 class="mt-4 text-base font-bold text-white">Poultry Deals</h3>
            <p class="mt-1 text-xs leading-5 text-emerald-100/70">Fresh poultry products</p>
            <span class="mt-4 inline-block text-xs font-bold text-amber-300 group-hover:translate-x-1 transition">Shop now →</span>
          </RouterLink>
          <RouterLink to="/fashion-electronics" class="group col-span-2 rounded-2xl border border-white/10 bg-white/10 p-5 backdrop-blur transition hover:bg-white/15">
            <div class="flex items-center justify-between gap-4">
              <div>
                <span class="text-3xl">👟</span>
                <h3 class="mt-3 text-base font-bold text-white">Fashion & Electronics Deals</h3>
                <p class="mt-1 text-xs leading-5 text-emerald-100/70">Style, comfort and technology</p>
              </div>
              <span class="text-3xl text-amber-300 transition group-hover:translate-x-1">→</span>
            </div>
          </RouterLink>
        </div>
      </div>
      <div class="pointer-events-none absolute -right-10 top-1/2 hidden size-48 -translate-y-1/2 rounded-full border border-white/5 lg:block"></div>
    </div>
  </section>
</template>
