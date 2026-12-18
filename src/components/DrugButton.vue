<template>
  <v-btn class="bigButton" @click="$emit('select-drug')" @mouseover="$emit('change-info')">
    <slot></slot>
  </v-btn>
</template>

<script>
export default {
  emits: ["select-drug", "change-info"]
};
</script>
