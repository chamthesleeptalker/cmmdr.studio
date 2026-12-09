<template>
  <v-hover v-slot="{ isHovering }">
    <v-card class="portfolio-card overflow-hidden" :to="item.page">
      <v-img :src="item.src" cover>
        <div v-if="isHovering" class="portfolio-card-overlay">
          <p class="portfolio-card-title">{{ item.title }}</p>
        </div>
      </v-img>
    </v-card>
  </v-hover>
</template>

<script>
export default {
  name: "PortfolioCard",
  props: {
    item: Object,
  },
};
</script>

<style lang="scss">
.portfolio-card-overlay {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 12px;
  background: rgba(4, 1, 15, 0.8);
}

.portfolio-card-title {
  font-size: 1.5rem;
  color: #ffffff !important;
  text-align: center;
}
</style>
