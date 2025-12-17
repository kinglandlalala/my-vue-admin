<template>
  <el-dialog
    title="权限设置"
    width="50em"
    :model-value="visible"
    @open="handleOpen"
    @close="handleClose"
  >
    <el-card shadow="never">
      <template #header>
        <div class="card-header">
          <span>页面权限</span>
        </div>
      </template>
      <el-tree
        ref="treeRef"
        style="max-width: 50em"
        show-checkbox
        :data="treeData"
        node-key="url"
      >
      </el-tree>
    </el-card>
    <el-card shadow="never">
      <template #header>
        <div class="card-header">
          <span>按钮权限</span>
        </div>
      </template>
      <el-checkbox-group v-model="initBtnAuth" style="margin-top: 1em">
        <el-checkbox label="全部" value="all"></el-checkbox>
        <el-checkbox label="添加" value="add"></el-checkbox>
        <el-checkbox label="编辑" value="edit"></el-checkbox>
        <el-checkbox label="删除" value="delete"></el-checkbox>
      </el-checkbox-group>
    </el-card>
    <template #footer>
      <div>
        <el-button @click="$emit('close')">取消</el-button>
        <el-button @click="handleConfirm" type="primary">确认</el-button>
      </div>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { useUserStore } from "@/pinia/useUserStore";
import { storeToRefs } from "pinia";
import { transformMenu } from "@/utils/transformMenu";
import { ref } from "vue";
import { setAuthApi } from "@/api/system";
import { ElMessage } from "element-plus";

const props = defineProps({
  visible: {
    type: Boolean,
    required: true,
  },
  checkedKeys: {
    type: Array,
    required: true,
  },
  btnAuth: {
    type: Array,
    required: true,
  },
  account: {
    type: String,
    required: true,
  },
});
const emits = defineEmits(["close"]);

const userStore = useUserStore();
const { menu } = storeToRefs(userStore);
const treeRef = ref();
const treeData = ref(transformMenu(menu.value));
const initBtnAuth = ref<any[]>([]);

const handleOpen = () => {
  treeRef.value.setCheckedKeys(props.checkedKeys);
  initBtnAuth.value = props.btnAuth;
};
const handleClose = () => {
  emits("close");
};
const handleConfirm = async () => {
  const res = await setAuthApi(
    props.account,
    treeRef.value.getCheckedKeys(),
    initBtnAuth.value
  );
  if (res.code === 200) {
    ElMessage({
      message: res.message,
      type: "success",
    });
  }
};
</script>

<style scoped></style>
