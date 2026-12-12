<template>
  <div>
    <v-container class="mt-5 pb-15">
      <v-row>
        <v-col cols="12">
          <h1 class="text-h1 mb-5">Data Stories</h1>
          <p>
            Long-form visual stories built from data — what it says, why it
            matters, and how it was made. New stories are in progress.
          </p>
        </v-col>
      </v-row>

      <v-row class="mt-5 story-grid">
        <v-col
          v-for="(story, index) in dataStories"
          :key="story.title || `placeholder-${index}`"
          cols="12"
          md="6"
          lg="4"
        >
          <portfolio-card v-if="!story.comingSoon" :item="story" />
          <placeholder-card
            v-else
            note="Data story in progress · 2026"
            icon="mdi-chart-line"
          />
        </v-col>
      </v-row>

      <h2 class="text-h2 mt-15 mb-5">Earlier data visualization &amp; storytelling</h2>
      <v-row>
        <v-col
          v-for="work in dataVizWorks"
          :key="work.title"
          cols="12"
          md="6"
          lg="4"
        >
          <portfolio-card :item="work" />
        </v-col>
      </v-row>
    </v-container>
  </div>
</template>

<script>
import { dataStories } from "~/data/dataStories";
import { portfolio } from "~/data/portfolio";

export default {
  setup() {
    useHead({
      title: "Data Stories",
      meta: [
        {
          name: "description",
          content:
            "Long-form data stories by Charmyne Mamador: visual narratives built from data on climate, mapping, health and communities.",
        },
      ],
    });
  },
  data() {
    return {
      dataStories,
      dataVizWorks: portfolio.dataViz.works,
    };
  },
};
</script>

<style lang="scss" scoped>
// New story covers are square; the older Work covers are 3:2 and keep
// their natural ratio so no chart titles get cropped.
.story-grid :deep(.portfolio-card .v-img) {
  aspect-ratio: 1 / 1;
}
</style>
