<template>
  <v-row>
    <v-snackbar v-model="snackbar" :color="sbcolor" :timeout="1500" location="top">
      {{ sbtext }}
      <template #actions>
        <v-btn variant="text" @click="snackbar = false">Close</v-btn>
      </template>
    </v-snackbar>

    <v-col cols="12" lg="7">
      <v-card>
        <v-tabs v-model="activeTab" bg-color="primary" slider-color="yellow">
          <v-tab value="select">Select Medications</v-tab>
          <v-tab value="enter" @click="addSelectedMed">Enter Medications</v-tab>
        </v-tabs>

        <v-tabs-window v-model="activeTab">
          <v-tabs-window-item value="select">
            <v-stepper-vertical v-model="step" hide-actions flat>
              <v-stepper-vertical-item :value="1" :complete="step > 1" title="Choose a class of medication">
                <v-row>
                  <v-col cols="12" sm="5">
                    <div class="d-flex flex-column align-start ga-2">
                      <class-button
                        v-for="(value, key) in drugClasses"
                        :key="key"
                        :drugclass="value.drugClass"
                        :index="key"
                        @select-class="selectClass"
                        @change-info="changeClassInfo"
                      >{{ value.buttonText }}</class-button>
                    </div>
                  </v-col>
                  <v-col cols="12" sm="7">
                    <drug-class-info-panel v-bind="drugClassInfo" />
                  </v-col>
                </v-row>
              </v-stepper-vertical-item>

              <v-stepper-vertical-item :value="2" :complete="step > 2" title="Choose the medication">
                <v-row>
                  <v-col cols="12" sm="5">
                    <drug-button-list
                      :drug-list="currentDrugList"
                      @select-drug="selectDrug"
                      @change-info="drugInfoUpdate"
                    />
                    <v-btn class="mt-2" color="light-blue-lighten-4" @click="prevState">
                      (esc) Go to prev step
                      <v-icon end>backspace</v-icon>
                    </v-btn>
                  </v-col>
                  <v-col cols="12" sm="7">
                    <v-card>
                      <v-card-title class="text-headline-small">{{ drugInfo.drugName }}</v-card-title>
                      <v-card-subtitle>{{ drugInfo.drugFormulation }}</v-card-subtitle>
                      <!-- Blurbs are trusted markdown from src/assets/Drugs.json -->
                      <v-card-text><div class="markdown-body" v-html="drugInfoHtml"></div></v-card-text>
                    </v-card>
                  </v-col>
                </v-row>
              </v-stepper-vertical-item>

              <v-stepper-vertical-item :value="3" :complete="step > 3" title="Choose the treated eye(s)">
                <div class="d-flex flex-wrap ga-2">
                  <v-btn v-for="(eye, i) in EYES" :key="eye" @click="selectEye(eye)">({{ i + 1 }}) {{ eye }}</v-btn>
                  <v-btn color="light-blue-lighten-4" @click="prevState">
                    (esc) Go to prev step
                    <v-icon end>backspace</v-icon>
                  </v-btn>
                </div>
              </v-stepper-vertical-item>

              <v-stepper-vertical-item :value="4" :complete="step > 4" title="Choose the frequency">
                <div class="d-flex flex-wrap ga-2">
                  <v-btn v-for="(freq, i) in FREQUENCIES" :key="freq" @click="selectFreq(freq)">({{ i + 1 }}) {{ freq }}</v-btn>
                  <v-btn color="light-blue-lighten-4" @click="prevState">
                    (esc) Go to prev step
                    <v-icon end>backspace</v-icon>
                  </v-btn>
                </div>
                <v-alert type="info" class="mt-4">
                  <strong>Need to do different frequencies of the same drug for different eyes? Change to the "Enter Medications" tab to edit the directions directly.</strong>
                </v-alert>
              </v-stepper-vertical-item>

              <v-stepper-vertical-item :value="5" title='Hit Enter or Click "Add" to add the medication'>
                <v-btn @click="addDrug">
                  (Enter) Add {{ drug.drugName }} {{ sigEye }} {{ sigFrequency }}
                  <v-icon end>add_circle</v-icon>
                </v-btn>
              </v-stepper-vertical-item>
            </v-stepper-vertical>
          </v-tabs-window-item>

          <v-tabs-window-item value="enter">
            <v-card flat>
              <v-card-title class="text-headline-small">Write Custom Medication Instructions</v-card-title>
              <v-card-text>
                <v-textarea
                  v-model="entermedsText"
                  clearable
                  variant="outlined"
                  label="Enter the medications instructions here"
                  hint="E.g. Prednisone 5 mg tablets - Please give 1 tablet orally twice daily. Side effects include... Do not stop abrupty."
                ></v-textarea>
                <v-btn @click="addCustomDrug">Submit</v-btn>
              </v-card-text>
            </v-card>
          </v-tabs-window-item>
        </v-tabs-window>
      </v-card>
    </v-col>

    <v-col cols="12" lg="5">
      <v-card class="mb-4">
        <v-card-text class="d-flex align-center ga-2 py-2 px-3">
          <h3 class="text-no-wrap">{{ activeTab === "select" ? "(E)-collar:" : "E-collar:" }}</h3>
          <v-radio-group v-model="ecollar" inline hide-details density="compact" class="ecollar">
            <v-radio value="" label="Not needed"></v-radio>
            <v-radio value="alltimes" label="At all times"></v-radio>
            <v-radio value="prn" label="When unmonitored"></v-radio>
          </v-radio-group>
        </v-card-text>
      </v-card>

      <v-card>
        <div class="d-flex flex-wrap align-center ga-2 pa-2">
          <v-btn variant="text" @click="doCopy">(Ctrl-C) Copy to Clipboard</v-btn>
          <v-btn variant="text" @click="popDrugList">Remove Last</v-btn>
          <v-btn variant="text" color="red" @click="clearDrugList">Clear All</v-btn>
          <ophtho-drug-template @append-to-drug-list="appendDrugs" />
        </div>
        <v-textarea
          ref="instructionsBox"
          class="px-4 pb-4"
          variant="solo"
          readonly
          no-resize
          hide-details
          :model-value="instructions"
          placeholder="Medication instructions here (readonly - make any needed changes after pasting)."
          rows="35"
        ></v-textarea>
      </v-card>
    </v-col>
  </v-row>
</template>

<script>
import { marked } from "marked";
import drugs from "../assets/Drugs.json";
import drugClasses from "../assets/DrugClasses.json";
import { trackEvent } from "../analytics";
import ClassButton from "./ClassButton.vue";
import DrugButtonList from "./DrugButtonList.vue";
import DrugClassInfoPanel from "./DrugClassInfoPanel.vue";
import OphthoDrugTemplate from "./OphthoDrugTemplate.vue";

const DRUGS_BY_CLASS = {
  antibiotic: drugs.Antibiotics,
  antiinflammatory: drugs.Antiinflammatories,
  glaucoma: drugs.Glaucoma,
  kcs: drugs.KCS,
  misc: drugs.Misc
};
// Number keys 1-5 pick these classes, in this order.
const CLASS_ORDER = ["antibiotic", "antiinflammatory", "glaucoma", "kcs", "misc"];
const EYES = ["OS", "OD", "OU"];
const FREQUENCIES = ["q24h", "BID", "TID", "QID", "q4h", "q2h"];

// Emoji shortcodes used in the drug blurbs.
const EMOJI = {
  cat: "🐱",
  dog: "🐶",
  exclamation: "❗",
  horse: "🐴",
  money_with_wings: "💸",
  poop: "💩",
  sparkles: "✨",
  sweat_drops: "💦",
  tongue: "👅"
};

function renderMarkdown(text) {
  const withEmoji = (text || "").replace(/:([a-z_]+):/g, (match, name) => EMOJI[name] || match);
  return marked.parse(withEmoji);
}

function toEnglish(term) {
  const english = {
    OD: "the RIGHT eye",
    OS: "the LEFT eye",
    OU: "BOTH eyes",
    q24h: "once daily",
    BID: "twice daily (approximately every 12 hours)",
    TID: "three times daily (approximately every 8 hours)",
    QID: "four times daily (approximately every 6 hours)",
    q4h: "six times daily (approximately every 4 hours)",
    q2h: "every 2 hours"
  };
  return english[term] || "";
}

export default {
  components: {
    ClassButton,
    DrugButtonList,
    DrugClassInfoPanel,
    OphthoDrugTemplate
  },
  data() {
    return {
      EYES,
      FREQUENCIES,
      drugClasses,
      entermedsText: "",
      step: 1,
      state: "chooseClass", // chooseClass, chooseDrug, chooseEye, chooseFreq, ready
      drugClass: "",
      activeTab: "select",
      ecollar: "", // "" (no cone), alltimes (at all times), prn (unmonitored or if pawing noted)
      drug: { drugName: "" },
      sigEye: "",
      sigFrequency: "",
      drugList: [],
      drugClassInfo: {
        image: "cat.png",
        title: "Hover your mouse",
        panelText:
          "<div>To display information about the class of medications as well as see links to more information from your class notes.</div>",
        seeNotesLink: "",
        seeNotesText: ""
      },
      drugInfo: {
        drugName: "Medication Information",
        drugFormulation: "",
        drugBlurb: "Hover over each drug for a little blurb on the medication and its use."
      },
      sbtext: "",
      snackbar: false,
      sbcolor: "success"
    };
  },
  computed: {
    currentDrugList() {
      return DRUGS_BY_CLASS[this.drugClass] || [];
    },
    drugInfoHtml() {
      return renderMarkdown(this.drugInfo.drugBlurb);
    },
    instructions() {
      let medicationInstructions = "";
      let numTopical = 0;

      this.drugList.forEach((item, i) => {
        let drugInstruction = this.drugList.length > 1 ? `${i + 1}. ` : "";

        if (item.drug) {
          if (item.drug.route == "topical") numTopical++;
          drugInstruction +=
            `${item.drug.drugName} ${item.drug.formulation} - Please apply ${item.drug.dose} to ` +
            `${toEnglish(item.eye)} ${toEnglish(item.frequency)}.  ${item.drug.clientInfo}\n\n`;
        } else if (item.customText) {
          drugInstruction += `${item.customText}\n\n`;
        }
        medicationInstructions += drugInstruction;
      });

      if (this.activeTab === "select") {
        if (this.step > 1)
          medicationInstructions += `\n---------------------------\n\n TO BE ADDED (${this.drugClass}): ${this.drug.drugName} ${this.sigEye} ${this.sigFrequency}\n\n------------------------------\n\n`;
      } else if (this.entermedsText) {
        medicationInstructions += `\n---------------------------\n\n TO BE ADDED: ${this.entermedsText}\n\n-----------------------------\n\n`;
      }

      if (numTopical > 1) {
        medicationInstructions +=
          "** If giving more than one topical medication in the same eye at the same time, please wait at least 5-10 minutes between each medication to allow for proper distribution and absorption; give any ointments or gels (thicker medications) LAST **\n\n";
      }

      if (this.ecollar === "alltimes") {
        medicationInstructions +=
          "** Please ensure that the cone (e-collar) is worn at ALL times, (even with eating, drinking, sleeping) in order to protect the eyes from self-trauma.**\n\n";
      } else if (this.ecollar === "prn") {
        medicationInstructions +=
          "** Please ensure that the cone (e-collar) is worn when unsupervised or if you note your pet pawing or rubbing at the eye(s) (e.g. after medications).**\n\n";
      }

      return medicationInstructions;
    }
  },
  watch: {
    instructions() {
      this.$nextTick(this.scrollToEnd);
    }
  },
  mounted() {
    window.addEventListener("keydown", this.handleKeydown);
  },
  beforeUnmount() {
    window.removeEventListener("keydown", this.handleKeydown);
  },
  methods: {
    changeClassInfo(index) {
      const { image, title, panelText, seeNotesLink, seeNotesText } = drugClasses[index];
      this.drugClassInfo = { image, title, panelText, seeNotesLink, seeNotesText };
    },
    addSelectedMed() {
      if (this.drug.drugName && this.drug.formulation) {
        this.entermedsText =
          `${this.drug.drugName} ${this.drug.formulation} - Please apply ` +
          `${this.drug.dose || "___ENTER_DRUG_DOSE___"} to ` +
          `${this.sigEye ? toEnglish(this.sigEye) : "___ENTER_EYES___"} ` +
          `${this.sigFrequency ? toEnglish(this.sigFrequency) : "___ENTER_FREQUENCY___"}.  ` +
          this.drug.clientInfo;
      }
    },
    scrollToEnd() {
      const textarea = this.$refs.instructionsBox?.$el.querySelector("textarea");
      if (textarea) textarea.scrollTop = textarea.scrollHeight;
    },
    popDrugList() {
      this.drugList.pop();
    },
    clearDrugList() {
      trackEvent("clear_list", { med_count: this.drugList.length });
      this.drugList = [];
      this.ecollar = "";
    },
    appendDrugs(drugTemplate) {
      this.ecollar = drugTemplate.ecollar || this.ecollar;
      // Copy the entries so applying a template twice (e.g. OD then OS)
      // doesn't change the eye on the first copy.
      const entries = drugTemplate.drugs.drugList.map(entry => ({ ...entry, eye: drugTemplate.eye }));
      this.drugList = this.drugList.concat(entries);
      trackEvent("add_template", {
        template_name: drugTemplate.name,
        eye: drugTemplate.eye
      });
    },
    drugInfoUpdate(index) {
      const drug = this.currentDrugList[index];
      if (!drug) return;
      this.drugInfo = {
        drugName: drug.drugName,
        drugBlurb: drug.blurb,
        drugFormulation: drug.formulation
      };
    },
    selectClass(drugclass) {
      this.drugClass = drugclass;
      this.state = "chooseDrug";
      this.step = 2;
    },
    selectDrug(index) {
      const drug = this.currentDrugList[index];
      if (!drug) return;
      this.drug = drug;
      this.state = "chooseEye";
      this.step = 3;
    },
    selectEye(eye) {
      this.sigEye = eye;
      this.state = "chooseFreq";
      this.step = 4;
    },
    selectFreq(freq) {
      this.sigFrequency = freq;
      this.state = "ready";
      this.step = 5;
    },
    resetSelection() {
      this.drug = { drugName: "" };
      this.drugClass = "";
      this.sigEye = "";
      this.sigFrequency = "";
      this.state = "chooseClass";
      this.step = 1;
    },
    addDrug() {
      this.drugList.push({
        drug: this.drug,
        eye: this.sigEye,
        frequency: this.sigFrequency
      });
      trackEvent("add_drug", {
        drug_name: this.drug.drugName,
        drug_class: this.drugClass,
        eye: this.sigEye,
        frequency: this.sigFrequency
      });
      this.resetSelection();
    },
    addCustomDrug() {
      this.drugList.push({ customText: this.entermedsText });
      trackEvent("add_custom_drug");
      this.entermedsText = "";
      this.resetSelection();
    },
    prevState() {
      const prevStep = Math.max(this.step - 1, 1);
      switch (this.state) {
        case "chooseClass":
        case "chooseDrug":
          this.resetSelection();
          this.step = prevStep;
          break;
        case "chooseEye":
          this.sigEye = "";
          this.sigFrequency = "";
          this.drug = { drugName: "" };
          this.state = "chooseDrug";
          this.step = prevStep;
          break;
        case "chooseFreq":
          this.sigEye = "";
          this.sigFrequency = "";
          this.state = "chooseEye";
          this.step = prevStep;
          break;
        case "ready":
          this.sigFrequency = "";
          this.state = "chooseFreq";
          this.step = prevStep;
          break;
      }
    },
    cycleEcollar() {
      const next = { "": "alltimes", alltimes: "prn", prn: "" };
      this.ecollar = next[this.ecollar];
    },
    handleKeydown(event) {
      // Leave typing in text boxes alone.
      const target = event.target;
      if (target.closest && target.closest("input, textarea, select, [contenteditable]")) return;

      if (event.ctrlKey && !event.metaKey && !event.altKey && event.key.toLowerCase() === "c") {
        event.preventDefault();
        this.doCopy();
        return;
      }
      if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;

      const key = event.key;
      if (key === "e") return this.cycleEcollar();
      if (key === "Escape") return this.prevState();
      if (key === "Enter") {
        if (this.state === "ready") {
          event.preventDefault();
          this.addDrug();
        }
        return;
      }

      const n = Number(key);
      if (!Number.isInteger(n) || n < 1) return;
      const i = n - 1;
      switch (this.state) {
        case "chooseClass":
          if (CLASS_ORDER[i]) this.selectClass(CLASS_ORDER[i]);
          break;
        case "chooseDrug":
          this.selectDrug(i);
          break;
        case "chooseEye":
          if (EYES[i]) this.selectEye(EYES[i]);
          break;
        case "chooseFreq":
          if (FREQUENCIES[i]) this.selectFreq(FREQUENCIES[i]);
          break;
      }
    },
    async doCopy() {
      try {
        await navigator.clipboard.writeText(this.instructions);
        trackEvent("copy_instructions", { med_count: this.drugList.length });
        this.sbtext = "Copied to clipboard!";
        this.sbcolor = "success";
      } catch {
        this.sbtext = "Couldn't copy - select the text and copy it manually.";
        this.sbcolor = "error";
      }
      this.snackbar = true;
    }
  }
};
</script>

<style scoped>
:deep(.bigButton) {
  justify-content: flex-start;
  min-width: 250px;
}

:deep(.markdown-body a) {
  text-decoration: underline;
}

:deep(.markdown-body ul) {
  padding-left: 1.5em;
}
</style>
