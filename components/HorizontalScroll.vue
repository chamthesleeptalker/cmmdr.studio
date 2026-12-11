<template>
  <div
    ref="scroller"
    class="horizontal-scroll"
    tabindex="0"
    role="region"
    aria-label="Image gallery: scroll horizontally"
    @pointerdown="onPointerDown"
    @pointermove="onPointerMove"
    @pointerup="onPointerUp"
    @pointercancel="onPointerUp"
    @dragstart.prevent
    @keydown.left.prevent="scrollBy(-360)"
    @keydown.right.prevent="scrollBy(360)"
  >
    <slot />
  </div>
</template>

<script setup>
const scroller = ref(null);
let startX = 0;
let startLeft = 0;
let dragging = false;

function onPointerDown(event) {
  if (event.pointerType !== "mouse") return;
  dragging = true;
  startX = event.clientX;
  startLeft = scroller.value.scrollLeft;
  scroller.value.setPointerCapture(event.pointerId);
}

function onPointerMove(event) {
  if (!dragging) return;
  scroller.value.scrollLeft = startLeft - (event.clientX - startX);
}

function onPointerUp(event) {
  if (!dragging) return;
  dragging = false;
  try {
    scroller.value.releasePointerCapture(event.pointerId);
  } catch {}
}

function scrollBy(offset) {
  scroller.value.scrollBy({ left: offset, behavior: "smooth" });
}
</script>

<style lang="scss">
.horizontal-scroll {
  overflow-x: auto;
  overflow-y: hidden;
  white-space: nowrap;
  -webkit-overflow-scrolling: touch;
  cursor: grab;
  user-select: none;
  scrollbar-width: thin;

  &:active {
    cursor: grabbing;
  }
}

// On phones the strip was ~one viewport tall in the old build; without this
// the inline 600px height on the crowd2map images squashes them.
@media (max-width: 767px) {
  .horizontal-scroll img {
    height: min(600px, 92vw) !important;
    width: auto !important;
    max-width: none !important;
  }
}
</style>
