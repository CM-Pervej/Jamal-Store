
<template>
  <footer class="bg-emerald-950 text-white">
    <div class="mx-auto max-w-[1400px] px-4 pb-10 pt-14 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-8">
        <!-- Brand -->
        <div class="lg:col-span-2">
          <RouterLink to="/" class="inline-flex items-center gap-2">
            <span class="flex size-11 items-center justify-center rounded-xl bg-amber-300 text-xl font-black text-emerald-950">J</span>
            <span class="text-2xl font-extrabold tracking-tight">Jamal<span class="text-amber-300">Store</span></span>
          </RouterLink>
          <p class="mt-5 max-w-sm text-sm leading-7 text-emerald-100/70">
            Your everyday destination for groceries, poultry, fashion, shoes and electronics. Everything you need, in one place.
          </p>
          <div class="mt-6 flex gap-3">
            <a href="#" aria-label="Facebook" class="flex size-10 items-center justify-center rounded-full border border-white/15 text-sm font-bold transition hover:border-amber-300 hover:bg-amber-300 hover:text-emerald-950">f</a>
            <a href="#" aria-label="Instagram" class="flex size-10 items-center justify-center rounded-full border border-white/15 text-sm font-bold transition hover:border-amber-300 hover:bg-amber-300 hover:text-emerald-950">ig</a>
            <a href="#" aria-label="YouTube" class="flex size-10 items-center justify-center rounded-full border border-white/15 text-sm font-bold transition hover:border-amber-300 hover:bg-amber-300 hover:text-emerald-950">▶</a>
          </div>
        </div>
        <!-- Mudi Dokan -->
        <div>
          <h3 class="text-sm font-extrabold text-amber-300">Mudi Dokan</h3>
          <ul class="mt-5 space-y-3 text-sm text-emerald-100/70">
            <li><RouterLink to="/mudi-dokan" class="transition hover:text-white">All Groceries</RouterLink></li>
            <li><RouterLink to="/mudi-dokan" class="transition hover:text-white">Rice & Grains</RouterLink></li>
            <li><RouterLink to="/mudi-dokan" class="transition hover:text-white">Oil & Spices</RouterLink></li>
            <li><RouterLink to="/mudi-dokan" class="transition hover:text-white">Household Essentials</RouterLink></li>
          </ul>
        </div>
        <!-- Poultry -->
        <div>
          <h3 class="text-sm font-extrabold text-amber-300">Poultry & Chicken</h3>
          <ul class="mt-5 space-y-3 text-sm text-emerald-100/70">
            <li><RouterLink to="/poultry" class="transition hover:text-white">All Poultry Products</RouterLink></li>
            <li><RouterLink to="/poultry" class="transition hover:text-white">Fresh Chicken</RouterLink></li>
            <li><RouterLink to="/poultry" class="transition hover:text-white">Eggs</RouterLink></li>
            <li><RouterLink to="/poultry" class="transition hover:text-white">Other Products</RouterLink></li>
          </ul>
        </div>
        <!-- Lifestyle -->
        <div>
          <h3 class="text-sm font-extrabold text-amber-300">Fashion & Electronics</h3>
          <ul class="mt-5 space-y-3 text-sm text-emerald-100/70">
            <li><RouterLink to="/fashion-electronics" class="transition hover:text-white">Dresses</RouterLink></li>
            <li><RouterLink to="/fashion-electronics" class="transition hover:text-white">Shoes</RouterLink></li>
            <li><RouterLink to="/fashion-electronics" class="transition hover:text-white">Electronics</RouterLink></li>
            <li><RouterLink to="/fashion-electronics" class="transition hover:text-white">All Products</RouterLink></li>
          </ul>
        </div>
      </div>
      <div class="mt-12 grid gap-8 border-t border-white/10 pt-8 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <h3 class="text-sm font-bold text-white">Customer Support</h3>
          <ul class="mt-4 space-y-3 text-sm text-emerald-100/70">
            <li><RouterLink to="/contact" class="hover:text-white">Contact Us</RouterLink></li>
            <li><RouterLink to="/delivery-information" class="hover:text-white">Delivery Information</RouterLink></li>
            <li><RouterLink to="/return-policy" class="hover:text-white">Return & Refund Policy</RouterLink></li>
            <li><RouterLink to="/faq" class="hover:text-white">Frequently Asked Questions</RouterLink></li>
          </ul>
        </div>
        <div>
          <h3 class="text-sm font-bold text-white">About Jamal Store</h3>
          <ul class="mt-4 space-y-3 text-sm text-emerald-100/70">
            <li><RouterLink to="/about" class="hover:text-white">About Us</RouterLink></li>
            <li><RouterLink to="/privacy-policy" class="hover:text-white">Privacy Policy</RouterLink></li>
            <li><RouterLink to="/terms" class="hover:text-white">Terms & Conditions</RouterLink></li>
          </ul>
        </div>
        <div>
          <h3 class="text-sm font-bold text-white">Get in Touch</h3>
          <ul class="mt-4 space-y-3 text-sm text-emerald-100/70">
            <li>Location: Gunari, Dacope, Khulna</li>
            <li>Email: [Your store email]</li>
            <li>Phone: [Your store phone]</li>
          </ul>
        </div>
      </div>
      <div class="mt-10 flex flex-col gap-4 border-t border-white/10 pt-6 text-center text-xs text-emerald-100/50 sm:flex-row sm:items-center sm:justify-between sm:text-left">
        <p>© {{ new Date().getFullYear() }} Jamal Store. All rights reserved.</p>
        <p>Made with care for our customers.</p>
      </div>
    </div>
  </footer>
</template>
