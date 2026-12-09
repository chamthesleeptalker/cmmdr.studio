<template>
  <v-app>
    <Header1 />
    <v-main>
      <slot />
    </v-main>
    <Footer />
  </v-app>
</template>

<script setup>
import Footer from "~/layouts/sections/Footer.vue";
</script>
