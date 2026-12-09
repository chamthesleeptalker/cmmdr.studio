<template>
  <div>
    <v-container class="mt-5 pb-15">
      <v-row>
        <v-col cols="12">
          <h1 class="text-h1 mb-5">Product</h1>
          <p>
            Products I have designed, built and brought to market. New product
            write-ups are in progress.
          </p>
        </v-col>
      </v-row>

      <v-row class="mt-5">
        <v-col
          v-for="(product, index) in products"
          :key="product.title || `placeholder-${index}`"
          cols="12"
          md="6"
          lg="4"
        >
          <portfolio-card v-if="!product.comingSoon" :item="product" />
          <placeholder-card
            v-else
            note="Product in progress · 2026"
            icon="mdi-cube-outline"
          />
        </v-col>
      </v-row>
    </v-container>
  </div>
</template>

<script>
import { products } from "~/data/products";

export default {
  setup() {
    useHead({
      title: "Product",
      meta: [
        {
          name: "description",
          content:
            "Products built and shipped by Charmyne Mamador: knowledge discovery tools, data platforms and mapping applications.",
        },
      ],
    });
  },
  data() {
    return { products };
  },
};
</script>
