<template>
  <div>
      <v-container>
          <v-row class="portfolio-row mb-20 pt-20">
            
            <h1 class="text-h1" style="margin-bottom:10px;">{{title}}</h1>
            <!--desc -->
            <!-- <p v-html="desc"></p> -->
            <v-container style="width:100%">
              <p>Last October, I took a shot and joined Asian Development Bank (ADB) Data Storytelling and Visualization Challenge in celebration of World Statistics Day.</p>
              <p>At first, my aim was to submit for the data visualization category. But at the last minute, I put together a data story as well.</p>
              <p>The focus of this visualization and story both entitled: Trees of Innovation, was to depict the number of full-time researchers each country hired and related it to the R&D expenditure percentage of their GDP.</p>
              <p>As defined by the data, the trees varied in height and the number of branches. For the fruits, the data defined the size, number, and color of the fruits.  </p>
            </v-container>
            <!-- <h2 class="text-h2" style="width:100%">
                <a href="https://www.instagram.com/toallthewomenoftheworld/?hl=en">
                <i class="mdi mdi-instagram"></i>
                </a>
            </h2> -->
                <!-- <iframe width="600" height="600" src="https://www.youtube.com/embed/6UxfMcdxQ5c" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe> -->
                
            
                <img
                src="/images/work/treesofinnovation/treesofinnovation_horizontal.jpg"
                class="img-fluid about-me-img"
                style="margin-top:10px;margin-bottom:10px;width:100%;cursor:pointer;"
                alt=""
            />
             

 
          <img
            src="/images/work/treesofinnovation/p1.jpg"
            class="img-fluid about-me-img"
            style="height:600px;width:auto;"
            alt=""
          />
          <img
            src="/images/work/treesofinnovation/p2.jpg"
            class="img-fluid about-me-img"
            style="height:600px;width:auto;"
            alt=""
          />
          <img
            src="/images/work/treesofinnovation/p3.jpg"
            class="img-fluid about-me-img"
            style="height:600px;width:auto;"
            alt=""
          />
          <!-- <img
            src="/images/work/treesofinnovation/p4.jpg"
            class="img-fluid about-me-img"
            style="height:600px;width:auto;"
            alt=""
          /> -->
          <img
            src="/images/work/treesofinnovation/p5.jpg"
            class="img-fluid about-me-img"
            style="height:600px;width:auto;"
            alt=""
          />
          <img
            src="/images/work/treesofinnovation/p6.jpg"
            class="img-fluid about-me-img"
            style="height:600px;width:auto;"
            alt=""
          />
          <img
            src="/images/work/treesofinnovation/p7.jpg"
            class="img-fluid about-me-img"
            style="height:600px;width:auto;"
            alt=""
          />
                 <img
            src="/images/work/treesofinnovation/p8.jpg"
            class="img-fluid about-me-img"
            style="height:600px;width:auto;"
            alt=""
          />
          <img
            src="/images/work/treesofinnovation/p9.jpg"
            class="img-fluid about-me-img"
            style="height:600px;width:auto;"
            alt=""
          />
          <img
            src="/images/work/treesofinnovation/p10.jpg"
            class="img-fluid about-me-img"
            style="height:600px;width:auto;"
            alt=""
          />
        
        
            
            <!--social -->
            
            <!--legend -->
            <!-- loop images -->
          </v-row>
              
          <!-- <v-row class="portfolio-row mt-20 pt-20">
            <h2 class="text-h2" style="margin-top:20px;margin-bottom:10px;width:100%;">Generated cards</h2>
            <v-col v-for="i in 72" :key="i" class="ma-0 pa-0" cols="12" md="6" lg="4">
            <v-card class="portfolio-card overflow-hidden tile">
              <div class="portfolio-img">
                <img
                  :src="buildImagePath(i)"
                  class="img-fluid"
                  alt="portfolio"
                />
              </div>
            </v-card>
          </v-col>
        </v-row> -->
      </v-container>
  </div>
</template>

<script>
export default {
  name: "TreesOfInnovation",
  setup() {
    useHead({
      title: "Trees of Innovation",
      meta: [{ name: "description", content: "A winning entry to 2020's World Statistics data visualization and data story-telling challenge, relating trees to GDP and full-time researcher hiring." }],
    });
  },
  data() {
    return { title: "Trees of Innovation" };
  },
};
</script>
<style lang="scss" scoped>
.portfolio-card {
  border-radius:0px !important;
  box-shadow:none !important;
}

.portfolio-row{
    margin-top:20px;
    margin-bottom:20px;
    width:100%;
}
</style>