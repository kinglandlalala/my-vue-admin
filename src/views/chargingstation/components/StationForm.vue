<template>
  <el-dialog
    :model-value="dialogVisible"
    :title="title"
    width="800"
    :before-close="handleClose"
    destroy-on-close
  >
    <el-form :rules="rules" ref="formRef" :model="ruleForm">
      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="站点名称：" prop="name">
            <el-input v-model="ruleForm.name" placeholder="请输入站点名称" />
          </el-form-item>
          <el-form-item label="站点ID：" prop="id">
            <el-input
              v-model="ruleForm.id"
              placeholder="请输入站点ID"
              :disabled="disabled"
            />
          </el-form-item>
          <el-form-item label="所属城市：" prop="city">
            <el-input v-model="ruleForm.city" placeholder="请输入所属城市" />
          </el-form-item>
          <el-form-item label="站点负责人：" prop="person">
            <el-input
              v-model="ruleForm.person"
              placeholder="请输入站点负责人"
            />
          </el-form-item>
          <el-form-item label="负责人电话：" prop="tel">
            <el-input v-model="ruleForm.tel" placeholder="请输入负责人电话" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="快充数：" prop="fast">
            <el-input v-model="ruleForm.fast" placeholder="请输入快充数" />
          </el-form-item>
          <el-form-item label="慢充数：" prop="slow">
            <el-input v-model="ruleForm.slow" placeholder="请输入慢充数" />
          </el-form-item>
          <el-form-item label="充电站状态：" prop="status">
            <el-select
              v-model="ruleForm.status"
              placeholder="请选择充电站状态"
              :disabled="disabled"
            >
              <el-option label="待确认" :value="1" />
              <el-option label="使用中" :value="2" />
              <el-option label="空闲中" :value="3" />
              <el-option label="维护中" :value="4" />
              <el-option label="待维修" :value="5" />
            </el-select>
          </el-form-item>
          <el-form-item label="正在充电：" prop="now">
            <el-input
              v-model="ruleForm.now"
              placeholder="请输入正在充电的数量"
              :disabled="disabled"
            />
          </el-form-item>
          <el-form-item label="故障数：" prop="fault">
            <el-input
              v-model="ruleForm.fault"
              placeholder="请输入故障数"
              :disabled="disabled"
            />
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="handleClose">取消</el-button>
        <el-button type="primary" @click="handleSubmit"> 确认 </el-button>
      </div>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, computed, watch } from "vue";
import type { RowType } from "@/types/station";
import type { FormRules } from "element-plus";
import { useStationStore } from "@/pinia/useStationStore";
import { edit } from "@/api/chargingStation";
import { ElMessage } from "element-plus";

const title = ref("新增充电站");
const disabled = ref(false);

const props = defineProps({
  dialogVisible: {
    type: Boolean,
    default: false,
  },
});
const emit = defineEmits(["update:dialogVisible"]);

const rules = ref<FormRules<RowType>>({
  id: [{ required: true, message: "请输入站点名称", trigger: "blur" }],
  name: [{ required: true, message: "请输入站点ID", trigger: "blur" }],
  city: [{ required: true, message: "请输入所属城市", trigger: "blur" }],
  person: [{ required: true, message: "请输入站点负责人", trigger: "blur" }],
  tel: [{ required: true, message: "请输入负责人电话", trigger: "blur" }],
  fast: [{ required: true, message: "请输入快充数", trigger: "blur" }],
  slow: [{ required: true, message: "请输入慢充数", trigger: "blur" }],
  status: [{ required: true, message: "请选择充电站状态", trigger: "change" }],
  now: [{ required: true, message: "请输入正在充电的数量", trigger: "blur" }],
  fault: [{ required: true, message: "请输入故障数", trigger: "blur" }],
});
const formRef = ref();
const ruleForm = ref<RowType>({
  id: "",
  name: "",
  city: "",
  address: "",
  person: "",
  tel: "",
  fast: "",
  slow: "",
  status: 1,
  now: "",
  fault: "",
});
const stationStore = useStationStore();
const rowData = computed(() => stationStore.rowData);
watch(
  () => props.dialogVisible,
  (newVal) => {
    ruleForm.value = newVal
      ? rowData.value
      : {
          id: "",
          name: "",
          city: "",
          address: "",
          person: "",
          tel: "",
          fast: "",
          slow: "",
          status: 1,
          now: "",
          fault: "",
        };
    if (rowData.value.id) {
      title.value = "编辑充电站";
      disabled.value = true;
    } else {
      title.value = "新增充电站";
      disabled.value = false;
    }
  }
);

const handleClose = () => {
  emit("update:dialogVisible", false);
};

const handleSubmit = async () => {
  formRef.value.validate((valid: boolean) => {
    if (valid) {
      edit(ruleForm.value)
        .then((res) => {
          if (res.code === 200) {
            ElMessage.success("编辑成功");
          } else {
            ElMessage.error("编辑失败");
          }
          emit("update:dialogVisible", false);
        })
        .catch(() => {
          ElMessage.error("提交失败");
        });
    } else {
      return false;
    }
  });
};
</script>

<style scoped></style>
