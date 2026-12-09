<template>
  <div>
    <div class="feature3-component mini-spacer">
      <v-container class="position-relative">
        <v-row>
          <v-col cols="12" lg="10">
            <v-img :src="feature.img" alt="feature" class="rounded" />
          </v-col>
          <v-col cols="12" md="7" lg="5" class="feature3-card">
            <v-card class="card-shadow">
              <v-card-text>
                <div class="pa-10 text-center">
                  <v-chip size="small" color="info" variant="flat" class="text-white">{{ feature.chip1 }}</v-chip>
                  <v-chip size="small" color="success" variant="flat" class="text-white">{{ feature.chip2 }}</v-chip>
                  <h3 class="feature3-title font-weight-medium">
                    {{ feature.title }}
                  </h3>
                  <p>
                    {{ feature.shortDesc }}
                  </p>
                  <v-btn
                    color="error"
                    class="btn-custom-lg linking mt-10 btn-arrow"
                    size="large"
                    :to="feature.to"
                  >
                    <span>Explore this project</span>
                    <i class="mdi mdi-arrow-right"></i>
                  </v-btn>
                </div>
              </v-card-text>
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </div>
  </div>
</template>

<script>
export default {
  name: "Feature3",
  props: {
    feature: Object,
  },
};
</script>
