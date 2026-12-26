
<script setup lang="ts">
import { computed,ref } from 'vue'
import { useRoute } from 'vue-router'
const route = useRoute()

const products = [
  // Mudi Dokan (1–8)
  { id: 1,name: 'Premium Miniket Rice',category: 'Rice & Grains',division: 'Mudi Dokan',price: 75,unit: 'kg',image: '/images/Hero.png',description: 'Quality Miniket rice for your everyday family meals. A staple choice for daily cooking.',availability: 'Available' },
  { id: 2,name: 'Premium Basmati Rice',category: 'Rice & Grains',division: 'Mudi Dokan',price: 160,unit: 'kg',image: '/images/Hero.png',description: 'Aromatic long-grain basmati rice, suitable for special meals and everyday cooking.',availability: 'Available' },
  { id: 3,name: 'Fresh Masoor Dal',category: 'Dal & Pulses',division: 'Mudi Dokan',price: 120,unit: 'kg',image: '/images/Hero.png',description: 'Masoor dal for preparing nutritious everyday meals.',availability: 'Available' },
  { id: 4,name: 'Mustard Cooking Oil',category: 'Oil & Ghee',division: 'Mudi Dokan',price: 180,unit: 'litre',image: '/images/Hero.png',description: 'Mustard cooking oil for your kitchen and everyday cooking.',availability: 'Available' },
  { id: 5,name: 'Fresh Turmeric Powder',category: 'Spices',division: 'Mudi Dokan',price: 45,unit: 'pack',image: '/images/Hero.png',description: 'Turmeric powder for adding colour and flavour to your everyday cooking.',availability: 'Available' },
  { id: 6,name: 'Premium Tea',category: 'Beverages',division: 'Mudi Dokan',price: 120,unit: 'pack',image: '/images/Hero.png',description: 'A tea selection for enjoying a refreshing cup at home.',availability: 'Available' },
  { id: 7,name: 'Assorted Biscuits',category: 'Snacks',division: 'Mudi Dokan',price: 35,unit: 'pack',image: '/images/Hero.png',description: 'Biscuits for tea-time snacks and everyday enjoyment.',availability: 'Available' },
  { id: 8,name: 'Dishwashing Liquid',category: 'Household',division: 'Mudi Dokan',price: 95,unit: 'bottle',image: '/images/Hero.png',description: 'Dishwashing liquid for everyday kitchen cleaning.',availability: 'Available' },
  // Poultry & Chicken (101–108)
  { id: 101,name: 'Fresh Broiler Chicken',category: 'Broiler Chicken',division: 'Poultry & Chicken',price: 220,unit: 'kg',image: '/images/Hero.png',description: 'Broiler chicken for your everyday family meals.',availability: 'Available' },
  { id: 102,name: 'Deshi Chicken',category: 'Deshi Chicken',division: 'Poultry & Chicken',price: 550,unit: 'kg',image: '/images/Hero.png',description: 'Traditional deshi chicken for a variety of home-cooked dishes.',availability: 'Available' },
  { id: 103,name: 'Fresh Chicken Meat',category: 'Chicken Meat',division: 'Poultry & Chicken',price: 280,unit: 'kg',image: '/images/Hero.png',description: 'Chicken meat for preparing delicious everyday meals.',availability: 'Available' },
  { id: 104,name: 'Farm Fresh Eggs',category: 'Eggs',division: 'Poultry & Chicken',price: 150,unit: 'dozen',image: '/images/Hero.png',description: 'Eggs for breakfast, cooking and everyday nutrition.',availability: 'Available' },
  { id: 105,name: 'Duck Eggs',category: 'Eggs',division: 'Poultry & Chicken',price: 180,unit: 'dozen',image: '/images/Hero.png',description: 'Duck eggs for breakfast and a variety of home-cooked dishes.',availability: 'Available' },
  { id: 106,name: 'Fresh Duck',category: 'Duck',division: 'Poultry & Chicken',price: 450,unit: 'kg',image: '/images/Hero.png',description: 'Duck for preparing traditional and delicious family meals.',availability: 'Available' },
  { id: 107,name: 'Whole Broiler Chicken',category: 'Broiler Chicken',division: 'Poultry & Chicken',price: 230,unit: 'kg',image: '/images/Hero.png',description: 'Whole broiler chicken for family cooking and special meals.',availability: 'Available' },
  { id: 108,name: 'Deshi Chicken Meat',category: 'Chicken Meat',division: 'Poultry & Chicken',price: 600,unit: 'kg',image: '/images/Hero.png',description: 'Deshi chicken meat for traditional home-cooked dishes.',availability: 'Available' },
  // Fashion & Electronics (201–208)
  { id: 201,name: 'Classic Casual Shirt',category: 'Men Fashion',division: 'Fashion & Electronics',price: 750,unit: 'piece',image: '/images/Hero.png',description: 'A versatile casual shirt suitable for everyday wear.',availability: 'Available' },
  { id: 202,name: 'Elegant Ladies Dress',category: 'Women Fashion',division: 'Fashion & Electronics',price: 1200,unit: 'piece',image: '/images/Hero.png',description: 'An elegant dress for everyday style and special occasions.',availability: 'Available' },
  { id: 203,name: 'Everyday Sneakers',category: 'Shoes',division: 'Fashion & Electronics',price: 1350,unit: 'pair',image: '/images/Hero.png',description: 'Comfortable sneakers for everyday use.',availability: 'Available' },
  { id: 204,name: 'Classic Wrist Watch',category: 'Watches',division: 'Fashion & Electronics',price: 1450,unit: 'piece',image: '/images/Hero.png',description: 'A classic wristwatch for everyday use.',availability: 'Available' },
  { id: 205,name: 'Wireless Earbuds',category: 'Mobile Accessories',division: 'Fashion & Electronics',price: 950,unit: 'piece',image: '/images/Hero.png',description: 'Wireless earbuds for listening to music and taking calls.',availability: 'Available' },
  { id: 206,name: 'Mobile Phone Charger',category: 'Mobile Accessories',division: 'Fashion & Electronics',price: 450,unit: 'piece',image: '/images/Hero.png',description: 'A mobile phone charger for everyday charging needs.',availability: 'Available' },
  { id: 207,name: 'Bluetooth Speaker',category: 'Electronics',division: 'Fashion & Electronics',price: 1250,unit: 'piece',image: '/images/Hero.png',description: 'A Bluetooth speaker for enjoying music and audio.',availability: 'Available' },
  { id: 208,name: 'Electric Kettle',category: 'Home Electronics',division: 'Fashion & Electronics',price: 1650,unit: 'piece',image: '/images/Hero.png',description: 'An electric kettle for convenient hot water preparation.',availability: 'Available' }
]
const product = computed(() => products.find(item => item.id === Number(route.params.id)))
const quantity = ref(1)
const relatedProducts = computed(() => products.filter(item => item.division === product.value?.division && item.id !== product.value?.id).slice(0,4))
</script>
<template>
  <main class="min-h-screen bg-base-100">
    <div v-if="product" class="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div class="mb-8 flex flex-wrap items-center gap-2 text-sm text-gray-500">
        <RouterLink to="/" class="hover:text-emerald-800">Home</RouterLink>
        <span>/</span>
        <span>{{ product.division }}</span>
        <span>/</span>
        <span class="font-semibold text-gray-900">{{ product.name }}</span>
      </div>
      <section class="grid gap-10 md:grid-cols-2 md:gap-14">
        <div class="overflow-hidden rounded-3xl bg-gray-50">
          <img :src="product.image" :alt="product.name" class="aspect-square w-full object-cover" />
        </div>
        <div class="flex flex-col justify-center">
          <span class="w-fit rounded-full bg-emerald-50 px-4 py-2 text-xs font-bold uppercase tracking-wider text-emerald-800">
            {{ product.division }}
          </span>
          <p class="mt-5 text-sm font-medium text-emerald-700">{{ product.category }}</p>
          <h1 class="mt-2 text-3xl font-extrabold leading-tight text-gray-900 sm:text-4xl">{{ product.name }}</h1>
          <p class="mt-5 text-3xl font-extrabold text-emerald-900">
            ৳{{ product.price }}
            <span class="text-base font-medium text-gray-500">/ {{ product.unit }}</span>
          </p>
          <div class="mt-5 flex items-center gap-2 text-sm">
            <span class="h-2.5 w-2.5 rounded-full bg-green-500"></span>
            <span class="font-semibold text-green-700">{{ product.availability }}</span>
          </div>
          <div class="my-7 h-px bg-gray-200"></div>
          <h2 class="font-bold text-gray-900">Product Description</h2>
          <p class="mt-3 leading-7 text-gray-600">{{ product.description }}</p>
          <div class="mt-8 flex flex-wrap items-center gap-4">
            <div class="flex items-center rounded-xl border border-gray-200">
              <button type="button" @click="quantity = Math.max(1,quantity - 1)" class="px-4 py-3 text-lg font-bold text-gray-700 hover:text-emerald-800">−</button>
              <span class="min-w-10 text-center font-bold">{{ quantity }}</span>
              <button type="button" @click="quantity++" class="px-4 py-3 text-lg font-bold text-gray-700 hover:text-emerald-800">+</button>
            </div>
            <button type="button" class="flex-1 rounded-xl bg-emerald-900 px-6 py-3.5 font-bold text-white transition hover:bg-emerald-800">
              Add to Cart
            </button>
          </div>
          <p class="mt-5 text-xs text-gray-500">Product information and pricing are subject to confirmation by Jamal Store.</p>
        </div>
      </section>
      <section v-if="relatedProducts.length" class="mt-20">
        <div class="mb-7">
          <p class="text-sm font-semibold uppercase tracking-wider text-emerald-700">You may also like</p>
          <h2 class="mt-1 text-2xl font-extrabold text-gray-900">Related Products</h2>
        </div>
        <div class="grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6">
          <RouterLink v-for="item in relatedProducts" :key="item.id" :to="`/product/${item.id}`" class="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
            <img :src="item.image" :alt="item.name" class="aspect-square w-full object-cover transition duration-500 group-hover:scale-105" />
            <div class="p-3 sm:p-4">
              <p class="text-xs text-emerald-700">{{ item.category }}</p>
              <h3 class="mt-1 font-bold text-gray-900">{{ item.name }}</h3>
              <p class="mt-2 font-extrabold text-emerald-900">৳{{ item.price }}/{{ item.unit }}</p>
            </div>
          </RouterLink>
        </div>
      </section>
    </div>
    <section v-else class="mx-auto max-w-3xl px-4 py-32 text-center">
      <div class="text-5xl">🔎</div>
      <h1 class="mt-5 text-3xl font-extrabold text-gray-900">Product Not Found</h1>
      <p class="mt-3 text-gray-500">We couldn't find the product you're looking for.</p>
      <RouterLink to="/" class="mt-7 inline-flex rounded-xl bg-emerald-900 px-6 py-3 font-bold text-white hover:bg-emerald-800">Back to Home</RouterLink>
    </section>
  </main>
</template>
