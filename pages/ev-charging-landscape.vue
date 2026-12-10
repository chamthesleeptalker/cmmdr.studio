<template>
  <div>
    <v-container>
      <v-row class="portfolio-row mb-10 pt-20">
        <v-col cols="12" lg="8">
          <h1 class="text-h1">
            What does the EV charging landscape look like?
          </h1>
          <p class="mt-5">
            After spotting more EVs on the roads last week, I wondered what the
            charging landscape actually looks like. Using OpenStreetMap data, I
            mapped electric vehicle charging stations across Paris, London,
            Brussels and Berlin to explore how different cities are wiring up
            for the transition to cleaner mobility.
          </p>
          <p>
            Each dot is a charging station, coloured by network. The maps show
            how differently the four cities have built out their
            infrastructure — from dense inner-city clusters to sprawling
            curbside coverage reaching deep into the suburbs.
          </p>
        </v-col>
      </v-row>

      <v-row class="portfolio-row">
        <v-col
          v-for="city in cities"
          :key="city.name"
          cols="12"
          md="6"
        >
          <figure class="city-figure">
            <img
              :src="city.src"
              class="img-fluid city-map"
              :alt="`Charging stations across ${city.name}, coloured by network.`"
            />
            <figcaption>
              <strong>{{ city.name }}</strong> — {{ city.note }}
            </figcaption>
          </figure>
        </v-col>
      </v-row>

      <v-row class="portfolio-row mt-6">
        <v-col cols="12" lg="8">
          <h2 class="text-h2 mb-5">What stands out</h2>
          <ul class="findings">
            <li>
              <strong>Paris</strong> — a dense core of TotalEnergies and Belib
              stations, mixed with Ubeego, Mairie de Paris and smaller
              operators.
            </li>
            <li>
              <strong>London</strong> — sprawling curbside coverage from Source
              London, Ubitricity and others, extending deep into suburban
              neighbourhoods.
            </li>
            <li>
              <strong>Brussels</strong> — fragmented but expanding clusters
              powered by EnergyDrive, TotalEnergies and charge.brussels.
            </li>
            <li>
              <strong>Berlin</strong> — balanced and well distributed, where
              Berliner Stadtwerke, Be emobil and Allego share the market.
            </li>
          </ul>
        </v-col>
      </v-row>

      <v-row class="portfolio-row mt-6 mb-10">
        <v-col cols="12">
          <p class="credit">
            <strong>Data:</strong> EV charging stations and OpenMapTiles
            basemap from OpenStreetMap — © OpenStreetMap contributors
            (ODbL).<br />
            <a
              href="https://www.linkedin.com/posts/charmynemamador_30daymapchallenge-dataviz-urbanplanning-activity-7396910221513764864--soC"
              target="_blank"
              rel="noopener"
            >
              Originally posted on LinkedIn
              <i class="mdi mdi-open-in-new" aria-hidden="true"></i>
            </a>
          </p>
        </v-col>
      </v-row>
    </v-container>
  </div>
</template>

<script>
const cities = [
  {
    name: "Paris",
    src: "/images/work/ev-charging/paris.jpg",
    note: "networks led by Belib and TotalEnergies in a dense city core.",
  },
  {
    name: "London",
    src: "/images/work/ev-charging/london.jpg",
    note: "sprawling curbside coverage from Source London, Ubitricity and others extending into the suburbs.",
  },
  {
    name: "Brussels",
    src: "/images/work/ev-charging/brussels.jpg",
    note: "fragmented but expanding clusters powered by EnergyDrive, TotalEnergies and charge.brussels.",
  },
  {
    name: "Berlin",
    src: "/images/work/ev-charging/berlin.jpg",
    note: "balanced and well distributed, shared by Berliner Stadtwerke, Be emobil and Allego.",
  },
];

export default {
  name: "EvChargingLandscape",
  setup() {
    useHead({
      title: "What does the EV charging landscape look like?",
      meta: [
        {
          name: "description",
          content:
            "OpenStreetMap electric vehicle charging stations mapped across Paris, London, Brussels and Berlin, showing how each city is wiring up for cleaner mobility.",
        },
      ],
    });
  },
  data() {
    return { cities };
  },
};
</script>

<style lang="scss" scoped>
.city-figure {
  margin: 0 0 32px;

  img {
    border-radius: 4px;
  }

  figcaption {
    margin-top: 10px;
    font-size: 14px;
    line-height: 1.5;
    color: #8d97ad;
  }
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
  margin-bottom: 0;
}
</style>
