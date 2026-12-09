<template>
  <v-app-bar class="app-header navbar-light header1" height="85" flat>
    <v-container class="py-0 fill-height">
      <v-app-bar-nav-icon
        class="nav-toggle"
        @click="isActive = !isActive"
      />

      <div class="navigation" :class="{ 'd-block': isActive }">
        <ul class="navbar-nav">
          <li class="nav-item">
            <NuxtLink class="nav-link" to="/"> Home </NuxtLink>
          </li>
          <li class="nav-item">
            <NuxtLink class="nav-link" to="/about-me"> About Me </NuxtLink>
          </li>
          <li class="nav-item">
            <v-menu open-on-hover location="bottom end">
              <template #activator="{ props }">
                <NuxtLink class="nav-link" to="/how-do-i-make" v-bind="props">
                  My process
                </NuxtLink>
              </template>
              <v-list>
                <v-list-item to="/how-do-i-make#how-might-we" title="Design thinking" />
                <v-list-item
                  to="/how-do-i-make#craft-data-viz-story"
                  title="Crafting impactful data viz & story"
                />
              </v-list>
            </v-menu>
          </li>
          <li class="nav-item">
            <NuxtLink class="nav-link" to="/work"> Work </NuxtLink>
          </li>
          <li class="nav-item">
            <NuxtLink class="nav-link" to="/data-stories"> Data Stories </NuxtLink>
          </li>
          <li class="nav-item">
            <NuxtLink class="nav-link" to="/datasets"> Datasets </NuxtLink>
          </li>
          <li class="nav-item">
            <NuxtLink class="nav-link" to="/product"> Product </NuxtLink>
          </li>
          <li class="nav-item">
            <NuxtLink class="nav-link" to="/blog"> Blog </NuxtLink>
          </li>
        </ul>
      </div>
    </v-container>
  </v-app-bar>
</template>

<script>
export default {
  name: "Header1",
  data() {
    return {
      isActive: false,
    };
  },
};
</script>

<style lang="scss">
.blog-img {
  height: 250px;
}
</style>
