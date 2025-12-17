<template>
  <div>
    <el-card shadow="never">
      <div class="title">
        <span>文章类型：</span>
        <el-tag
          :type="currentIndex[0] === -1 ? 'primary' : 'info'"
          @click="handleTagIndex(-1, 0, '')"
          >全部</el-tag
        >
        <el-tag
          :type="currentIndex[0] === index ? 'primary' : 'info'"
          v-for="(item, index) in typeList.type"
          :key="item"
          @click="handleTagIndex(index, 0, item)"
          >{{ item }}</el-tag
        >
      </div>
      <div class="title">
        <span>重要程度：</span>
        <el-tag
          :type="currentIndex[1] === -1 ? 'primary' : 'info'"
          @click="handleTagIndex(-1, 1, '')"
          >全部</el-tag
        >
        <el-tag
          :type="currentIndex[1] === index ? 'primary' : 'info'"
          v-for="(item, index) in typeList.important"
          :key="item"
          @click="handleTagIndex(index, 1, item)"
          >{{ item }}</el-tag
        >
      </div>
      <div class="title">
        <span>发布渠道：</span>
        <el-tag
          :type="currentIndex[2] === -1 ? 'primary' : 'info'"
          @click="handleTagIndex(-1, 2, '')"
          >全部</el-tag
        >
        <el-tag
          :type="currentIndex[2] === index ? 'primary' : 'info'"
          v-for="(item, index) in typeList.publish"
          :key="item"
          @click="handleTagIndex(index, 2, item)"
          >{{ item }}</el-tag
        >
      </div>
      <el-divider></el-divider>
      <div>
        <span>已选：</span>
        <el-tag
          type="success"
          closable
          v-for="item in selectedTag"
          :key="item"
          @close="handleClose(item.tagIndex)"
          >{{ item.name }}</el-tag
        >
      </div>
    </el-card>
    <div class="export-file">
      <el-button type="primary" @click="exportToHtml">导出HTML文件</el-button>
    </div>
    <div class="editor-container">
      <editor
        v-model="editorContent"
        id="uuid"
        licenseKey="gpl"
        :init="{
          plugins:
            'advlist anchor autolink charmap code fullscreen help image insertdatetime link lists media preview searchreplace table visualblocks wordcount',
          toolbar:
            'undo redo | styles | bold italic underline strikethrough | alignleft aligncenter alignright alignjustify | bullist numlist outdent indent | link image',
          height: 500,
        }"
        api-key="j5n9gffr78uhymetnrd2dzgx5sshesx35m9jqjzo3l31khgi"
        class="editor"
      />
    </div>
  </div>
  <el-button type="primary" @click="handleSubmit">提交文章内容</el-button>
</template>

<script setup lang="ts">
import { typeListApi } from "@/api/document";
import { onMounted, ref } from "vue";
import Editor from "@tinymce/tinymce-vue";

type ListType = {
  type: string[];
  important: string[];
  publish: string[];
};
type SelectType = {
  name: string;
  tagIndex: number;
};

const typeList = ref<ListType>({
  type: [],
  important: [],
  publish: [],
});
const currentIndex = ref([-1, -1, -1]);
const selectedTag = ref<SelectType[]>([]);
const editorContent = ref(" ");

const handleTagIndex = (index: number, tagIndex: number, name: string) => {
  if (tagIndex === 0) {
    currentIndex.value[0] = index;
  } else if (tagIndex === 1) {
    currentIndex.value[1] = index;
  } else {
    currentIndex.value[2] = index;
  }

  const repeatIndex = selectedTag.value.findIndex(
    (item) => item.tagIndex === tagIndex
  );
  if (!name) {
    selectedTag.value = selectedTag.value.filter(
      (item) => item.tagIndex !== tagIndex
    );
  } else {
    if (repeatIndex === -1) {
      selectedTag.value.push({ name, tagIndex });
    } else {
      selectedTag.value[repeatIndex].name = name;
    }
  }
};
const handleClose = (tagIndex: number) => {
  selectedTag.value = selectedTag.value.filter(
    (item) => item.tagIndex !== tagIndex
  );
  currentIndex.value[tagIndex] = -1;
};

const exportToHtml = () => {
  const blob = new Blob([editorContent.value], { type: "text/html" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "document.html";
  link.click();
  URL.revokeObjectURL(link.href);
};

const handleSubmit = () => {
  console.log(selectedTag.value.map((item) => item.name));
};

onMounted(async () => {
  const { data } = await typeListApi();
  typeList.value = data;
});
</script>

<style scoped>
.title {
  margin: 1em 1em 1em 0;
}
span {
  font-size: large;
  font-weight: bold;
}
.el-tag {
  margin-left: 1em;
  font-weight: 500;
  font-size: medium;
  cursor: pointer;
}

.editor-container {
  margin: 2em 0;
}

.export-file {
  margin-top: 2em;
}
</style>
