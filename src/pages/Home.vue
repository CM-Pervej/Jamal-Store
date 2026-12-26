<script setup lang="ts">
  import Hero from '../components/home/Hero.vue';
  import ShoppingBenefits from '../components/home/ShoppingBenefits.vue';
  import BusinessSections from '@/components/home/BusinessSections.vue';
  import FeaturedProducts from '@/components/home/FeaturedProducts.vue';
  import PromotionalBanner from '@/components/home/PromotionalBanner.vue';
  import NewArrivals from '@/components/home/NewArrivals.vue';
  import FeaturedCollections from '@/components/home/FeaturedCollections.vue';
  import CustomerReviews from '@/components/home/CustomerReviews.vue';
  import Newsletter from '@/components/home/Newsletter.vue';
</script>

<template>
  <main>
    <Hero />
    <ShoppingBenefits />
    <BusinessSections />
    <FeaturedProducts />
    <PromotionalBanner />
    <NewArrivals />
    <FeaturedCollections />
    <CustomerReviews />
    <Newsletter />
  </main>
</template>