<template>
  <div class="d-flex flex-column align-start ga-2">
    <drug-button
      v-for="(drug, index) in visibleDrugs"
      :key="index"
      @select-drug="$emit('select-drug', index)"
      @change-info="$emit('change-info', index)"
    >
      {{ index < 9 ? `(${index + 1})` : "" }} {{ drug.drugName }}
    </drug-button>

    <v-btn v-show="drugList && drugList.length > 6" variant="text" @click="showMore = !showMore">
      {{ showMore ? "Less" : "More" }}
      <v-icon color="blue" size="large" end>
        {{ showMore ? "keyboard_arrow_up" : "keyboard_arrow_down" }}
      </v-icon>
    </v-btn>
  </div>
</template>

<script>
import DrugButton from "./DrugButton.vue";

export default {
  components: { DrugButton },
  props: {
    drugList: { type: Array, default: () => [] }
  },
  emits: ["select-drug", "change-info"],
  data() {
    return { showMore: false };
  },
  computed: {
    visibleDrugs() {
      return this.showMore ? this.drugList : this.drugList.slice(0, 6);
    }
  }
};
</script>
