<template>
  <div>
    <div class="blog-component">
      <v-container>
        <v-row justify="center">
          <v-col cols="12" sm="10" md="9" lg="7">
            <div class="text-center">
              <h2 class="section-title font-weight-medium">Recent Blogs</h2>
              <p>
                Check out these events, reviews, experiments, features, and so
                on that I want to share with you and the community!
              </p>
            </div>
          </v-col>
        </v-row>

        <v-row class="mt-13" justify="center">
          <v-col
            v-for="blog in blogs"
            :key="blog.title"
            cols="12"
            md="6"
            lg="4"
            class="mb-15"
          >
            <v-card class="blog-card overflow-hidden">
              <div class="position-relative">
                <NuxtLink :to="blog.page">
                  <v-img :src="blog.src" alt="blog" class="blog-img" cover />
                </NuxtLink>
                <div class="date-badge bg-info-grediant">
                  {{ blog.date[0] }} <span>{{ blog.date[1] }}</span>
                </div>
              </div>
              <div class="blog-card-body">
                <NuxtLink
                  :to="blog.page"
                  class="blog-title text-decoration-none font-weight-medium font-18"
                >
                  {{ blog.title }}
                </NuxtLink>
                <p class="blog-desc">
                  {{ blog.desc }}
                </p>
                <v-btn
                  :to="blog.page"
                  variant="text"
                  class="text-themecolor blog-read"
                >
                  Read <i class="mdi mdi-arrow-right"></i>
                </v-btn>
              </div>
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </div>
  </div>
</template>

<script>
export default {
  name: "Blog",
  props: {
    blogs: Array,
  },
};
</script>

<style lang="scss">
.blog-img {
  height: 250px;
}

.v-card.blog-card {
  height: 100%;
  display: flex;
  flex-direction: column;

  .blog-card-body {
    display: flex;
    flex-direction: column;
    flex: 1 1 auto;
    padding: 24px;
  }

  .blog-title {
    display: block;
    margin-bottom: 12px;
  }

  .blog-desc {
    margin-bottom: 20px;
  }

  .blog-read {
    margin-top: auto;
    align-self: flex-start;
    padding-left: 0;
    padding-right: 0;
  }
}

@media (max-width: 599px) {
  .v-card.blog-card .blog-card-body {
    padding: 20px;
  }
}
</style>
