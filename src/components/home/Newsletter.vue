
<script setup lang="ts">
import { ref } from 'vue'
const email = ref('')
const message = ref('')
const subscribe = () => {
  if (!email.value.trim()) {
    message.value = 'Please enter your email address.'
    return
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
    message.value = 'Please enter a valid email address.'
    return
  }
  message.value = 'Subscription will be available soon. Stay connected!'
  email.value = ''
}
</script>
<template>
  <section class="px-4 py-16 sm:px-6 lg:px-8">
    <div class="relative mx-auto max-w-[1400px] overflow-hidden rounded-3xl bg-emerald-950 px-6 py-12 sm:px-10 lg:px-16">
      <div class="absolute -right-24 -top-28 size-80 rounded-full bg-emerald-700/30 blur-3xl"></div>
      <div class="absolute -bottom-32 left-1/4 size-72 rounded-full bg-amber-400/10 blur-3xl"></div>
      <div class="relative grid items-center gap-10 lg:grid-cols-2">
        <div>
          <span class="text-xs font-bold uppercase tracking-[0.2em] text-amber-300">
            Stay Connected
          </span>
          <h2 class="mt-3 text-3xl font-extrabold leading-tight text-white sm:text-4xl">
            Get the Latest from
            <span class="text-amber-300">Jamal Store.</span>
          </h2>
          <p class="mt-4 max-w-lg text-sm leading-7 text-emerald-100/80 sm:text-base">
            Be the first to discover new products, special offers and updates from all three of our business divisions.
          </p>
          <div class="mt-6 flex flex-wrap gap-x-5 gap-y-3 text-xs font-medium text-emerald-100/90">
            <span>✓ New Arrivals</span>
            <span>✓ Special Offers</span>
            <span>✓ Store Updates</span>
          </div>
        </div>
        <div class="rounded-2xl border border-white/10 bg-white/10 p-5 backdrop-blur sm:p-7">
          <h3 class="text-lg font-bold text-white">Join Our Community</h3>
          <p class="mt-2 text-sm text-emerald-100/70">
            Enter your email to stay updated.
          </p>
          <form class="mt-5" @submit.prevent="subscribe">
            <label for="newsletter-email" class="mb-2 block text-xs font-semibold text-emerald-100">
              Email Address
            </label>
            <div class="flex flex-col gap-3 sm:flex-row">
              <input
                id="newsletter-email"
                v-model="email"
                type="email"
                placeholder="you@example.com"
                class="min-w-0 flex-1 rounded-xl border border-white/20 bg-white px-4 py-3 text-sm text-gray-900 outline-none placeholder:text-gray-400 focus:border-amber-300 focus:ring-2 focus:ring-amber-300/30"
              />
              <button
                type="submit"
                class="rounded-xl bg-amber-300 px-5 py-3 text-sm font-bold text-emerald-950 transition hover:bg-amber-200"
              >
                Subscribe
              </button>
            </div>
            <p v-if="message" aria-live="polite" class="mt-3 text-xs text-amber-200">
              {{ message }}
            </p>
            <p class="mt-4 text-[11px] leading-5 text-emerald-100/50">
              Subscription functionality will be connected when a suitable backend is available.
            </p>
          </form>
        </div>
      </div>
    </div>
  </section>
</template>
