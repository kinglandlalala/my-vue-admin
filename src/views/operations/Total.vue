<template>
  <el-row :gutter="10">
    <el-col :span="8">
      <el-card shadow="never">
        <el-input placeholder="请输入关键词" v-model="filterText">
          <template #append>
            <el-button icon="Search"></el-button>
          </template>
        </el-input>
        <el-tree
          ref="treeRef"
          :props="defaultProps"
          :data="treeData"
          show-checkbox
          :filter-node-method="filterNode"
          @node-click="handleNodeClick"
        >
        </el-tree>
      </el-card>
    </el-col>
    <el-col :span="16">
      <el-card shadow="never">
        <template #header>
          <div>
            <h3>{{ title }}: 计费模板</h3>
          </div>
        </template>
        <el-form ref="ruleFormRef" :model="ruleForm" :rules="rules">
          <el-form-item label="模板名称：" prop="name">
            <el-input v-model="ruleForm.name" placeholder="请输入模板名称">
            </el-input>
          </el-form-item>
          <el-form-item
            :label="'时间区间' + (index + 1) + '：'"
            v-for="(timeSlot, index) in ruleForm.date"
            :key="index"
          >
            <el-col :span="8">
              <el-form-item
                :prop="`date.${index}.date1`"
                :rules="dateItemRules.date1"
              >
                <el-time-picker
                  v-model="timeSlot.date1"
                  placeholder="选择开始时间"
                  value-format="HH:mm"
                >
                </el-time-picker>
              </el-form-item>
            </el-col>
            <el-col :span="1">--</el-col>
            <el-col :span="8">
              <el-form-item
                :prop="`date.${index}.date2`"
                :rules="dateItemRules.date2"
              >
                <el-time-picker
                  v-model="timeSlot.date2"
                  placeholder="选择结束时间"
                  value-format="HH:mm"
                >
                </el-time-picker>
              </el-form-item>
            </el-col>
            <el-col :span="7">
              <el-form-item
                label="电费"
                :prop="`date.${index}.electricity`"
                :rules="dateItemRules.electricity"
              >
                <el-input
                  placeholder="请输入电费"
                  v-model="timeSlot.electricity"
                >
                </el-input>
              </el-form-item>
            </el-col>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="addTimeSlot"
              >添加时间区间</el-button
            >
          </el-form-item>
          <el-form-item label="服务费：" prop="service">
            <el-input v-model="ruleForm.service"></el-input>
          </el-form-item>
          <el-form-item label="停车费：" prop="parking">
            <el-input v-model="ruleForm.parking"></el-input>
          </el-form-item>
          <el-form-item label="特殊备注：" prop="remarks">
            <el-input v-model="ruleForm.remarks" type="textarea"></el-input>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="submitForm">创建</el-button>
            <el-button type="info" @click="resetForm">重置</el-button>
          </el-form-item>
        </el-form>
      </el-card>
    </el-col>
  </el-row>
</template>

<script setup lang="ts">
import { ref, onMounted, watch } from "vue";
import { getCityList } from "@/api/operation";
import type { ElTree, FormInstance, FormRules } from "element-plus";
interface Tree {
  children?: Tree[];
  label: string;
}
interface RuleFormType {
  name: string;
  service: string;
  parking: string;
  remarks: string;
  date: Array<{ date1: string; date2: string; electricity: string }>;
}

const filterText = ref("");
const defaultProps = {
  children: "children",
  label: "label",
};
const treeData = ref<Tree[]>([]);
const treeRef = ref<InstanceType<typeof ElTree>>();

onMounted(async () => {
  const res = await getCityList();
  if (res.code === 200) {
    treeData.value = res.data;
  }
});

const filterNode = (value: string, data: Tree) => {
  if (!value) return true;
  return data.label.includes(value);
};

watch(filterText, (val) => {
  treeRef.value!.filter(val);
});
/**
 * 计费模板
 */
const title = ref("");
const ruleFormRef = ref<FormInstance>();
const rules = ref<FormRules<RuleFormType>>({
  name: [
    {
      required: true,
      message: "请输入模板名称",
      trigger: "blur",
    },
  ],
  service: [
    {
      required: true,
      message: "请输入服务费",
      trigger: "blur",
    },
  ],
  parking: [
    {
      required: true,
      message: "请输入停车费",
      trigger: "blur",
    },
  ],
  remarks: [
    {
      required: true,
      message: "请输入备注",
      trigger: "blur",
    },
  ],
  date: [
    {
      required: true,
      message: "至少添加一个时间区间",
      trigger: "change",
      type: "array",
    },
  ],
});
const dateItemRules = {
  date1: [{ required: true, message: "开始时间不能为空", trigger: "blur" }],
  date2: [{ required: true, message: "结束时间不能为空", trigger: "blur" }],
  electricity: [{ required: true, message: "电费不能为空", trigger: "blur" }],
};
const ruleForm = ref<RuleFormType>({
  name: "",
  service: "",
  parking: "",
  remarks: "",
  date: [{ date1: "", date2: "", electricity: "" }],
});
const addTimeSlot = () => {
  ruleForm.value.date.push({ date1: "", date2: "", electricity: "" });
};
const submitForm = async () => {
  if (!ruleFormRef.value) return;
  try {
    await ruleFormRef.value.validate();
    console.log("通过了");
  } catch (error) {
    console.log("校验失败：", error);
  }
  console.log(ruleForm.value); // 发送后端
};

const handleNodeClick = (data: Tree) => {
  if (!data.children) {
    title.value = data.label;
  }
};
const resetForm = () => {
  ruleFormRef.value?.resetFields();
  // resetFields 不会清空数组，需要手动重置 date
  ruleForm.value.date = [{ date1: "", date2: "", electricity: "" }];
};
</script>

<style scoped></style>
