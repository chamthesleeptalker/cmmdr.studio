<template>
  <div>
    <Banner2 />
    <Feature3 :feature="featureDataViz" />
    <Portfolio :works="portfolio['dataViz']['works']" />

    <Feature3 :feature="featureProjects" />

    <Portfolio :works="productGisDev" />
  </div>
</template>

<script>
import { portfolio } from "~/data/portfolio";

export default {
  setup() {
    useHead({
      title: "Charmyne Mamador",
      meta: [
        {
          name: "description",
          content:
            "Charmyne Mamador — energy engineer, information designer, visualization developer and product manager. Data visualization, data stories, geospatial products and mapping communities.",
        },
      ],
    });
  },

  data() {
    return {
      portfolio,
      productGisDev: [
        ...portfolio["product"]["works"],
        ...portfolio["gisDev"]["works"],
      ],
      featureDataViz: {
        chip1: "Data Portrait",
        chip2: "Latest",
        title: "Flowers and Tracks: A visual and cartographic exploration",
        shortDesc: `A visual comparison of typhoon tracks and with the beautiful sakura`,
        to: "/flowers-and-tracks",
        img: "/images/features/3/feat-img.jpg",
      },
      featureProjects: {
        chip1: "Product",
        chip2: "App Development",
        title: "ElasticDocs, AI-powered Intuitive Knowledge Container",
        shortDesc:
          "ElasticDocs is Iraya's flagship products that optimizes an organization's knowledge investment by making it searchable and usable than ever.",
        to: "/projects/elasticdocs-iraya",
        img: "/images/features/3/elasticdocs.png",
      },
    };
  },
};
</script>
