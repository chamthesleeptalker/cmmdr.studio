<template>
  <div>
    <v-container>
      <v-row class="portfolio-row mb-10 pt-20">
        <v-col cols="12" lg="6">
          <h1 class="text-h1">
            What does heat look like when mapped across a city?
          </h1>
          <p class="mt-5">
            Using satellite-derived surface temperature data, I mapped urban
            heat and cool islands across Montréal for 2016, 2020 and 2023 —
            revealing how the city's thermal footprint is shaped by land use,
            vegetation and water.
          </p>
          <p>
            Each colour shows a different side of Montréal's climate story:
            dense, industrial and built-up surfaces trap and radiate heat,
            while vegetation, tree canopies, parks and water bodies help
            regulate temperatures. The difference between these zones can
            exceed 12 °C, driven by material properties and surface
            permeability.
          </p>
          <div class="map-legend mt-6">
            <span><i class="legend-dot heat"></i> Heat islands</span>
            <span><i class="legend-dot cool"></i> Cool islands</span>
          </div>
        </v-col>
        <v-col cols="12" lg="6">
          <img
            src="/images/work/montreal-heat-islands/montreal-2023.jpg"
            class="img-fluid map-figure"
            alt="Surface temperature map of Montréal in 2023. Cool islands are blue, heat islands pink."
          />
        </v-col>
      </v-row>

      <v-row class="portfolio-row">
        <v-col cols="12">
          <h2 class="text-h2 mb-5">Three years, one pattern</h2>
          <p>
            Between 2016 and 2023 the broad thermal pattern held. Heat
            persisted around transport and industrial corridors, balanced by
            natural cool zones that stayed cool across all three snapshots.
          </p>
        </v-col>
      </v-row>

      <v-row class="mt-4">
        <v-col v-for="map in years" :key="map.year" cols="12" md="4">
          <img
            :src="map.src"
            class="img-fluid map-figure"
            :alt="`Surface temperature map of Montréal in ${map.year}: cool islands blue, heat islands pink.`"
          />
        </v-col>
      </v-row>

      <v-row class="portfolio-row mt-10">
        <v-col cols="12">
          <h2 class="text-h2 mb-5">Zooming in</h2>
          <p class="mb-8">
            The year panels below read right to left: 2016 → 2023.
          </p>

          <figure class="comparison">
            <img
              src="/images/work/montreal-heat-islands/comparison-west.jpg"
              class="img-fluid"
              alt="Three-year comparison of the west end of Montréal and the airport corridor, 2016 to 2023."
            />
            <figcaption>
              The west end and the airport corridor: heat persists where paved
              surfaces and logistics zones dominate, while Île Bizard and the
              western tip stay cool.
            </figcaption>
          </figure>

          <figure class="comparison">
            <img
              src="/images/work/montreal-heat-islands/comparison-central.jpg"
              class="img-fluid"
              alt="Three-year comparison of central and eastern Montréal, 2016 to 2023."
            />
            <figcaption>
              Central and eastern Montréal: the built-up core holds heat, with
              Parc du Mont-Royal and the river edge acting as cool anchors.
            </figcaption>
          </figure>
        </v-col>
      </v-row>

      <v-row class="portfolio-row mt-10">
        <v-col cols="12" lg="7">
          <h2 class="text-h2 mb-5">What the maps show</h2>
          <ul class="findings">
            <li>
              <strong>Western and northwestern Montréal</strong> — especially
              around YUL Airport and Saint-Laurent's industrial belt — remains
              a major heat island, dominated by paved surfaces and logistics
              zones.
            </li>
            <li>
              <strong>Senneville and Île Bizard</strong> consistently appear as
              the city's coolest areas, buffered by forest cover and
              surrounding water.
            </li>
            <li>
              <strong
                >Parc du Mont-Royal, Angrignon Park and Bois-de-Liesse Nature
                Park</strong
              >
              maintain stable cool pockets that radiate outward over time.
            </li>
          </ul>
        </v-col>
        <v-col cols="12" lg="5">
          <div class="data-note">
            <h3 class="text-h5 mb-4">From maps to policy</h3>
            <p>
              These patterns echo Montréal's 2020–2030 Climate Plan, which
              targets urban heat reduction through tree planting, green
              corridors and climate-conscious zoning — a steady move toward a
              cooler, more resilient city.
            </p>
          </div>
        </v-col>
      </v-row>

      <v-row class="portfolio-row mt-10 mb-10">
        <v-col cols="12">
          <p class="credit">
            <strong>Data:</strong>
            <a
              href="https://open.canada.ca/data/en/dataset/dbdfbdba-0725-470d-a23e-da69dbedc4e6"
              target="_blank"
              rel="noopener"
              >Urban Heat Island Maps</a
            >
            — Government and Municipalities of Québec (2016–2023).<br />
            <strong>Licence:</strong>
            <a
              href="https://www.donneesquebec.ca/licence/"
              target="_blank"
              rel="noopener"
              >Creative Commons 4.0 Attribution (CC BY 4.0 — Québec)</a
            >.<br />
            <a
              href="https://www.linkedin.com/posts/charmynemamador_30daymapchallenge-dataviz-urbanheatisland-ugcPost-7397072548972285953-JW1E/"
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
const years = [
  {
    year: "2016",
    src: "/images/work/montreal-heat-islands/montreal-2016.jpg",
  },
  {
    year: "2020",
    src: "/images/work/montreal-heat-islands/montreal-2020.jpg",
  },
  {
    year: "2023",
    src: "/images/work/montreal-heat-islands/montreal-2023.jpg",
  },
];

export default {
  name: "MontrealHeatIslands",
  setup() {
    useHead({
      title: "What does heat look like when mapped across a city?",
      meta: [
        {
          name: "description",
          content:
            "Satellite-derived surface temperature maps of Montréal for 2016, 2020 and 2023 reveal persistent heat islands, enduring cool refuges, and the link to the city's climate plan.",
        },
      ],
    });
  },
  data() {
    return { years };
  },
};
</script>

<style lang="scss" scoped>
.map-figure {
  border-radius: 4px;
}

.map-legend {
  display: flex;
  flex-wrap: wrap;
  gap: 24px;

  span {
    display: inline-flex;
    align-items: center;
    font-size: 14px;
    color: #8d97ad;
  }
}

.legend-dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  display: inline-block;
  margin-right: 8px;

  &.heat {
    background: #f4577b;
  }

  &.cool {
    background: #58aef5;
  }
}

.comparison {
  max-width: 760px;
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
  margin-bottom: 0;
}
</style>
