<script setup lang="ts">
  import Header from './components/layout/Header.vue'
  import Footer from './components/layout/Footer.vue';

  const handleSearch = (query: string) => {
    console.log('Search:', query)
  }
</script>

<template>
  <Header :cart-count="2" :wishlist-count="3" @search="handleSearch"/>
  <RouterView/>
  <Footer/>
</template>