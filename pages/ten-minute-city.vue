<template>
  <div>
    <v-container>
      <v-row class="portfolio-row mb-8 pt-20">
        <v-col cols="12" lg="9">
          <h1 class="text-h1">What can you actually claim in 10 minutes?</h1>
          <p class="mt-5">
            Mapping 10-minute accessibility across walking, cycling, driving
            and public transit shows how drastically transport design shapes
            daily freedom. My initial assumption was that starting near a
            transit hub would explode your 10-minute reach.
          </p>
          <p>
            But 10 minutes is a slim 600-second budget. Walking to a station,
            navigating platform levels and accounting for initial headways eat
            through those seconds fast. Even after tweaking Valhalla's path
            costing to simulate peak, high-frequency service, 10-minute transit
            isochrones often barely stretch beyond a standard walking
            footprint — something I'm still learning about.
          </p>
        </v-col>
      </v-row>

      <v-row class="portfolio-row">
        <v-col cols="12">
          <video
            class="demo-video"
            controls
            playsinline
            preload="metadata"
            poster="/images/work/ten-minute-city/poster.jpg"
            aria-label="Screen recording of the 10-Minute City tool comparing walking, cycling, car and transit reach in London, Amsterdam and Los Angeles."
          >
            <source src="/videos/ten-minute-city.mp4" type="video/mp4" />
            Your browser does not support embedded video. The story below
            describes what the recording shows.
          </video>
        </v-col>
      </v-row>

      <v-row class="portfolio-row mt-10">
        <v-col cols="12" lg="9">
          <h2 class="text-h2 mb-5">London</h2>
          <p>
            Driving reach is surprisingly balanced against transit and
            cycling, stretching only about 1.2x to 1.5x further.
          </p>
        </v-col>
      </v-row>

      <v-row class="portfolio-row mt-10">
        <v-col cols="12" lg="9">
          <h2 class="text-h2 mb-5">Amsterdam</h2>
          <p>
            Cycling frequently beats driving, claiming up to 1.2x to 2x more
            area within 10 minutes thanks to bike priority and car-free zones.
          </p>
        </v-col>
      </v-row>

      <v-row class="portfolio-row mt-10">
        <v-col cols="12" lg="9">
          <h2 class="text-h2 mb-5">Auto-centric US cities</h2>
          <p>
            In US cities built around the car, driving remains undisputed king,
            throwing out accessibility polygons 5x or more the size of walking's
            within the same 10 minutes.
          </p>
        </v-col>
      </v-row>

      <v-row class="portfolio-row mt-10">
        <v-col cols="12" lg="9">
          <div class="data-note">
            <p>
              Ultimately, a 10-minute map isn't just geometry. It's a mirror for
              urban planning policies and priorities.
            </p>
          </div>
        </v-col>
      </v-row>

      <v-row class="portfolio-row mt-6 mb-10">
        <v-col cols="12">
          <div class="credit">
            <p class="mb-2"><strong>Tools &amp; datasets</strong></p>
            <ul>
              <li><strong>Valhalla:</strong> routing engine</li>
              <li><strong>OpenStreetMap</strong> data</li>
              <li><strong>MapLibre GL, TurfJS and React</strong></li>
            </ul>
            <a
              href="https://www.linkedin.com/posts/charmynemamador_urbanplanning-30daymapchallenge-gis-ugcPost-7525164790508457984-NXb-/"
              target="_blank"
              rel="noopener"
            >
              Originally posted on LinkedIn
              <i class="mdi mdi-open-in-new" aria-hidden="true"></i>
            </a>
          </div>
        </v-col>
      </v-row>
    </v-container>
  </div>
</template>

<script>
export default {
  name: "TenMinuteCity",
  setup() {
    useHead({
      title: "What can you actually claim in 10 minutes?",
      meta: [
        {
          name: "description",
          content:
            "10-minute accessibility isochrones for walking, cycling, driving and transit in London, Amsterdam and US cities show how transport design shapes daily reach.",
        },
      ],
    });
  },
};
</script>

<style lang="scss" scoped>
.demo-video {
  display: block;
  width: 100%;
  border-radius: 4px;
  background: #0b0b0b;
}

.data-note {
  padding: 24px;
  border-radius: 4px;
  background: #f4f8fa;

  p {
    margin-bottom: 0;
  }
}

.credit {
  font-size: 14px;
  line-height: 1.6;
  color: #8d97ad;

  ul {
    padding-left: 20px;
    margin-bottom: 16px;
  }

  li {
    margin-bottom: 4px;
  }
}
</style>
