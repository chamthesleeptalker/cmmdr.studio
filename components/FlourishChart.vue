<template>
  <div
    class="flourish-embed"
    :class="`flourish-${type}`"
    :data-src="`visualisation/${id}?988473`"
  >
    <noscript>
      <img
        :src="`https://public.flourish.studio/visualisation/${id}/thumbnail`"
        width="100%"
        alt="chart visualization"
      />
    </noscript>
  </div>
</template>

<script>
// Flourish's embed script initialises once per page load. On client-side
// navigation it has to be re-executed so the embeds in the new page render.
let loading = false;

function loadFlourish() {
  if (loading) return;
  loading = true;
  window.FlourishLoaded = false;
  document.querySelector("script[data-flourish-embed]")?.remove();
  const script = document.createElement("script");
  script.src = "https://public.flourish.studio/resources/embed.js";
  script.async = true;
  script.dataset.flourishEmbed = "true";
  script.onload = () => {
    loading = false;
  };
  document.body.appendChild(script);
}

export default {
  name: "FlourishChart",
  props: {
    id: { type: String, required: true },
    type: { type: String, default: "chart" },
  },
  mounted() {
    loadFlourish();
  },
};
</script>

<style lang="scss" scoped>
.flourish-embed {
  min-height: 480px;
}
</style>
