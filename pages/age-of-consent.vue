<template>
  <div>
    <v-container>
      <v-row class="portfolio-row mb-8 pt-20">
        <v-col cols="12" lg="9">
          <h1 class="text-h1">
            What does the world agree on about the age of consent?
          </h1>
          <p class="mt-5">
            After looking into the age of mothers in the Philippines, I moved
            on to a related topic: the age of consent. Data for this one is
            much harder to find than the former. The best aggregation I found
            was on Wikipedia, so I used it as my starting point — the linked
            references on the data table are worth checking if you want to
            verify anything.
          </p>
          <p>
            One important note: laws and policies are reviewed case by case and
            will keep changing, so please treat these charts as a snapshot.
          </p>
        </v-col>
      </v-row>

      <v-row class="portfolio-row">
        <v-col cols="12" lg="9">
          <h2 class="text-h2 mb-5">Reading the numbers</h2>
          <p>
            I'm not an expert, and I learned a lot just trying to make sense of
            the terms:
          </p>
          <ul class="definitions">
            <li>
              <strong>Unrestricted age of consent</strong> — the number I
              charted. It's the age from which someone is deemed able to
              consent to sex with anyone at or above the age of consent, or the
              marriageable age where marriage is required. In other words, the
              age at which no special conditions apply.
            </li>
            <li>
              <strong>Age-based and authority-based restrictions</strong> — many
              places set a lower age that applies only when the partner is
              close in age (often called a "Romeo and Juliet" clause), and a
              higher age when the partner holds a position of authority or
              trust.
            </li>
            <li>
              <strong>Marriage requirements</strong> — some countries only
              allow sex within marriage, so the legal number is really the
              marriageable age.
            </li>
          </ul>
        </v-col>
      </v-row>

      <v-row class="portfolio-row mt-10">
        <v-col cols="12" lg="9">
          <h2 class="text-h2 mb-5">Worldwide</h2>
          <p>
            Most of Europe sets the unrestricted age at 18, while Africa and
            Asia are split between 18 and 15–16. Bahrain and Cameroon are the
            outliers at 21. These are male ages, but for heterosexual partners
            they apply to females too, apart from six jurisdictions.
          </p>
        </v-col>
      </v-row>

      <v-row class="portfolio-row mt-4">
        <v-col cols="12">
          <div class="chart">
            <flourish-chart id="31161355" type="hierarchy" />
          </div>
        </v-col>
      </v-row>

      <v-row class="portfolio-row mt-10">
        <v-col cols="12" lg="9">
          <h2 class="text-h2 mb-5">Some exceptions</h2>
          <p>
            Kiribati, Kuwait, Libya, Papua New Guinea, Qatar and Sudan set
            different ages for females and males. Four of them require
            marriage.
          </p>
        </v-col>
      </v-row>

      <v-row class="portfolio-row mt-4">
        <v-col cols="12">
          <div class="chart">
            <flourish-chart id="31166814" type="scatter" />
          </div>
        </v-col>
      </v-row>

      <v-row class="portfolio-row mt-10">
        <v-col cols="12" lg="9">
          <h2 class="text-h2 mb-5">The United States</h2>
          <p>
            There's no single national number. Each state and territory sets its
            own: 29 of 55 set it at 18, another 18 set it at 16, and a few go
            higher. Other countries like Mexico and Australia have varying
            numbers within their jurisdictions too.
          </p>
        </v-col>
      </v-row>

      <v-row class="portfolio-row mt-4">
        <v-col cols="12">
          <div class="chart">
            <flourish-chart id="31162720" type="hierarchy" />
          </div>
        </v-col>
      </v-row>

      <v-row class="portfolio-row mt-10">
        <v-col cols="12" lg="9">
          <div class="data-note">
            <p>
              Across all of it, 18 and 16 are the unrestricted ages that show up
              most often. Roughly half of the jurisdictions in the dataset are
              at 18, and about a third are at 16.
            </p>
          </div>
        </v-col>
      </v-row>

      <v-row class="portfolio-row mt-6 mb-10">
        <v-col cols="12">
          <div class="credit">
            <p class="mb-2">
              <strong>Source:</strong>
              <a
                href="https://en.wikipedia.org/wiki/Age_of_consent_by_country"
                target="_blank"
                rel="noopener"
                >Wikipedia — Age of consent by country</a
              >.
            </p>
            <p class="mb-0">
              Laws and policies are reviewed case by case and keep changing —
              treat these charts as a snapshot, not legal advice.
            </p>
          </div>
        </v-col>
      </v-row>
    </v-container>
  </div>
</template>

<script>
export default {
  name: "AgeOfConsent",
  setup() {
    useHead({
      title: "What does the world agree on about the age of consent?",
      meta: [
        {
          name: "description",
          content:
            "A snapshot of unrestricted ages of consent around the world and across US states and territories, charted from Wikipedia data. 18 and 16 dominate.",
        },
      ],
    });
  },
};
</script>

<style lang="scss" scoped>
.definitions {
  padding-left: 20px;

  li {
    margin-bottom: 14px;
    line-height: 1.6;
  }
}

.chart {
  max-width: 760px;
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
}
</style>
