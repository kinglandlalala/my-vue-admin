<template>
  <div>
    <el-card shadow="never">
      <el-radio-group v-model="radio1" size="large">
        <el-radio-button label="严重警告" :value="1"></el-radio-button>
        <el-radio-button label="紧急警告" :value="2"></el-radio-button>
        <el-radio-button label="重要警告" :value="3"></el-radio-button>
        <el-radio-button label="一般警告" :value="4"></el-radio-button>
      </el-radio-group>
    </el-card>
    <el-card shadow="hover" v-for="item in alarmList" :key="item.equNo">
      <el-alert
        :title="`${item.address}充电桩充电异常`"
        type="warning"
        show-icon
      >
      </el-alert>
      <el-descriptions :border="true" :column="4" direction="vertical">
        <el-descriptions-item
          v-for="(value, key) in item"
          :label="getLabel(key)"
        >
          <el-tag
            v-if="key === 'level'"
            :type="value === 1 ? 'danger' : 'warning'"
            >{{ value === 1 ? "严重" : value === 2 ? "紧急" : "一般" }}</el-tag
          >
          <el-text type="danger" v-else-if="key === 'status'">
            {{
              value === 1 ? "待指派" : value === 2 ? "处理中" : "处理异常"
            }}</el-text
          >
          <span v-else>{{ value }}</span>
        </el-descriptions-item>
        <el-descriptions-item>
          <el-button
            :type="item.status === 2 ? 'warning' : 'primary'"
            @click="drawer = true"
            >{{
              item.status === 1 ? "指派" : item.status === 2 ? "催办" : "查看"
            }}</el-button
          >
        </el-descriptions-item>
      </el-descriptions>
    </el-card>
    <el-drawer v-model="drawer" title="报警任务指派">
      <StepForm
        :steps="steps"
        :form1="form1Ref"
        :form2="form2Ref"
        :form3="form3Ref"
        @handle-submit="handleSubmit"
      >
        <template #step-1>
          <el-form
            :model="formData.basicInfo"
            :rules="basicRules"
            ref="form1Ref"
          >
            <el-form-item label="姓名" prop="name">
              <el-input v-model="formData.basicInfo.name"></el-input>
            </el-form-item>
            <el-form-item label="邮箱" prop="email">
              <el-input v-model="formData.basicInfo.email"></el-input>
            </el-form-item>
            <el-form-item label="电话：" prop="tel">
              <el-input v-model="formData.basicInfo.tel"></el-input>
            </el-form-item>
            <el-form-item label="工号：" prop="no">
              <el-input v-model="formData.basicInfo.no"></el-input>
            </el-form-item>
            <el-form-item label="是否加急：">
              <el-switch v-model="formData.basicInfo.urgent"></el-switch>
            </el-form-item>
            <el-form-item label="其他选项：">
              <el-checkbox-group>
                <el-checkbox value="1">更换设备</el-checkbox>
                <el-checkbox value="2">仅维修</el-checkbox>
                <el-checkbox value="3">需拍照片</el-checkbox>
                <el-checkbox value="4">需报备</el-checkbox>
              </el-checkbox-group>
            </el-form-item>
            <el-form-item label="其他备注信息">
              <el-input
                v-model="formData.basicInfo.remarks"
                type="textarea"
              ></el-input>
            </el-form-item>
          </el-form>
        </template>
        <template #step-2>
          <el-form :model="formData.shenpi" ref="form2Ref" :rules="shenpiRules">
            <el-form-item label="审批部门" prop="a">
              <el-select
                placeholder="请选择审批部门"
                v-model="formData.shenpi.a"
              >
                <el-option label="总裁办" value="1"></el-option>
                <el-option label="运营部" value="2"></el-option>
                <el-option label="维修部" value="3"></el-option>
                <el-option label="市场部" value="4"></el-option>
                <el-option label="财务部" value="5"></el-option>
              </el-select>
            </el-form-item>
            <el-form-item label="抄送部门" prop="b">
              <el-select
                placeholder="请选择抄送部门"
                v-model="formData.shenpi.b"
              >
                <el-option label="总裁办" value="1"></el-option>
                <el-option label="运营部" value="2"></el-option>
                <el-option label="维修部" value="3"></el-option>
                <el-option label="市场部" value="4"></el-option>
                <el-option label="财务部" value="5"></el-option>
              </el-select>
            </el-form-item>
          </el-form>
        </template>
        <template #step-3>
          <el-form :model="formData.info" :rules="infoRules" ref="form3Ref">
            <el-form-item label="负责人姓名：" prop="person">
              <el-input v-model="formData.info.person"></el-input>
            </el-form-item>
            <el-form-item label="负责人电话：" prop="tel">
              <el-input v-model="formData.info.tel"></el-input>
            </el-form-item>
          </el-form>
        </template>
      </StepForm>
      <el-result
        icon="warning"
        title="设备编号：CD1001"
        sub-title="该任务已催促2次，请抓紧处理"
      >
        <template #extra>
          <el-button type="primary" @click="drawer = false">我已知晓</el-button>
        </template>
      </el-result>
    </el-drawer>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from "vue";
import { alarmListApi } from "@/api/alarm";
import { getLabel } from "./fieldLabelMap";
import StepForm from "@/components/stepForm/StepForm.vue";
import { ElMessage, type FormInstance } from "element-plus";

interface AlarmListType {
  description: string;
  address: string;
  equNo: string;
  level: number;
  time: String;
  coed: number;
  status: number;
}

const radio1 = ref(1);
const alarmList = ref<AlarmListType[]>([]);
const drawer = ref(false);
const steps = [
  { title: "基本信息" },
  { title: "审批信息" },
  { title: "负责人信息" },
];
const formData = ref({
  basicInfo: {
    name: "",
    email: "",
    tel: "",
    no: "",
    urgent: true,
    other: [],
    remarks: "",
  },
  shenpi: {
    a: "",
    b: "",
  },
  info: {
    person: "",
    tel: "",
  },
});
const basicRules = {
  name: {
    required: true,
    message: "请输入姓名",
    trigger: "blur",
  },
  email: {
    required: true,
    message: "请输入邮箱",
    trigger: "blur",
  },
  tel: {
    required: true,
    message: "请输入电话号码",
    trigger: "blur",
  },
  no: {
    required: true,
    message: "请输入工号",
    trigger: "blur",
  },
};
const shenpiRules = {
  a: {
    required: true,
    message: "不能为空",
    trigger: "blur",
  },
  b: {
    required: true,
    message: "不能为空",
    trigger: "blur",
  },
};
const infoRules = {
  person: {
    required: true,
    message: "负责人不能为空",
    trigger: "blur",
  },
  tel: {
    required: true,
    message: "负责人电话不能为空",
    trigger: "blur",
  },
};
const form1Ref = ref<FormInstance>();
const form2Ref = ref<FormInstance>();
const form3Ref = ref<FormInstance>();

onMounted(async () => {
  const res = await alarmListApi();
  alarmList.value = res.data;
});

const handleSubmit = () => {
  console.log(formData.value);
  ElMessage({
    message: "提交成功！",
    type: "success",
  });
  drawer.value = false;
};
</script>

<style scoped>
.el-card {
  margin-bottom: 1em;
}
</style>
