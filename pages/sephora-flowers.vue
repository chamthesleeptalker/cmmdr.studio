<template>
  <div>
      <v-container>
          <v-row class="portfolio-row mb-20 pt-20">
            
            <h1 class="text-h1" style="margin-bottom:10px;">{{title}}</h1>
            <!--desc -->
            <!-- <p v-html="desc"></p> -->
            <v-container style="width:100%">
              <p>Studying up complex network #analysis and how it can be used for making a #recommendationengine brought me to SEPHORA's website to look at how they recommend products from a product page.</p>
              <p>I used the data I got from my exploration and made these flowers.</p>
            </v-container>
            <!-- <h2 class="text-h2" style="width:100%">
                <a href="https://www.instagram.com/toallthewomenoftheworld/?hl=en">
                <i class="mdi mdi-instagram"></i>
                </a>
            </h2> -->
                <!-- <iframe width="600" height="600" src="https://www.youtube.com/embed/6UxfMcdxQ5c" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe> -->
                
            
                <img
                src="/images/work/sephoraflowers/Sephora_Flowers_Square.jpg"
                class="img-fluid about-me-img"
                style="margin-top:10px;margin-bottom:10px;width:80%;"
                alt=""
            />
             

            
                <img
                src="/images/work/sephoraflowers/Sephora_Flowers.png"
                class="img-fluid about-me-img"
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
  name: "SephoraFlowers",
  setup() {
    useHead({
      title: "Sephora Flowers",
      meta: [{ name: "description", content: "Determining Sephora's top 20 products based on the number of reviews and ratings." }],
    });
  },
  data() {
    return { title: "Sephora Flowers" };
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