<template>
  <div>
    <v-container class="mt-5 pb-15">
      <v-row>
        <v-col cols="12">
          <h1 class="text-h1 mb-5">Product</h1>
          <p>
            Products I have designed, built and brought to market, alongside
            research tools and digital platforms from my geospatial work.
          </p>
        </v-col>
      </v-row>

      <v-row class="mt-5">
        <v-col
          v-for="product in products"
          :key="product.title"
          cols="12"
          md="6"
          lg="4"
        >
          <portfolio-card :item="product" />
        </v-col>
      </v-row>
    </v-container>
  </div>
</template>

<script>
import { portfolio } from "~/data/portfolio";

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
    return {
      products: [...portfolio.product.works, ...portfolio.gisDev.works],
    };
  },
};
</script>

<style lang="scss" scoped>
:deep(.portfolio-card .v-img) {
  aspect-ratio: 16 / 9;
}
</style>
