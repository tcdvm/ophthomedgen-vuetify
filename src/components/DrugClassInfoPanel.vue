<template>
  <v-card>
    <v-img :src="image" :aspect-ratio="2.75" cover></v-img>
    <v-card-title class="text-headline-small">{{ title }}</v-card-title>
    <!-- panelText is trusted HTML from src/assets/DrugClasses.json -->
    <v-card-text><div v-html="panelText"></div></v-card-text>
    <v-card-actions v-if="seeNotesLink">
      <v-btn variant="text" color="blue" class="text-decoration-underline" :href="seeNotesLink" target="_blank">{{ seeNotesText }}</v-btn>
    </v-card-actions>
  </v-card>
</template>

<script>
export default {
  props: {
    image: { type: String, default: "" },
    title: { type: String, default: "" },
    panelText: { type: String, required: true },
    seeNotesLink: { type: String, default: "" },
    seeNotesText: { type: String, default: "" }
  }
};
</script>
