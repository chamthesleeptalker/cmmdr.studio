<template>
  <div>
    <v-container class="mt-5">
      <v-row>
        <v-col cols="12" lg="2" class="toc-col">
          <nav class="about-toc" aria-label="About this page">
            <p class="toc-title">On this page</p>
            <a
              v-for="section in sections"
              :key="section.id"
              :href="`#${section.id}`"
              class="toc-link"
              :class="{ 'toc-link-active': activeSection === section.id, 'toc-sublink': section.nested }"
              :aria-current="activeSection === section.id ? 'location' : undefined"
            >
              {{ section.label }}
            </a>
          </nav>
        </v-col>
        <v-col cols="12" lg="10" class="main-col">
          <div id="about" class="about-section">
            <v-row>
              <h1 class="mt-5">
                Hey there👋, I'm Cham!
              </h1>
              <br>
            </v-row>
            <v-row>
              <v-col cols="4">
                <v-img :src="'/images/about-me/1.jpg'" height="100%"></v-img>
              </v-col>
              <v-col cols="4">
                <v-img :src="'/images/about-me/2.jpg'" height="100%"></v-img>
              </v-col>
              <v-col cols="4">
                <v-img :src="'/images/about-me/3.jpg'" height="100%"></v-img>
              </v-col>
            </v-row>
            <v-row>
              <p>
                I'm a creative technologist and information designer who builds and supports technology for energy,
                geospatial and space systems, and turns complex data into products and customer outcomes people can use.
                Over the past decade I've worked across research, startups and global product teams, with a geospatial
                perspective throughout.
              </p>
              <p>
                Most recently, I was a Data Visualization Specialist at Canva (Flourish) from January 2024 to November
                2026, where I was the map domain expert on the Content and Education team. I trained enterprise and
                publisher customers, created data storytelling education content and chart guides, and built Python and
                AI-assisted workflows for map templates, analytics and scaled enablement.
              </p>
              <p>
                Before that, I was a founding team member at Iraya Energies, a Filipina-led Petronas venture startup,
                moving from software engineering to UX design, product design and product innovation, and leading the
                launch of its first SaaS product, Data Atelier. Earlier, I built webGIS front ends for satellite, tidal
                energy, sugarcane, hydropower and reforestation work at UP Diliman, PHL-Microsat, PhilSHORE, SRA and
                FilGeosolutions.
              </p>
              <p>
                I'm currently an independent consultant, building a renewable energy project application platform for a
                Philippine government client. In 2026, I delivered the “30 Maps in 3 Hours” workshop and co-presented
                “Developing an ocean renewable energy platform with FOSS4G” at FOSS4G Hiroshima.
              </p>
              <p>
                My work has been recognized as a 2020 Asian Development Bank (ADB) World Statistics Day data visualization
                and storytelling prizewinner for Trees of Innovation, and as a finalist in ADB's Visualizing Climate Change
                and Resilience Challenge with Flowers and Tracks. I was also named a Women Leader of the Year awardee for
                the Philippines at the 2024 Open Mapping Women Awards, and represented the Philippines as a YSEALI
                Technology and Creative Artificial Intelligence Fellow in 2023.
              </p>
              <p>
                I'm passionate about data and how design and technology can transform it into actionable insights, a
                usable product, a data story, a visualization, an art piece, and many more. I believe that design
                thinking provides an effective framework for providing human-centered solutions to the simplest yet
                wickedest of problems.
              </p>
              <p>
                I co-founded GeoLadiesPH, a community pushing to make space for women in mapping in the Philippines, and
                am a 2022 recipient of the Humanitarian OpenStreetMap Team and Open Mapping Hub Asia-Pacific's She Leads
                and She Inspires grant. As founder and project lead of Ausome Maps Philippines (ausomemaps.org) from
                February 2023 to January 2024, I led an initiative to map on OpenStreetMap all the schools with SPED
                classes, physical, speech and occupational therapy clinics, and other institutions geared towards the
                development of differently abled Filipinos. We reached 500+ students, professionals and families, trained
                97 students through the Make the Map Ausome workshop and validated 70% of national therapy-center
                datasets, and presented the project at FOSS4G-Asia 2023.
              </p>
            </v-row>
          </div>

          <div id="experience" class="about-section experience-section">
            <div class="mb-10 d-flex flex-wrap ga-2">
              <v-btn
                v-for="category in categories"
                :key="category.key"
                :variant="activeCategory == category.key ? 'flat' : 'text'"
                color="black"
                @click="activeCategory = category.key"
              >
                {{ category.label }}
              </v-btn>
            </div>
            <br>
            <h1 class="mt-5">
              Cham, the <i>{{ aboutCategories[activeCategory]['role'] }}!</i>
            </h1>
            <v-container>
              <v-row class="pa-2">
                <p>{{ aboutSummary[activeCategory] }}</p>
              </v-row>
            </v-container>
            <v-container>
              <h2>Relevant Works</h2>
              <v-row
                v-for="workItem in aboutWorkItems[activeCategory]"
                :key="workItem.title"
                class="pa-3 mt-3 mb-5"
              >
                <h4 class="p-full-line"><b>{{ workItem.title }}</b></h4>
                <p class="p-full-line"><i>{{ workItem.subtitle }}, {{ workItem.type }}</i></p>
                <p v-for="workDesc in workItem.desc" :key="workDesc" class="p-full-line">{{ workDesc }}</p>
                <p v-if="workItem.tools_tech != ''" class="p-full-line">
                  <b><i>Tools & tech: {{ workItem.tools_tech }}</i></b>
                </p>
                <p v-if="workItem.award != ''" class="p-full-line"><b>Award: </b>{{ workItem.award }}</p>
              </v-row>
            </v-container>
          </div>

          <v-container>
            <v-row>
              <v-container id="education" class="about-section">
                <h2 class="pt-5 mb-6">Education</h2>
                <v-row class="pa-2 pt-3 pb-3">
                  <v-row v-for="education in aboutEducation" :key="education.degree" class="pa-2 mb-2 mt-2">
                    <h4 class="p-full-line mb-0"><b><i>{{ education.degree }}</i></b></h4>
                    <p v-if="education.desc != ''" class="p-full-line mb-0">{{ education.desc }}</p>
                    <p class="p-full-line mb-0">{{ education.school }}</p>
                    <p v-if="education.date" class="p-full-line mb-0"><i>{{ education.date }}</i></p>
                  </v-row>
                </v-row>
                <h3 class="pt-5 mb-4">Certificates</h3>
                <v-row class="pa-2 pt-1 pb-3">
                  <v-row v-for="certificate in aboutCertificates" :key="certificate.title" class="pa-2 mb-2 mt-2">
                    <h4 class="p-full-line mb-0"><b><i>{{ certificate.title }}</i></b></h4>
                    <p class="p-full-line mb-0">{{ certificate.school }}</p>
                    <p class="p-full-line mb-0"><i>{{ certificate.date }}</i></p>
                  </v-row>
                </v-row>
              </v-container>
              <v-container id="publications" class="about-section">
                <h2 class="pt-5 mb-6">Publications</h2>
                <v-row class="pa-2 pt-3 pb-3">
                  <v-row v-for="publication in aboutPublication" :key="publication.title" class="pa-2 mb-2 mt-2">
                    <h4 class="p-full-line mb-0">
                      <b><i>
                        <a
                          v-if="publication.link"
                          :href="publication.link"
                          target="_blank"
                          rel="noopener noreferrer"
                          class="publication-link"
                        >{{ publication.title }}</a>
                        <template v-else>{{ publication.title }}</template>
                      </i></b>
                    </h4>
                    <p class="p-full-line mb-0">{{ publication.authors }}</p>
                    <p class="p-full-line mb-0">{{ publication.publication }}</p>
                    <p v-if="publication.link" class="p-full-line mb-0 mt-1">
                      <a :href="publication.link" target="_blank" rel="noopener noreferrer">
                        Read paper <i class="mdi mdi-open-in-new"></i>
                      </a>
                    </p>
                  </v-row>
                </v-row>
              </v-container>
            </v-row>
          </v-container>

          <div id="online" class="about-section">
            <h2 class="pt-5 mb-3">Published & Featured Online</h2>
            <p class="mb-8">
              A collection of talks, workshops, articles and features published by me or featuring my work around the
              web.
            </p>
            <div
              v-for="group in aboutOnline"
              :id="group.id"
              :key="group.label"
              class="mb-10 about-section"
            >
              <h3 class="mb-4">{{ group.label }}</h3>
              <v-row>
                <v-col v-for="item in group.items" :key="item.title" cols="12" md="6">
                  <v-card variant="outlined" class="h-100 pa-5">
                    <p class="text-overline mb-2">{{ item.type }} · {{ item.date }}</p>
                    <h4 class="mb-2">
                      <a :href="item.link" target="_blank" rel="noopener noreferrer" class="online-link">
                        {{ item.title }}
                      </a>
                    </h4>
                    <p class="text-subtitle-2 mb-2">{{ item.publisher }}</p>
                    <p class="mb-0">{{ item.desc }}</p>
                  </v-card>
                </v-col>
              </v-row>
            </div>
          </div>
        </v-col>
      </v-row>
    </v-container>
    <br>
  </div>
</template>

<script>
import {
  aboutWorkItems,
  aboutSummary,
  aboutEducation,
  aboutCertificates,
  aboutCategories,
  aboutPublication,
  aboutOnline,
} from "~/data/about";

export default {
  name: "about-me",
  setup() {
    useHead({
      title: "About Me",
      meta: [
        {
          name: "description",
          content:
            "Charmyne Mamador is a creative technologist and information designer working across data visualization, geospatial products and mapping communities, with experience at Canva (Flourish), Iraya Energies and Ausome Maps.",
        },
      ],
    });
  },
  data() {
    return {
      aboutWorkItems,
      aboutSummary,
      aboutEducation,
      aboutCertificates,
      aboutCategories,
      aboutPublication,
      aboutOnline,
      activeCategory: "dataViz",
      activeSection: "about",
      categories: [
        { key: "dataViz", label: "Data Viz" },
        { key: "product", label: "Product" },
        { key: "gisDev", label: "Geospatial Solutions" },
      ],
      sections: [
        { id: "about", label: "About" },
        { id: "experience", label: "Experience & Works" },
        { id: "education", label: "Education" },
        { id: "publications", label: "Publications" },
        { id: "online", label: "Published & Featured Online" },
        { id: "selected-work", label: "Selected Work", nested: true },
        { id: "features", label: "Features", nested: true },
      ],
    };
  },
  mounted() {
    window.addEventListener("scroll", this.updateActiveSection, { passive: true });
    window.addEventListener("resize", this.updateActiveSection);
    this.updateActiveSection();
  },
  beforeUnmount() {
    window.removeEventListener("scroll", this.updateActiveSection);
    window.removeEventListener("resize", this.updateActiveSection);
  },
  methods: {
    updateActiveSection() {
      const offset = 140;
      let current = this.sections[0].id;

      for (const section of this.sections) {
        const el = document.getElementById(section.id);
        if (el && el.getBoundingClientRect().top <= offset) {
          current = section.id;
        }
      }

      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      if (atBottom) {
        current = this.sections[this.sections.length - 1].id;
      }

      this.activeSection = current;
    },
  },
};
</script>
<style lang="scss" scoped>
.about-me-img {
  max-width: 70%;
}

.p-full-line {
  width: 100%;
}

.publication-link,
.online-link {
  color: inherit;
  text-decoration: underline;
  text-underline-offset: 3px;
}

.toc-col {
  order: 1;
}

.main-col {
  order: 2;
}

.about-section {
  scroll-margin-top: 110px;
}

.experience-section {
  margin-top: 48px;
}

.about-toc {
  margin-bottom: 24px;
  padding: 4px 0;
  border-left: 1px solid #e5e7ec;
}

.toc-title {
  margin: 0 0 8px 12px;
  color: #8d97ad;
  font-size: 0.68rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.toc-link {
  display: block;
  margin-left: -1px;
  padding: 4px 8px 4px 11px;
  border-left: 2px solid transparent;
  color: #5b6987;
  font-size: 0.82rem;
  line-height: 1.35;
  text-decoration: none;
}

.toc-link:hover,
.toc-link:focus-visible {
  border-left-color: currentColor;
  background-color: rgba(0, 0, 0, 0.04);
  color: #263238;
}

.toc-link.toc-link-active {
  border-left-color: #263238;
  background-color: rgba(0, 0, 0, 0.04);
  color: #263238;
  font-weight: 600;
}

.toc-sublink {
  padding-left: 22px;
  font-size: 0.78rem;
}

@media (min-width: 1280px) {
  .about-toc {
    position: sticky;
    top: 105px;
    max-height: calc(100vh - 120px);
    margin-bottom: 0;
    overflow-y: auto;
  }
}
</style>
