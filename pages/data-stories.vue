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

      <v-row class="mt-5">
        <v-col
          v-for="(story, index) in dataStories"
          :key="story.title || `placeholder-${index}`"
          cols="12"
          md="6"
          lg="4"
        >
          <portfolio-card v-if="!story.comingSoon" :item="story" />
          <div v-else class="story-placeholder">
            <div class="story-placeholder-tile bg-extra-light">
              <i class="mdi mdi-chart-line" aria-hidden="true"></i>
            </div>
            <p class="story-placeholder-note">Data story in progress · 2026</p>
          </div>
        </v-col>
      </v-row>
    </v-container>
  </div>
</template>

<script>
import { dataStories } from "~/data/dataStories";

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
    return { dataStories };
  },
};
</script>

<style lang="scss" scoped>
.story-placeholder-tile {
  aspect-ratio: 4 / 3;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 4px;

  i {
    font-size: 56px;
    color: #c4c8ce;
  }
}

.story-placeholder-note {
  margin-top: 12px;
  margin-bottom: 0;
  font-size: 14px;
  color: #8d97ad;
}
</style>
