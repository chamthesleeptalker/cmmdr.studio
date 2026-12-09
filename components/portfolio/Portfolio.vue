<template>
  <div>
    <div class="portfolio-component mini-spacer bg-extra-light">
      <v-row class="portfolio-row ma-0 pa-0">
        <v-row class="portfolio-row ma-0 pa-0">
          <v-col
            v-for="item in works.slice(1)"
            :key="item.title"
            class="ma-0 pa-0"
            cols="12"
            md="6"
            lg="4"
          >
            <portfolio-card :item="item" />
          </v-col>
        </v-row>
      </v-row>
    </div>
  </div>
</template>

<script>
export default {
  name: "Portfolio",
  props: {
    works: Array,
  },
};
</script>

<style lang="scss">
.portfolio-component {
  padding: 0px;
  margin: 0px;
}

.portfolio-card {
  border-radius: 0px !important;
  box-shadow: none !important;
}

.portfolio-row {
  width: 100%;
}
</style>
