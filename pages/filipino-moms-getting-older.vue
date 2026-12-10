<template>
  <div>
    <v-container>
      <v-row class="portfolio-row mb-10 pt-20">
        <v-col cols="12" lg="8">
          <h1 class="text-h1">Filipino moms are getting older</h1>
          <p class="mt-5">
            Growing up, I thought people started families in their mid-20s.
            That was the norm, and it still is: moms aged 25–29 have had the
            most babies of any age group every year since 2019.
          </p>
          <p>
            But the bigger story is who is stepping back. Using UN World
            Population Prospects data, I looked at births by the age of the
            mother from 1950 to 2023.
          </p>
        </v-col>
      </v-row>

      <v-row class="portfolio-row">
        <v-col cols="12">
          <h2 class="text-h2 mb-3">Births peaked in 2010</h2>
          <p class="mb-8">
            2010 was the peak. Births in the Philippines hit their highest
            point that year, and so did births to moms aged 15–19 and 20–24.
            Since then, moms have been getting older.
          </p>
          <figure class="chart">
            <img
              src="/images/work/filipino-moms/all-ages.jpg"
              class="img-fluid"
              alt="Estimated number of births each year in the Philippines by age of mother, 1950 to 2023. Births peak in 2010, then fall across all age groups."
            />
          </figure>
        </v-col>
      </v-row>

      <v-row class="portfolio-row mt-10">
        <v-col cols="12">
          <h2 class="text-h2 mb-3">Young moms pulled back sharply</h2>
          <p class="mb-8">
            By 2023, births to moms aged 20–24 had fallen 41% from their 2010
            peak, and births to teen moms 42%. No other age group dropped as
            fast.
          </p>
          <figure class="chart">
            <img
              src="/images/work/filipino-moms/young-moms.jpg"
              class="img-fluid"
              alt="Line chart of births to mothers aged 15 to 19 and 20 to 24 in the Philippines, 1950 to 2023, showing a 42% and 41% decline after 2010."
            />
          </figure>
        </v-col>
      </v-row>

      <v-row class="portfolio-row mt-10">
        <v-col cols="12">
          <h2 class="text-h2 mb-3">The lines crossed in 2020</h2>
          <p class="mb-8">
            In 2020, the lines crossed. For the first time in decades, more
            Filipino babies were born to moms 30 and up than to moms under 25.
          </p>
          <figure class="chart">
            <img
              src="/images/work/filipino-moms/grouped.jpg"
              class="img-fluid"
              alt="Births each year grouped by mothers under 25, 25 to 29, and 30 and older, showing those 30 and older overtaking those under 25 around 2020."
            />
          </figure>
        </v-col>
      </v-row>

      <v-row class="portfolio-row mt-10">
        <v-col cols="12">
          <h2 class="text-h2 mb-3">Older moms now have a bigger share</h2>
          <p class="mb-8">
            Moms 30 and older had 32% of births in 2010. By 2023 they had 38%.
            Over the same period, moms under 25 went from 42% to 34%.
          </p>
          <figure class="chart">
            <img
              src="/images/work/filipino-moms/share.jpg"
              class="img-fluid"
              alt="Share of births to mothers 30 and older, under 25, and 25 to 29, from 1950 to 2023. Moms 30+ rise from 32% in 2010 to 38% in 2023."
            />
          </figure>
        </v-col>
      </v-row>

      <v-row class="portfolio-row mt-10">
        <v-col cols="12" lg="8">
          <div class="data-note">
            <h2 class="text-h5 mb-4">What might explain it</h2>
            <p>
              This isn't because older moms are having more babies. Births are
              down at every age. My guess is that younger women are simply
              waiting longer — many are likely spending their late teens and
              20s on school and work, building stability before starting a
              family. That's something to verify further.
            </p>
          </div>
        </v-col>
      </v-row>

      <v-row class="portfolio-row mt-6 mb-10">
        <v-col cols="12">
          <p class="credit">
            <strong>Source:</strong> UN World Population Prospects (2024),
            processed by Our World in Data.<br />
            <a
              href="https://www.facebook.com/cmmdr.studio/posts/filipino-moms-are-getting-older-growing-up-i-thought-people-started-families-in-/1159005836824243/"
              target="_blank"
              rel="noopener"
            >
              Originally posted on Facebook
              <i class="mdi mdi-open-in-new" aria-hidden="true"></i>
            </a>
          </p>
        </v-col>
      </v-row>
    </v-container>
  </div>
</template>

<script>
export default {
  name: "FilipinoMomsGettingOlder",
  setup() {
    useHead({
      title: "Filipino moms are getting older",
      meta: [
        {
          name: "description",
          content:
            "Births in the Philippines peaked in 2010. Since then younger moms have pulled back sharply, and moms 30 and older now account for 38% of births.",
        },
      ],
    });
  },
};
</script>

<style lang="scss" scoped>
.chart {
  max-width: 760px;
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
  margin-bottom: 0;
}
</style>
