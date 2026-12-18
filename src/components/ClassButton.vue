<template>
  <v-btn
    class="bigButton"
    @click="$emit('select-class', drugclass)"
    @mouseover="$emit('change-info', index)"
  >
    <slot></slot>
  </v-btn>
</template>

<script>
export default {
  props: {
    drugclass: { type: String, required: true },
    index: { type: Number, required: true }
  },
  emits: ["select-class", "change-info"]
};
</script>
