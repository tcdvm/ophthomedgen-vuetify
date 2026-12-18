<template>
  <v-app>
    <v-app-bar>
      <v-app-bar-title class="text-uppercase">
        <span>Ophtho</span>
        <span class="font-weight-light">Drugs</span>
      </v-app-bar-title>
      <template #append>
        <v-btn variant="text" class="d-none d-sm-flex" href="https://vetophtho.org" target="_blank">Ophtho Notes</v-btn>
        <v-btn variant="text" class="d-none d-sm-flex" href="https://templates.vetophtho.org" target="_blank">Templates</v-btn>
        <v-dialog v-model="instructions" max-width="1220">
          <template #activator="{ props }">
            <v-btn v-bind="props" color="primary" variant="flat" class="ml-2 mr-4">Instructions</v-btn>
          </template>
          <v-card>
            <v-card-title class="bg-grey-lighten-2">How to use this website</v-card-title>
            <v-card-text>
              <v-carousel height="650" hide-delimiter-background color="primary">
                <v-carousel-item v-for="src in items" :key="src" :src="src" />
              </v-carousel>
            </v-card-text>
          </v-card>
        </v-dialog>
      </template>
    </v-app-bar>

    <v-main>
      <v-container fluid>
        <OphthoMedGen />
      </v-container>
      <v-dialog v-model="feedback" max-width="640" transition="dialog-bottom-transition">
        <iframe
          src="https://docs.google.com/forms/d/e/1FAIpQLSdbYYXcdItvIEffPYIsCCZWqO5fco73W_YVTKrQW75gH7FiyQ/viewform?embedded=true"
          width="640"
          height="751"
          frameborder="0"
          marginheight="0"
          marginwidth="0"
        >Loading...</iframe>
      </v-dialog>
    </v-main>

    <v-footer color="grey-lighten-3" class="flex-grow-0 flex-wrap justify-space-between ga-2 px-8">
      <span class="text-title-medium text-grey-darken-1">
        Website by <strong>Thomas Chen</strong>, University of Tennessee
      </span>
      <v-btn variant="text" size="small" class="text-grey-darken-1" @click="feedback = true">
        Something broken? Have feedback?
      </v-btn>
    </v-footer>
  </v-app>
</template>

<script>
import OphthoMedGen from "./components/OphthoMedGen.vue";

export default {
  name: "App",
  components: { OphthoMedGen },
  data() {
    return {
      instructions: false,
      feedback: false,
      items: [
        "instructions/instructions1.png",
        "instructions/instructions2.png",
        "instructions/instructions3.png",
        "instructions/instructions4.png",
        "instructions/instructions5.png",
        "instructions/instructions6.png",
        "instructions/instructions7.png",
        "instructions/typing_cat.gif"
      ]
    };
  }
};
</script>

<style>
/* Underline links in text, but not buttons that are links. */
a:not(.v-btn) {
  text-decoration: underline;
}
</style>
