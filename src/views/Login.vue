<template>
  <div class="bg-image">
    <div class="overlay">
      <div class="login-box">
        <div class="login-title">
          <font-awesome-icon icon="fa-brands fa-vuejs" style="color: #c21f30" />
          <h2>Vue Admin</h2>
        </div>
        <div class="login-form">
          <el-form :model="ruleForm" :rules="rules" ref="ruleFormRef">
            <el-form-item prop="username">
              <el-input
                prefix-icon="User"
                v-model="ruleForm.username"
                placeholder="请输入邮箱"
                type="email"
                clearable
              />
            </el-form-item>
            <el-form-item prop="password">
              <el-input
                prefix-icon="Lock"
                v-model="ruleForm.password"
                placeholder="请输入密码"
                type="password"
                show-password
                clearable
              />
            </el-form-item>
          </el-form>
          <el-form-item>
            <el-button @click="handleLogin(ruleFormRef)">登 录</el-button>
          </el-form-item>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from "vue";
import type { FormInstance, FormRules } from "element-plus";
import { useUserStore } from "@/pinia/useUserStore";
import { useRouter } from "vue-router";

interface RuleForm {
  username: string;
  password: string;
}

const router = useRouter();
const ruleFormRef = ref<FormInstance>();
const ruleForm = reactive<RuleForm>({
  username: "",
  password: "",
});
const userStore = useUserStore();

const rules = reactive<FormRules<RuleForm>>({
  username: [{ required: true, message: "请输入登录邮箱", trigger: "blur" }],
  password: [{ required: true, message: "请输入登录密码", trigger: "blur" }],
});

const handleLogin = async (ruleFormRef: FormInstance | undefined) => {
  if (!ruleFormRef) return;
  ruleFormRef.validate(async (valid, fields) => {
    if (valid) {
      try {
        const res = await userStore.login(ruleForm);
        console.log(res);

        if (res.code === 200) {
          router.push("/");
        }
      } catch (error) {
        console.log("登录失败", error);
      }
    } else {
      console.log("error submit!", fields);
    }
  });
};
</script>

<style scoped>
/* 设置登录背景 */
.bg-image {
  position: relative;
  height: 100vh;
  background-image: url("@/assets/bg.jpg");
  background-repeat: no-repeat;
  background-size: cover;
  background-position: center;
}

/* 添加蒙层 */
.overlay {
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.4);
  display: flex;
  align-items: center;
  justify-content: center;
}

/* 登录框 */
.login-box {
  width: 25em;
  height: 20em;
  background: rgba(255, 255, 255, 0.25);
  backdrop-filter: blur(0.6em);
  box-shadow: 0 0.2em 0.6em rgba(0, 0, 0, 0.3);
  padding: 2em;
  display: flex;
  flex-direction: column;
  justify-content: start;
  gap: 2em;
}

/* 表单 */
.svg-inline--fa {
  height: 2em;
  width: var(--fa-width, 2em);
}
.login-title {
  color: #fff;
  display: flex;
  align-items: start;
  justify-content: center;
  gap: 1em;
}

.el-input {
  --el-input-text-color: #fff;
  --el-input-hover-border-color: #b481bb;
  --el-input-focus-border-color: #cb1b45;
  --el-input-placeholder-color: #fff;
  --el-input-icon-color: #fff;
  --el-input-bg-color: rgba(255, 255, 255, 0.3);
  --el-input-border: none;
  --el-input-border-radius: 0;
}

:deep(.el-input__wrapper) {
  padding: 0.1em 1em;
}

.el-button {
  --el-button-bg-color: rgba(255, 255, 255, 0.3);
  --el-button-hover-bg-color: rgba(255, 254, 249, 0.8);
  --el-button-text-color: #fff;
  --el-button-hover-text-color: #d11a2d;
  --el-button-active-border-color: #b481bb;
  --el-button-hover-border-color: #fedfe1;
  width: 100%;
  border-radius: 0;
  --el-button-font-weight: 900;
  font-size: 1.3em;
}
</style>
