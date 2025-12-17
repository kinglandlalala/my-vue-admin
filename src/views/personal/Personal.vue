<template>
  <el-row :gutter="20">
    <el-col :span="12">
      <el-card shadow="hover">
        <el-descriptions>
          <el-descriptions-item
            :rowspan="2"
            :width="140"
            label="Photo"
            align="center"
          >
            <el-image
              style="width: 100px; height: 100px"
              src="https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png"
            />
          </el-descriptions-item>
          <el-descriptions-item label="Username"
            >kooriookami</el-descriptions-item
          >
          <el-descriptions-item label="Telephone"
            >18100000000</el-descriptions-item
          >
          <el-descriptions-item label="Place">Suzhou</el-descriptions-item>
          <el-descriptions-item label="Remarks">
            <el-tag size="small">School</el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="Address">
            No.1188, Wuzhong Avenue, Wuzhong District, Suzhou, Jiangsu Province
          </el-descriptions-item>
        </el-descriptions>
      </el-card>
      <el-card shadow="hover" style="margin-top: 1em">
        <el-calendar v-model="value"></el-calendar>
      </el-card>
      <el-card shadow="hover" style="margin-top: 1em">
        <template #header>
          <div>
            <span>完善个人资料</span>
          </div>
        </template>
        <el-row :gutter="20">
          <el-col :span="16">
            <step-form
              :steps="steps"
              :form1="form1"
              :form2="form2"
              @handle-submit="handleSubmit"
            >
              <template #step-1>
                <el-form :model="formData.basicInfo" ref="form1">
                  <el-form-item label="姓名">
                    <el-input v-model="formData.basicInfo.name"></el-input>
                  </el-form-item>
                  <el-form-item label="电话">
                    <el-input v-model="formData.basicInfo.tel"></el-input>
                  </el-form-item>
                  <el-form-item label="地址">
                    <el-input v-model="formData.basicInfo.address"></el-input>
                  </el-form-item>
                </el-form>
              </template>
              <template #step-2>
                <el-form :model="formData.job" ref="form2">
                  <el-select
                    placeholder="请选择在职状态"
                    v-model="formData.job.status"
                  >
                    <el-option label="工作中" value="1"></el-option>
                    <el-option label="请假中" value="2"></el-option>
                    <el-option label="出差中" value="3"></el-option>
                    <el-option label="年假中" value="4"></el-option>
                  </el-select>
                </el-form>
              </template>
            </step-form>
          </el-col>
          <el-col :span="8">
            <div
              style="
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;
              "
            >
              <h3 style="margin: 1em">资料完善度</h3>
              <el-progress type="circle" :percentage="75"></el-progress>
            </div>
          </el-col>
        </el-row>
      </el-card>
    </el-col>
    <el-col :span="12">
      <el-card shadow="hover">
        <el-badge :value="12" class="item">
          <el-button>待办事项</el-button>
        </el-badge>
        <el-badge :value="3" class="item">
          <el-button>指派给我</el-button>
        </el-badge>
        <el-badge :value="1" class="item" type="primary">
          <el-button>部门公告</el-button>
        </el-badge>
        <el-badge :value="2" class="item" type="warning">
          <el-button>站内信</el-button>
        </el-badge>
        <el-badge :value="1" class="item" color="green">
          <el-button>我指派的</el-button>
        </el-badge>
      </el-card>
      <el-card shadow="hover" style="margin-top: 1em">
        <el-collapse>
          <el-collapse-item title="账号注销通知！">
            <div
              style="display: flex; justify-content: center; margin-top: 1em"
            >
              <h3>员工离职，账号需要注销，请及时处理</h3>
              <el-button
                type="primary"
                size="small"
                style="margin-left: 1em"
                v-permission="'admin'"
                >去处理
              </el-button>
            </div>
          </el-collapse-item>
          <el-collapse-item title="账号注销通知！">
            <div
              style="display: flex; justify-content: center; margin-top: 1em"
            >
              <h3>员工离职，账号需要注销，请及时处理</h3>
              <el-button
                type="primary"
                size="small"
                style="margin-left: 1em"
                v-permission="'admin'"
                >去处理
              </el-button>
            </div>
          </el-collapse-item>
          <el-collapse-item title="账号注销通知！">
            <div
              style="display: flex; justify-content: center; margin-top: 1em"
            >
              <h3>员工离职，账号需要注销，请及时处理</h3>
              <el-button
                type="primary"
                size="small"
                style="margin-left: 1em"
                v-permission="'admin'"
                >去处理
              </el-button>
            </div>
          </el-collapse-item>
          <el-collapse-item title="账号注销通知！">
            <div
              style="display: flex; justify-content: center; margin-top: 1em"
            >
              <h3>员工离职，账号需要注销，请及时处理</h3>
              <el-button
                type="primary"
                size="small"
                style="margin-left: 1em"
                v-permission="'admin'"
                >去处理
              </el-button>
            </div>
          </el-collapse-item>
          <el-collapse-item title="账号注销通知！">
            <div
              style="display: flex; justify-content: center; margin-top: 1em"
            >
              <h3>员工离职，账号需要注销，请及时处理</h3>
              <el-button
                type="primary"
                size="small"
                style="margin-left: 1em"
                v-permission="'admin'"
                >去处理
              </el-button>
            </div>
          </el-collapse-item> 
          <el-collapse-item title="账号注销通知！">
            <div
              style="display: flex; justify-content: center; margin-top: 1em"
            >
              <h3>员工离职，账号需要注销，请及时处理</h3>
              <el-button
                type="primary"
                size="small"
                style="margin-left: 1em"
                v-permission="'admin'"
                >去处理
              </el-button>
            </div>
          </el-collapse-item>
          <el-collapse-item title="账号注销通知！">
            <div
              style="display: flex; justify-content: center; margin-top: 1em"
            >
              <h3>员工离职，账号需要注销，请及时处理</h3>
              <el-button
                type="primary"
                size="small"
                style="margin-left: 1em"
                v-permission="'admin'"
                >去处理
              </el-button>
            </div>
          </el-collapse-item>
        </el-collapse>
      </el-card>
    </el-col>
  </el-row>
</template>

<script setup lang="ts">
import { ref } from "vue";
import StepForm from "@/components/stepForm/StepForm.vue";
import { type FormInstance } from "element-plus";

const value = ref(new Date());
const steps = [{ title: "基本信息" }, { title: "在职信息" }];
const formData = ref({
  basicInfo: {
    name: "",
    address: "",
    tel: "",
  },
  job: {
    status: "",
  },
});
const form1 = ref<FormInstance>();
const form2 = ref<FormInstance>();

const handleSubmit = () => {
  console.log("表单数据", formData.value);
};
</script>

<style scoped>
.el-badge {
  margin-right: 1em;
}
</style>
