<template>
  <div>
    <v-container>
      <v-row class="portfolio-row mb-10 pt-20">
        <v-col cols="12" lg="9">
          <h1 class="text-h1">
            What does a decade of nighttime satellite data tell us about a
            nation's spatial footprint?
          </h1>
          <p class="mt-5">
            Looking at Japan's Tokaido–Sanyo corridor from space, human
            settlement doesn't sprawl: it is caged by infrastructure. Using
            NASA's Black Marble yearly composites (VNP46A4), I mapped the
            1,000-kilometer continuous belt of radiance stretching from Greater
            Tokyo all the way to Hakata in Fukuoka.
          </p>
          <p>
            Overlaying Japan's rail network onto the radiance layers highlights
            a compelling pattern: transit infrastructure doesn't disperse the
            population — it services the natural pull of workers inward toward
            major economic engines.
          </p>
        </v-col>
      </v-row>

      <v-row class="portfolio-row">
        <v-col cols="12">
          <figure class="scene">
            <img
              src="/images/work/japan-nighttime/glow-2016.jpg"
              class="img-fluid"
              alt="Nighttime lights across Japan's Pacific coast in 2016, from Tokyo Bay to Hakata, with Osaka, Nagoya and Tokyo labelled."
            />
          </figure>
        </v-col>
      </v-row>

      <v-row class="portfolio-row mt-10">
        <v-col cols="12" lg="9">
          <h2 class="text-h2 mb-5">Labour market gravity</h2>
          <p>
            Overlaying the rail network exposes how job markets dictate spatial
            density. Instead of dispersing people, transit infrastructure acts
            as a high-capacity lifeline, servicing the natural concentration of
            workers pulling inward toward major urban engines.
          </p>
        </v-col>
      </v-row>

      <v-row class="portfolio-row mt-4">
        <v-col cols="12">
          <figure class="scene">
            <img
              src="/images/work/japan-nighttime/skeleton-2016.jpg"
              class="img-fluid"
              alt="The 2016 radiance layer with railway lines overlaid, highlighting the JR Tokaido and Sanyo Shinkansen corridors."
            />
          </figure>
        </v-col>
      </v-row>

      <v-row class="portfolio-row mt-10">
        <v-col cols="12" lg="9">
          <h2 class="text-h2 mb-5">Metropolitan densification</h2>
          <p>
            Between 2016 and 2025, core nodes including Tokyo, Nagoya, Kansai
            and Fukuoka show intensified radiance — economic activity and
            population continuing to pull inward, driven by transit-oriented
            urban renewal.
          </p>
        </v-col>
      </v-row>

      <v-row class="portfolio-row mt-4">
        <v-col cols="12">
          <figure class="scene">
            <img
              src="/images/work/japan-nighttime/hubs-2025.jpg"
              class="img-fluid"
              alt="Nighttime lights across Japan in 2025, with Tokyo, Nagoya, Osaka and Hakata burning brighter than in 2016."
            />
          </figure>
        </v-col>
      </v-row>

      <v-row class="portfolio-row mt-10">
        <v-col cols="12" lg="9">
          <h2 class="text-h2 mb-5">The peripheral fade</h2>
          <p>
            Away from the main high-speed lines, secondary rail branches
            threading through interior mountains show stable or dimming
            signatures as demographic contraction accelerates. Regional
            activity pulls back toward the Shinkansen trunk lines.
          </p>
        </v-col>
      </v-row>

      <v-row class="portfolio-row mt-4">
        <v-col cols="12">
          <figure class="scene">
            <img
              src="/images/work/japan-nighttime/fade-2025.jpg"
              class="img-fluid"
              alt="Secondary railway branches into Japan's interior mountains, where the 2025 light signature stabilises or thins compared with the main corridor."
            />
          </figure>
        </v-col>
      </v-row>

      <v-row class="portfolio-row mt-10">
        <v-col cols="12" lg="9">
          <div class="data-note">
            <p>
              A nighttime light map isn't just a visual representation of
              electricity. It is a clear footprint of labour economics,
              physical geography and transit-bound urban density.
            </p>
          </div>
        </v-col>
      </v-row>

      <v-row class="portfolio-row mt-6 mb-10">
        <v-col cols="12">
          <div class="credit">
            <p class="mb-2"><strong>Data &amp; tools</strong></p>
            <ul>
              <li>
                <strong>Nighttime lights:</strong> NASA Earthdata / LAADS DAAC,
                VIIRS Black Marble Yearly L3 Composite (VNP46A4 V2.0)
              </li>
              <li>
                <strong>Railway network:</strong> Humanitarian OpenStreetMap
                Team (HOT) via Humanitarian Data Exchange (HDX)
              </li>
              <li><strong>GIS tools:</strong> QGIS</li>
            </ul>
            <a
              href="https://www.linkedin.com/posts/charmynemamador_30daymapchallenge-gis-spatialanalysis-ugcPost-7525754053578907648-g6gf/"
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
  name: "JapanNighttimeLights",
  setup() {
    useHead({
      title: "What does nighttime satellite data reveal about Japan?",
      meta: [
        {
          name: "description",
          content:
            "A decade of NASA Black Marble nighttime lights along Japan's Tokaido–Sanyo corridor shows densifying metropolitan hubs, a fading periphery, and a settlement pattern shaped by rail.",
        },
      ],
    });
  },
};
</script>

<style lang="scss" scoped>
.scene {
  margin: 0 0 8px;

  img {
    border-radius: 4px;
  }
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
