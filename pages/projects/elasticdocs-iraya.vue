<template>
  <div>
    <v-container>
      <v-row class="portfolio-row mb-20 pt-20">
        <h1 class="text-h1" style="margin-bottom: 10px">{{ title }}</h1>
        <!--desc -->
        <!-- <p v-html="desc"></p> -->
        <v-container style="width: 100%">
          <p>
            My journey at Iraya Energies began as an independent consultant working on a better platform for searching journal contents. As a startup, Iraya Energies offered me diverse and dynamic roles in the past five years. I have been involved in software design and development, user experience and interface design, product design, innovation, and management.
          </p>
          <p>
            As a founding team member of Iraya Energies, I had the privilege to lead the business and interact with the clients and stakeholders in the industry.
          </p>
          <p>
            One of the most rewarding aspects of working at Iraya was witnessing the customers’ reactions and feedbacks when they used our products at conferences and exhibits. This helped me understand the customer’s pain points from their perspective and improve our technical and product solutions.
          </p>
        </v-container>
        <!--  -->
          <img
            src="https://www.irayaenergies.com/wp-content/uploads/2022/02/brochure.png"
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
  name: "ElasticDocs",
  setup() {
    useHead({
      title: "ElasticDocs, AI-powered Intuitive Knowledge Container",
      meta: [{ name: "description", content: "ElasticDocs is Iraya's flagship product that optimizes an organization's knowledge investment by making it searchable and usable." }],
    });
  },
  data() {
    return { title: "ElasticDocs, AI-powered Intuitive Knowledge Container" };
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