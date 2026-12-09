<template>
  <div>
    <v-container>
      <v-row class="portfolio-row mb-20 pt-20">
        <h1 class="text-h1" style="margin-bottom: 10px">{{ title }}</h1>
        <!--desc -->
        <!-- <p v-html="desc"></p> -->
        <v-container style="width: 100%">
          <p>
            For this one, I worked with a research team from UP Manila. 
          </p>
          <p>
            Their research is on the characterization of drug policies for the countries in the Western Pacific Region. The Western Pacific Region includes Austrailia and the Pacific, Souteast Asia, and East Asia.
          </p>
          <p>
            Below you can find the characterization for Australia and the Pacific.
          </p>
        </v-container>
        <!--  -->
          <img
            src="/images/work/drugpolicy/AuP-Amphetamine_WDataOnly.jpg"
            class="img-fluid about-me-img"
            alt=""
          />
          <img
            src="/images/work/drugpolicy/AuP-Cannabis_WDataOnly.jpg"
            class="img-fluid about-me-img"
            alt=""
          />
          <img
            src="/images/work/drugpolicy/AuP-Cocaine_WDataOnly.jpg"
            class="img-fluid about-me-img"
            alt=""
          />
          <img
            src="/images/work/drugpolicy/AuP-Ecstasy_WDataOnly.jpg"
            class="img-fluid about-me-img"
            alt=""
          />
          <img
            src="/images/work/drugpolicy/AuP-Opiates_WDataOnly.jpg"
            class="img-fluid about-me-img"
            alt=""
          />
          <img
            src="/images/work/drugpolicy/AuP-Opioids_WDataOnly.jpg"
            class="img-fluid about-me-img"
            alt=""
          />
          <img
            src="/images/work/drugpolicy/AuP-Prescription_Opioids_WDataOnly.jpg"
            class="img-fluid about-me-img"
            alt=""
          />
        <!--  -->

        <!--social -->

        <!--legend -->
        <!-- loop images -->
      </v-row>
    </v-container>
  </div>
</template>

<script>
export default {
  name: "DrugPolicy",
  setup() {
    useHead({
      title: "Drug Prevalence in Policies of the Western Pacific Region",
      meta: [{ name: "description", content: "This visualization aims to convey the characteristics of the existing drug policies of countries in the Western Pacific Region." }],
    });
  },
  data() {
    return { title: "Drug Prevalence in Policies of the Western Pacific Region" };
  },
};
</script>
<style lang="scss" scoped>
.portfolio-card {
  border-radius: 0px !important;
  box-shadow: none !important;
}

.portfolio-row {
  margin-top: 20px;
  margin-bottom: 20px;
  width: 100%;
}
</style>