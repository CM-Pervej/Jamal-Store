<script setup lang="ts">
  import { ref } from 'vue'
  const active = ref(0)
  // const hero = '/images/Hero.png'
  const businesses = [
    ['Mudi Dokan', 'Everyday Essentials', 'Everything your home needs, from daily groceries to essential household products.', '/mudi-dokan', '/images/businesses/JS.png'],
    ['Poultry & Chicken', 'Fresh Poultry Products', 'Explore fresh chicken, duck, eggs and other poultry products.', '/poultry', '/images/businesses/poultry.jpg'],
    ['Fashion & Clothing', 'Style for Everyone', 'Discover clothing, dresses, shoes, bags and fashion accessories.', '/fashion-electronics', '/images/businesses/fashion.jpg'],
    ['Electronics & Gadgets', 'Technology & Innovation', 'Explore electronic devices, mobile accessories, gadgets and appliances.', '/products', '/images/businesses/electronics.jpg'],
    ['Home & Furniture', 'Make Yourself at Home', 'Find furniture, kitchenware, home decor, lighting and home accessories.', '/products', '/images/businesses/furniture.jpg'],
    ['Beauty & Personal Care', 'Your Everyday Care', 'Discover skincare, haircare, cosmetics, grooming and personal care products.', '/products', '/images/businesses/beauty.jpg'],
    ['Sports & Fitness', 'Active Lifestyle', 'Explore sports equipment, fitness accessories and outdoor gear.', '/products', '/images/businesses/sports.jpg'],
    ['Baby & Kids', 'For Little Ones', 'Discover baby essentials, kids clothing, toys and learning materials.', '/products', '/images/businesses/baby.jpg'],
    ['Books & Stationery', 'Learn & Create', 'Find books, notebooks, office supplies and educational materials.', '/products', '/images/businesses/books.jpg'],
    ['Agriculture & Garden', 'Grow Something Great', 'Explore gardening tools, seeds, farming supplies and agricultural essentials.', '/products', '/images/businesses/garden.jpg'],
  ].map(([title, subtitle, description, link, hero], i) => ({
    number: String(i + 1).padStart(2, '0'),
    title: title!,
    subtitle: subtitle!,
    description: description!,
    link: link!,
    image: hero,
  }))
</script>

<template>
  <section class="relative mx-auto max-w-7xl overflow-hidden px-4 py-20 sm:px-6 lg:px-8 bg-white">
    <!-- Background decoration -->
    <div class="relative z-10">
      <div class="mb-12 text-center">
        <span class="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-emerald-700">
          <span class="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span> Discover Jamal Store
        </span>

        <h2 class="text-3xl font-extrabold tracking-tight text-emerald-950 sm:text-5xl">
          Explore Our <span class="bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">Collections</span>
        </h2>

        <p class="mx-auto mt-4 max-w-xl text-sm leading-7 text-gray-500 sm:text-base">
          From everyday essentials to lifestyle and technology, discover something for every part of your life.
        </p>
      </div>

      <div class="grid gap-8 lg:grid-cols-[1.1fr_1fr]">
        <!-- Collection navigation -->
        <ul class="grid content-between gap-2 sm:grid-flow-col sm:grid-cols-2 sm:grid-rows-5">
          <li v-for="(business, i) in businesses" :key="business.number">
            <RouterLink
              :to="business.link"
              class="collection-link group relative flex h-full items-center gap-3 overflow-hidden border border-gray-200 px-3 py-4 outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
              :class="active === i ? 'active-link' : ''"
              @mouseenter="active = i"
              @focus="active = i"
            >
              <span class="active-fill absolute inset-0 origin-left bg-emerald-800" :class="active === i ? 'scale-x-100' : 'scale-x-0'" aria-hidden="true"></span>
              <span class="relative text-xs font-bold text-gray-400 transition-colors duration-300" :class="active === i && 'lg:text-amber-300'">{{ business.number }}</span>
              <span class="relative flex-1 font-bold text-gray-900 transition-all duration-300 group-hover:translate-x-1" :class="active === i && 'lg:translate-x-2 lg:text-white'">{{ business.title }}</span>
              <span class="relative text-gray-400 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" :class="active === i && 'lg:rotate-45 lg:text-amber-300'" aria-hidden="true">↗</span>
            </RouterLink>
          </li>
        </ul>

        <!-- Animated preview -->
        <div class="preview-shell relative hidden min-h-[440px] rounded-3xl p-[2px] lg:block">
          <div class="preview-inner relative min-h-[436px] overflow-hidden rounded-[22px] bg-emerald-950">
            <!-- Floating glow effects -->
            <div class="floating-glow glow-one"></div>
            <div class="floating-glow glow-two"></div>

            <div v-for="(business, i) in businesses" :key="business.number" class="absolute inset-0 transition-all duration-700" :class="active === i ? 'visible z-[1] opacity-100' : 'invisible z-0 opacity-0'">
              <img 
                :src="business.image" alt="" 
                class="preview-image h-full min-h-[436px] w-full object-cover" 
                :class="active === i ? 'image-active' : 'image-inactive'"/>

              <div class="absolute inset-0 bg-gradient-to-t from-emerald-950 via-emerald-950/55 to-transparent"></div>

              <!-- Moving light effect -->
              <div class="preview-sweep"></div>
              <div class="absolute inset-x-0 bottom-0 z-30 p-8 text-white transition-all duration-700" :class="active === i ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'">
                <p class="text-xs font-bold uppercase tracking-[0.2em] text-amber-300">{{ business.subtitle }}</p>
                <h3 class="mt-2 text-3xl font-extrabold">{{ business.title }}</h3>
                <p class="mt-2 max-w-md text-sm leading-6 text-white/85">{{ business.description }}</p>
                <RouterLink :to="business.link" class="explore-button mt-5 inline-flex items-center gap-3 rounded-full bg-amber-400 px-6 py-3 text-sm font-bold text-emerald-950 transition-all duration-300 hover:bg-white hover:shadow-[0_0_25px_rgba(255,255,255,0.35)]">
                  Explore Collection <span class="transition-transform duration-300 group-hover:translate-x-1">→</span>
                </RouterLink>
              </div>
            </div>

            <!-- Preview indicators -->
            <div class="absolute right-7 top-7 z-30 flex items-center gap-2 rounded-full border border-white/20 bg-black/20 px-3 py-2 backdrop-blur-md">
              <span class="h-2 w-2 animate-pulse rounded-full bg-amber-400"></span>
              <span class="text-[10px] font-bold uppercase tracking-widest text-white">Featured Collection</span>
            </div>

            <div class="absolute bottom-5 right-7 z-30 flex gap-1.5">
              <span 
                v-for="(business, i) in businesses" :key="business.number" 
                class="h-1 rounded-full transition-all duration-500" 
                :class="active === i ? 'w-7 bg-amber-400' : 'w-2 bg-white/40'">
              </span>
            </div>
          </div>
        </div>
      </div>
      
      <div class="mt-12 text-center">
        <RouterLink to="/products" class="all-products-button inline-flex items-center gap-3 rounded-full bg-emerald-800 px-7 py-3.5 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-emerald-950 hover:shadow-xl">
          Explore All Products <span>→</span>
        </RouterLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
  .preview-shell{
    isolation:isolate; box-shadow:0 15px 60px rgba(6,78,59,.16),0 0 35px rgba(16,185,129,.12);
  }
  .preview-shell::before{
    content:""; position:absolute; inset:-2px; z-index:-1; border-radius:inherit; 
    background:conic-gradient(from var(--angle,0deg),transparent 0deg,transparent 240deg,#10b981 285deg,#fbbf24 315deg,#10b981 345deg,transparent 360deg); 
    animation:border-run 5s linear infinite;
  }
  .preview-inner{
    isolation:isolate;
  }
  @keyframes border-run{
    to{--angle:360deg}
  }
  @property --angle{
    syntax:"<angle>";
    initial-value:0deg;
    inherits:false;
  }
  .floating-glow{
    position:absolute; z-index:10; width:180px; height:180px; border-radius:50%; filter:blur(65px); pointer-events:none; opacity:.35; 
    animation:float-glow 8s ease-in-out infinite alternate;
  }
  .glow-one{
    top:10%; left:10%; background:#10b981;
  }
  .glow-two{
    right:5%; bottom:10%; background:#f59e0b; animation-delay:-4s;
  }
  @keyframes float-glow{
    0%{transform:translate(0,0) scale(.9)}
    50%{transform:translate(35px,-25px) scale(1.2)}
    100%{transform:translate(-20px,30px) scale(1)}
  }
  .preview-image{
    transition:transform 1.5s cubic-bezier(.2,.7,.2,1),filter 1s ease;
  }
  .image-active{
    transform:scale(1); filter:brightness(1);
  }
  .image-inactive{
    transform:scale(1.12); filter:brightness(.7);
  }
  .preview-sweep{
    position:absolute; z-index:20; inset:0; pointer-events:none; 
    background:linear-gradient(110deg,transparent 35%,rgba(255,255,255,.12) 48%,rgba(255,255,255,.02) 52%,transparent 65%); 
    transform:translateX(-120%); animation:light-sweep 7s ease-in-out infinite;
  }
  @keyframes light-sweep{
    0%,55%{transform:translateX(-120%)}
    85%,100%{transform:translateX(120%)}
  }
  .collection-link{
    transition:background-color .3s ease,border-color .3s ease;
  }
  .active-fill{
    transition:transform .4s cubic-bezier(.22,1,.36,1);
  }
  .active-link{
    border-color:#047857;
  }
  .explore-button{
    box-shadow:0 5px 20px rgba(251,191,36,.15);
  }
  .all-products-button:hover{
    box-shadow:0 12px 28px rgba(6,78,59,.2);
  }
  @media(prefers-reduced-motion:reduce){
    .preview-shell::before,.floating-glow,.preview-sweep{
      animation:none!important;
    }
    .preview-image,.collection-link,.active-fill{
      transition:none!important;
    }
  }
</style>