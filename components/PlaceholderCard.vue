<template>
  <div class="gallery-placeholder">
    <div class="gallery-placeholder-tile bg-extra-light">
      <i class="mdi" :class="icon" aria-hidden="true"></i>
    </div>
    <p class="gallery-placeholder-note">{{ note }}</p>
  </div>
</template>

<script>
export default {
  name: "PlaceholderCard",
  props: {
    note: { type: String, required: true },
    icon: { type: String, default: "mdi-chart-line" },
  },
};
</script>

<style lang="scss" scoped>
.gallery-placeholder-tile {
  aspect-ratio: 4 / 3;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 4px;

  i {
    font-size: 56px;
    color: #c4c8ce;
  }
}

.gallery-placeholder-note {
  margin-top: 12px;
  margin-bottom: 0;
  font-size: 14px;
  color: #8d97ad;
}
</style>
