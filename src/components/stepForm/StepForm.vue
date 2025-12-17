<template>
  <div>
    <el-steps :active="currentStep" finish-status="success" align-center>
      <el-step
        v-for="(step, index) in steps"
        :key="index"
        :title="step.title"
      ></el-step>
    </el-steps>
    <div class="slots">
      <div v-if="currentStep === 0">
        <slot name="step-1"></slot>
      </div>
      <div v-if="currentStep === 1">
        <slot name="step-2"></slot>
      </div>
      <div v-if="currentStep === 2">
        <slot name="step-3"></slot>
      </div>
    </div>
    <div>
      <el-button v-if="currentStep > 0" @click="prevStep">上一步</el-button>
      <el-button type="primary" @click="nextStep">{{
        currentStep === steps.length - 1 ? "提交" : "下一步"
      }}</el-button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";

const currentStep = ref(0);
const props = defineProps(["steps", "form1", "form2", "form3"]);
const emit = defineEmits(["handleSubmit"]);
const nextStep = () => {
  const forms = [props.form1, props.form2, props.form3];
  const currentForm = forms[currentStep.value];
  currentForm.validate((valid: boolean) => {
    if (valid) {
      if (currentStep.value < props.steps.length - 1) {
        currentStep.value++;
      } else {
        emit("handleSubmit");
        console.log("提交表单");
      }
    }
  });
};
const prevStep = () => {
  if (currentStep.value > 0) {
    currentStep.value--;
  }
};
</script>

<style scoped>
.slots {
  margin: 1.5em 0;
}
</style>
