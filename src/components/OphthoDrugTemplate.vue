<template>
  <v-dialog v-model="dialog" width="500">
    <template #activator="{ props: dialogProps }">
      <v-tooltip location="top">
        <template #activator="{ props: tooltipProps }">
          <v-btn v-bind="mergeProps(dialogProps, tooltipProps)" variant="text">Templates</v-btn>
        </template>
        <span>
          Want a quick and dirty template for a specific ophthalmic condition?
          <br>If you know what you're doing click the below button:
        </span>
      </v-tooltip>
    </template>
    <v-card>
      <v-card-title class="bg-grey-lighten-2 text-wrap text-title-large">
        Make sure you're confident of the diagnosis (category of template to be applied). Template will be appended to instructions.
      </v-card-title>
      <v-expansion-panels>
        <v-expansion-panel v-for="(value, key) in templates" :key="key" :title="key">
          <v-expansion-panel-text>
            {{ value.description }}
            <v-radio-group v-model="eye" inline hide-details class="mt-2">
              <v-radio label="OD" value="OD"></v-radio>
              <v-radio label="OS" value="OS"></v-radio>
              <v-radio label="OU" value="OU"></v-radio>
            </v-radio-group>
            <div class="d-flex justify-end">
              <v-btn color="primary" variant="text" @click="appendDrugList(key)">Add {{ key }} Template</v-btn>
            </div>
          </v-expansion-panel-text>
        </v-expansion-panel>
      </v-expansion-panels>
    </v-card>
  </v-dialog>
</template>

<script>
import { mergeProps } from "vue";
import templates from "../assets/Templates.json";

export default {
  emits: ["append-to-drug-list"],
  data() {
    return {
      dialog: false,
      eye: "",
      templates
    };
  },
  methods: {
    mergeProps,
    appendDrugList(condition) {
      this.dialog = false;
      this.$emit("append-to-drug-list", {
        name: condition,
        eye: this.eye,
        drugs: this.templates[condition],
        ecollar: this.templates[condition].ecollar
      });
    }
  }
};
</script>
