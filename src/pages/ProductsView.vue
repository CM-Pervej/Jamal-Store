<script setup lang="ts">
  import { computed, ref } from 'vue'
  type Product = {
    id: number
    name: string
    category: string
    division: string
    price: number
    unit: string
    image: string
    description: string
    availability: string
  }
  const products: Product[] = [
    { id: 1,name: 'Premium Miniket Rice',category: 'Rice & Grains',division: 'Mudi Dokan',price: 75,unit: 'kg',image: '/images/Hero.png',description: 'Quality Miniket rice for your everyday family meals.',availability: 'Available' },
    { id: 2,name: 'Premium Basmati Rice',category: 'Rice & Grains',division: 'Mudi Dokan',price: 160,unit: 'kg',image: '/images/Hero.png',description: 'Aromatic long-grain basmati rice for special meals.',availability: 'Available' },
    { id: 3,name: 'Fresh Masoor Dal',category: 'Dal & Pulses',division: 'Mudi Dokan',price: 120,unit: 'kg',image: '/images/Hero.png',description: 'Masoor dal for nutritious everyday meals.',availability: 'Available' },
    { id: 4,name: 'Mustard Cooking Oil',category: 'Oil & Ghee',division: 'Mudi Dokan',price: 180,unit: 'litre',image: '/images/Hero.png',description: 'Mustard cooking oil for everyday cooking.',availability: 'Available' },
    { id: 5,name: 'Fresh Turmeric Powder',category: 'Spices',division: 'Mudi Dokan',price: 45,unit: 'pack',image: '/images/Hero.png',description: 'Turmeric powder for adding colour and flavour.',availability: 'Available' },
    { id: 6,name: 'Premium Tea',category: 'Beverages',division: 'Mudi Dokan',price: 120,unit: 'pack',image: '/images/Hero.png',description: 'A refreshing tea selection for your home.',availability: 'Available' },
    { id: 7,name: 'Assorted Biscuits',category: 'Snacks',division: 'Mudi Dokan',price: 35,unit: 'pack',image: '/images/Hero.png',description: 'Biscuits for tea-time snacks.',availability: 'Available' },
    { id: 8,name: 'Dishwashing Liquid',category: 'Household',division: 'Mudi Dokan',price: 95,unit: 'bottle',image: '/images/Hero.png',description: 'Dishwashing liquid for everyday kitchen cleaning.',availability: 'Available' },
    { id: 101,name: 'Fresh Broiler Chicken',category: 'Broiler Chicken',division: 'Poultry & Chicken',price: 220,unit: 'kg',image: '/images/Hero.png',description: 'Broiler chicken for everyday family meals.',availability: 'Available' },
    { id: 102,name: 'Deshi Chicken',category: 'Deshi Chicken',division: 'Poultry & Chicken',price: 550,unit: 'kg',image: '/images/Hero.png',description: 'Traditional deshi chicken for home-cooked dishes.',availability: 'Available' },
    { id: 103,name: 'Fresh Chicken Meat',category: 'Chicken Meat',division: 'Poultry & Chicken',price: 280,unit: 'kg',image: '/images/Hero.png',description: 'Chicken meat for delicious everyday meals.',availability: 'Available' },
    { id: 104,name: 'Farm Fresh Eggs',category: 'Eggs',division: 'Poultry & Chicken',price: 150,unit: 'dozen',image: '/images/Hero.png',description: 'Eggs for breakfast and everyday cooking.',availability: 'Available' },
    { id: 105,name: 'Duck Eggs',category: 'Eggs',division: 'Poultry & Chicken',price: 180,unit: 'dozen',image: '/images/Hero.png',description: 'Duck eggs for breakfast and home-cooked dishes.',availability: 'Available' },
    { id: 106,name: 'Fresh Duck',category: 'Duck',division: 'Poultry & Chicken',price: 450,unit: 'kg',image: '/images/Hero.png',description: 'Duck for traditional family meals.',availability: 'Available' },
    { id: 107,name: 'Whole Broiler Chicken',category: 'Broiler Chicken',division: 'Poultry & Chicken',price: 230,unit: 'kg',image: '/images/Hero.png',description: 'Whole broiler chicken for family cooking.',availability: 'Available' },
    { id: 108,name: 'Deshi Chicken Meat',category: 'Chicken Meat',division: 'Poultry & Chicken',price: 600,unit: 'kg',image: '/images/Hero.png',description: 'Deshi chicken meat for traditional dishes.',availability: 'Available' },
    { id: 201,name: 'Classic Casual Shirt',category: 'Men Fashion',division: 'Fashion & Electronics',price: 750,unit: 'piece',image: '/images/Hero.png',description: 'A versatile casual shirt for everyday wear.',availability: 'Available' },
    { id: 202,name: 'Elegant Ladies Dress',category: 'Women Fashion',division: 'Fashion & Electronics',price: 1200,unit: 'piece',image: '/images/Hero.png',description: 'An elegant dress for everyday style and occasions.',availability: 'Available' },
    { id: 203,name: 'Everyday Sneakers',category: 'Shoes',division: 'Fashion & Electronics',price: 1350,unit: 'pair',image: '/images/Hero.png',description: 'Comfortable sneakers for everyday use.',availability: 'Available' },
    { id: 204,name: 'Classic Wrist Watch',category: 'Watches',division: 'Fashion & Electronics',price: 1450,unit: 'piece',image: '/images/Hero.png',description: 'A classic wristwatch for everyday use.',availability: 'Available' },
    { id: 205,name: 'Wireless Earbuds',category: 'Mobile Accessories',division: 'Fashion & Electronics',price: 950,unit: 'piece',image: '/images/Hero.png',description: 'Wireless earbuds for music and calls.',availability: 'Available' },
    { id: 206,name: 'Mobile Phone Charger',category: 'Mobile Accessories',division: 'Fashion & Electronics',price: 450,unit: 'piece',image: '/images/Hero.png',description: 'A mobile phone charger for everyday needs.',availability: 'Available' },
    { id: 207,name: 'Bluetooth Speaker',category: 'Electronics',division: 'Fashion & Electronics',price: 1250,unit: 'piece',image: '/images/Hero.png',description: 'A Bluetooth speaker for music and audio.',availability: 'Available' },
    { id: 208,name: 'Electric Kettle',category: 'Home Electronics',division: 'Fashion & Electronics',price: 1650,unit: 'piece',image: '/images/Hero.png',description: 'An electric kettle for convenient hot water preparation.',availability: 'Available' }
  ]
  const departments = [
    { name: 'All',icon: '🛍️',description: 'Everything in one place' },
    { name: 'Mudi Dokan',icon: '🛒',description: 'Groceries & daily essentials' },
    { name: 'Poultry & Chicken',icon: '🐔',description: 'Fresh poultry & eggs' },
    { name: 'Fashion & Electronics',icon: '👕',description: 'Lifestyle & technology' }
  ]
  const searchQuery = ref('')
  const selectedDepartment = ref('All')
  const selectedCategory = ref('All')
  const sortOrder = ref('featured')
  const categories = computed(() => {
    const departmentProducts = selectedDepartment.value === 'All'
      ? products
      : products.filter(product => product.division === selectedDepartment.value)
    return ['All', ...new Set(departmentProducts.map(product => product.category))]
  })
  const filteredProducts = computed(() => {
    let result = products.filter(product => {
      const matchesDepartment = selectedDepartment.value === 'All' || product.division === selectedDepartment.value
      const matchesCategory = selectedCategory.value === 'All' || product.category === selectedCategory.value
      const query = searchQuery.value.trim().toLowerCase()
      const matchesSearch = !query || `${product.name} ${product.category} ${product.division}`.toLowerCase().includes(query)
      return matchesDepartment && matchesCategory && matchesSearch
    })
    if (sortOrder.value === 'low-high') result = [...result].sort((a,b) => a.price - b.price)
    if (sortOrder.value === 'high-low') result = [...result].sort((a,b) => b.price - a.price)
    if (sortOrder.value === 'name') result = [...result].sort((a,b) => a.name.localeCompare(b.name))
    return result
  })
  function selectDepartment(department: string) {
    selectedDepartment.value = department
    selectedCategory.value = 'All'
  }
  function clearFilters() {
    searchQuery.value = ''
    selectedDepartment.value = 'All'
    selectedCategory.value = 'All'
    sortOrder.value = 'featured'
  }
</script>

<template>
  <main class="min-h-screen bg-white">
    <!-- Page Hero -->
    <section class="bg-gradient-to-br from-emerald-950 via-emerald-900 to-teal-800 px-4 py-14 text-white sm:py-20">
      <div class="mx-auto max-w-7xl">
        <div class="max-w-2xl">
          <div class="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm">
            <span>🛍️</span>
            <span>Welcome to Jamal Store</span>
          </div>
          <h1 class="text-4xl font-extrabold leading-tight sm:text-5xl">Everything You Need, <span class="text-emerald-300">All in One Place.</span></h1>
          <p class="mt-5 max-w-xl text-base leading-7 text-emerald-50/80 sm:text-lg">Explore groceries, fresh poultry, fashion and electronics—all from the three departments of Jamal Store.</p>
          <div class="mt-7 flex flex-wrap gap-3 text-sm">
            <span class="rounded-full bg-white/10 px-4 py-2">🌾 Daily Essentials</span>
            <span class="rounded-full bg-white/10 px-4 py-2">🐔 Fresh Poultry</span>
            <span class="rounded-full bg-white/10 px-4 py-2">👕 Lifestyle & Tech</span>
          </div>
        </div>
      </div>
    </section>

    <section class="mx-auto max-w-7xl px-4 py-10 sm:py-14">
      <!-- Department Selection -->
      <div class="mb-8">
        <div class="mb-5">
          <p class="text-sm font-semibold uppercase tracking-wider text-emerald-700">Explore our departments</p>
          <h2 class="mt-1 text-2xl font-bold text-black sm:text-3xl">Shop by Department</h2>
        </div>
        <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <button v-for="department in departments" :key="department.name" type="button" @click="selectDepartment(department.name)" class="rounded-2xl border p-5 text-left transition hover:-translate-y-1 hover:shadow-lg" :class="selectedDepartment === department.name ? 'border-emerald-700 bg-emerald-50 shadow-md ring-1 ring-emerald-700 dark:bg-emerald-950/30' : 'border-base-300 bg-base-100 hover:border-emerald-300'">
            <span class="text-3xl">{{ department.icon }}</span>
            <h3 class="mt-3 font-bold text-black">{{ department.name === 'All' ? 'All Products' : department.name }}</h3>
            <p class="mt-1 text-sm text-black/30">{{ department.description }}</p>
            <span class="mt-3 inline-block text-xs font-semibold text-emerald-700">{{ department.name === 'All' ? products.length : products.filter(product => product.division === department.name).length }} products</span>
          </button>
        </div>
      </div>

      <!-- Search and Filters -->
      <div class="mb-6 rounded-2xl border border-base-300 bg-base-100 p-4 shadow-sm sm:p-5">
        <div class="flex flex-col gap-4 lg:flex-row lg:items-center">
          <label class="input input-bordered flex w-full items-center gap-3 lg:flex-1">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 shrink-0 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <circle cx="11" cy="11" r="7" stroke-width="2" />
              <path stroke-linecap="round" stroke-width="2" d="m20 20-4-4" />
            </svg>
            <input v-model="searchQuery" type="search" class="grow" placeholder="Search products, categories..." />
          </label>
          <select v-model="selectedCategory" class="select select-bordered w-full lg:w-56">
            <option v-for="category in categories" :key="category" :value="category">{{ category === 'All' ? 'All Categories' : category }}</option>
          </select>
          <select v-model="sortOrder" class="select select-bordered w-full lg:w-52">
            <option value="featured">Featured</option>
            <option value="low-high">Price: Low to High</option>
            <option value="high-low">Price: High to Low</option>
            <option value="name">Name: A to Z</option>
          </select>
        </div>
        <div class="mt-4 flex flex-wrap items-center justify-between gap-3">
          <p class="text-sm text-base-content/60">Showing <strong class="text-base-content">{{ filteredProducts.length }}</strong> of {{ products.length }} products</p>
          <button type="button" @click="clearFilters" class="btn btn-ghost btn-sm text-emerald-700">Clear all filters <span>↻</span></button>
        </div>
      </div>
      <!-- Product Grid -->
      <div v-if="filteredProducts.length" class="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4">
        <RouterLink v-for="product in filteredProducts" :key="product.id" :to="`/product/${product.id}`" class="group overflow-hidden rounded-2xl border border-base-300 bg-base-100 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-emerald-300 hover:shadow-xl">
          <div class="relative aspect-square overflow-hidden bg-base-200">
            <img :src="product.image" :alt="product.name" class="h-full w-full object-cover transition duration-500 group-hover:scale-105" loading="lazy" />
            <span class="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold text-emerald-800 shadow-sm">{{ product.division }}</span>
            <span class="absolute right-3 top-3 rounded-full bg-emerald-600 px-2 py-1 text-[10px] font-semibold text-white">{{ product.availability }}</span>
          </div>
          <div class="p-3 sm:p-4">
            <p class="text-[11px] font-medium text-base-content/50">{{ product.category }}</p>
            <h3 class="mt-1 line-clamp-2 min-h-10 text-sm font-bold text-base-content transition group-hover:text-emerald-700 sm:text-base">{{ product.name }}</h3>
            <p class="mt-2 text-lg font-extrabold text-emerald-700">৳{{ product.price }}<span class="ml-1 text-xs font-medium text-base-content/50">/ {{ product.unit }}</span></p>
            <div class="mt-3 flex items-center justify-between border-t border-base-200 pt-3">
              <span class="text-xs font-medium text-base-content/50">View details</span>
              <span class="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-50 text-emerald-700 transition group-hover:bg-emerald-700 group-hover:text-white">→</span>
            </div>
          </div>
        </RouterLink>
      </div>
      <!-- Empty State -->
      <div v-else class="rounded-2xl border border-dashed border-base-300 bg-base-100 px-5 py-16 text-center">
        <div class="text-5xl">🔎</div>
        <h3 class="mt-4 text-xl font-bold">No products found</h3>
        <p class="mt-2 text-sm text-base-content/60">Try another search term or change your filters.</p>
        <button type="button" @click="clearFilters" class="btn btn-success mt-5 text-white">Show all products</button>
      </div>
      <!-- Bottom Note -->
      <div class="mt-12 rounded-2xl bg-emerald-950 p-6 text-center text-white sm:p-8">
        <h2 class="text-xl font-bold sm:text-2xl">Your Everyday Shopping Partner</h2>
        <p class="mx-auto mt-2 max-w-xl text-sm leading-6 text-emerald-100/75">From everyday groceries to fresh poultry and lifestyle products, Jamal Store brings your essentials together.</p>
      </div>
    </section>
  </main>
</template>
