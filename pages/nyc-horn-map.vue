<template>
  <div>
    <v-container>
      <v-row class="portfolio-row mb-8 pt-20">
        <v-col cols="12" lg="9">
          <h1 class="text-h1">
            I mapped the sound that defines New York City — the car horn
          </h1>
          <p class="mt-5">
            Using NYC 311 data from January 2020 to November 2025, this series
            visualizes over 72,000 horn-related noise complaints — one of the
            city's most constant, involuntary rhythms.
          </p>
          <p>
            I set a minimum threshold of five reports to filter out background
            noise and reveal where honking shapes the city's soundscape. On
            screen, New York has always been defined by yellow cabs and
            gridlocked traffic. The data shows where that sound concentrates.
          </p>
        </v-col>
      </v-row>

      <v-row class="portfolio-row">
        <v-col cols="12">
          <horizontal-scroll class="w-100">
            <img
              v-for="scene in scenes"
              :key="scene.src"
              :src="scene.src"
              :alt="scene.alt"
              class="img-fluid"
              style="height: 600px; width: auto"
            />
          </horizontal-scroll>
          <p class="scroll-hint">
            Drag or scroll sideways to move through the story points.
          </p>
        </v-col>
      </v-row>

      <v-row class="portfolio-row mt-10">
        <v-col cols="12" lg="8">
          <h2 class="text-h2 mb-5">What the maps show</h2>
          <ul class="findings">
            <li>
              <strong>SoHo, the Bowery and the East Village</strong> form a
              dense hum at the city's core, grounding the noise in Manhattan.
            </li>
            <li>
              <strong>Midtown</strong> peaks around Hell's Kitchen and Lenox
              Hill, echoing the cinematic heart of Manhattan.
            </li>
            <li>
              <strong>Jackson Heights</strong> in Queens spikes past 1,400
              complaints in a single hex — the borough's honking epicentre.
            </li>
            <li>
              <strong>Church Avenue</strong> in central Brooklyn hums with
              persistent hotspots, while noise streaks trace Atlantic and
              Flatbush Avenues.
            </li>
            <li>
              <strong>Union Turnpike and Kissena Boulevard</strong> isn't just
              busy — it's New York's loudest.
            </li>
          </ul>
        </v-col>
      </v-row>

      <v-row class="portfolio-row mt-6 mb-10">
        <v-col cols="12">
          <div class="credit">
            <p class="mb-2"><strong>Data &amp; processing</strong></p>
            <ul>
              <li><strong>Period:</strong> January 2020 – November 2025</li>
              <li>
                <strong>Data:</strong> NYC Open Data — 311 Noise Complaints,
                filtered for Car/Truck Horn service requests
              </li>
              <li><strong>Processing:</strong> Python</li>
              <li>
                <strong>Map tiles:</strong> OpenMapTiles · OpenStreetMap
                contributors
              </li>
            </ul>
            <a
              href="https://www.facebook.com/cmmdr.studio/posts/i-mapped-the-sound-that-defines-new-york-city-the-car-horn-using-nyc-311-data-fr/1001018999289595/"
              target="_blank"
              rel="noopener"
            >
              Originally posted on Facebook
              <i class="mdi mdi-open-in-new" aria-hidden="true"></i>
            </a>
          </div>
        </v-col>
      </v-row>
    </v-container>
  </div>
</template>

<script>
const scenes = [
  {
    src: "/images/work/nyc-horns/soho.jpg",
    alt: "Hex map of car horn complaints around SoHo, the Bowery and the East Village, captioned 'grounding the noise in Manhattan'.",
  },
  {
    src: "/images/work/nyc-horns/midtown.jpg",
    alt: "Hex map of car horn complaints in Midtown, captioned 'Midtown peaks in areas like Hell's Kitchen and Lenox Hill'.",
  },
  {
    src: "/images/work/nyc-horns/jackson-heights.jpg",
    alt: "Hex map of car horn complaints near Jackson Heights, with one hex past 1,400 complaints.",
  },
  {
    src: "/images/work/nyc-horns/church-ave.jpg",
    alt: "Hex map of car horn complaints along Church Avenue in Brooklyn, captioned 'persistent hotspots'.",
  },
  {
    src: "/images/work/nyc-horns/atlantic-flatbush.jpg",
    alt: "Hex map showing car horn noise streaks along Atlantic and Flatbush Avenues.",
  },
  {
    src: "/images/work/nyc-horns/hudson-heights.jpg",
    alt: "Hex map of car horn complaints in Hudson Heights, with quiet voids around the river parks.",
  },
  {
    src: "/images/work/nyc-horns/union-turnpike.jpg",
    alt: "Hex map around Union Turnpike and Kissena Boulevard, captioned as New York's loudest area.",
  },
];

export default {
  name: "NycHornMap",
  setup() {
    useHead({
      title: "I mapped the sound that defines New York City",
      meta: [
        {
          name: "description",
          content:
            "Over 72,000 car horn complaints from NYC 311, mapped from 2020 to 2025, reveal where honking concentrates across Manhattan, Queens and Brooklyn.",
        },
      ],
    });
  },
  data() {
    return { scenes };
  },
};
</script>

<style lang="scss" scoped>
.scroll-hint {
  margin-top: 12px;
  margin-bottom: 0;
  font-size: 14px;
  color: #8d97ad;
}

.findings {
  padding-left: 20px;

  li {
    margin-bottom: 14px;
    line-height: 1.6;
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
