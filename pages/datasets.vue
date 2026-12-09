<template>
  <div>
    <v-container class="mt-5 pb-15">
      <v-row>
        <v-col cols="12">
          <h1 class="text-h1 mb-5">Datasets</h1>
          <p>
            Open datasets, reference tables and data companions from my
            projects. New datasets are in progress.
          </p>
        </v-col>
      </v-row>

      <v-row class="mt-5">
        <v-col
          v-for="(dataset, index) in datasets"
          :key="dataset.title || `placeholder-${index}`"
          cols="12"
          md="6"
          lg="4"
        >
          <portfolio-card v-if="!dataset.comingSoon" :item="dataset" />
          <placeholder-card
            v-else
            note="Dataset in progress · 2026"
            icon="mdi-database-outline"
          />
        </v-col>
      </v-row>
    </v-container>
  </div>
</template>

<script>
import { datasets } from "~/data/datasets";

export default {
  setup() {
    useHead({
      title: "Datasets",
      meta: [
        {
          name: "description",
          content:
            "Open datasets and data companions from Charmyne Mamador's mapping, energy and visualization projects.",
        },
      ],
    });
  },
  data() {
    return { datasets };
  },
};
</script>
