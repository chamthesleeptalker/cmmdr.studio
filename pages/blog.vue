<template>
  <div>
    <Feature3 :feature="featuredBlog" />
    <Blog :blogs="blogList" />
  </div>
</template>

<script>
import { blogs } from "~/data/blog";
import Blog from "~/components/blogs/Blog.vue";

export default {
  components: { Blog },
  setup() {
    useHead({
      title: "Blog",
      meta: [
        {
          name: "description",
          content:
            "Events, reviews, experiments and community updates from Charmyne Mamador and Ausome Maps.",
        },
      ],
    });
  },

  data() {
    return {
      featuredBlog: {
        chip1: "Community",
        chip2: "Latest",
        title: blogs[0].title,
        shortDesc: blogs[0].desc,
        to: blogs[0].page,
        img: blogs[0].src,
      },
      blogList: blogs.slice(1),
    };
  },
};
</script>
