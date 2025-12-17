<template>
  <el-card shadow="never">
    <el-select style="width: 28em" placeholder="选择站点名称" v-model="selectValue" filterable>
      <el-option v-for="item in option" :key="item.id" :label="item.name" :value="item.id" />
    </el-select>
  </el-card>
  <el-card shadow="never">
    <el-radio-group size="large" v-model="radioValue" @change="handleChange">
      <el-radio-button :label="`全部（${allCount}）`" :value="0" />
      <el-radio-button :label="`空闲中（${checkCount(1)}）`" :value="1" />
      <el-radio-button :label="`充电中（${checkCount(2)}）`" :value="2" />
      <el-radio-button :label="`连接中（${checkCount(3)}）`" :value="3" />
      <el-radio-button :label="`排队中（${checkCount(4)}）`" :value="4" />
      <el-radio-button :label="`已预约（${checkCount(5)}）`" :value="5" />
      <el-radio-button :label="`故障/离线（${checkCount(6)}）`" :value="6" />
    </el-radio-group>
  </el-card>
  <el-card shadow="never">
    <el-row :gutter="20">
      <el-col :span="6" v-for="item in dataListCopy" :key="item.id">
        <div class="bg">
          <div class="item">
            <div class="pic">
              <p>{{ item.status === 1 ? '空闲中' : item.status === 2 ? '充电中' : item.status === 3 ? '连接中' : item.status === 4 ? '排队中' : item.status === 5 ? '已预约' : '故障/离线' }}</p>
              <div class="font">
                <font-awesome-icon
                  icon="fa-solid fa-charging-station"
                  size="2xl"
                  :style="{'color': item.status === 1 ? '#74c0fc' : item.status === 2 ? '#ff9f43' : item.status === 3 ? '#4cd964' : item.status === 4 ? '#007aff' : item.status === 5 ? '#999' : '#ff4d4f'}"
                />
              </div>
              <p>{{ item.percent }}</p>
            </div>
            <div class="info">
              <h3 style="text-align: center">{{ item.id }}</h3>
              <hr />
              <p>电压：{{ item.voltage }}</p>
              <p>电流：{{ item.current }}</p>
              <p>功率：{{ item.power }}</p>
              <p>温度：{{ item.tem }}</p>
            </div>
          </div>
          <hr />
          <div>
            <div class="foot">
              <p style="color: gray">暂无预警</p>
              <div>
                <el-button size="small" type="info" plain>维保记录</el-button>
                <el-popover placement="right" :width="400" trigger="click">
                  <template #reference>
                    <el-button size="small" type="info" plain>使用记录</el-button>
                  </template>
                  <h3 style="margin-bottom: 1em;">使用记录</h3>
                  <el-timeline style="width: 10em">
                    <el-timeline-item timestamp="12:08:17" v-for="j in item.record" :key="j.time">
                      {{ j.msg }}
                    </el-timeline-item>
                  </el-timeline>
                </el-popover>
              </div>
            </div>
          </div>
        </div>
      </el-col>
    </el-row>
  </el-card>
</template>

<script setup lang="ts">
import { currentList } from '@/api/chargingStation';
import { computed, onMounted, ref, watch } from 'vue';

const selectValue = ref('');
const option = ref<any>([]);
const dataList = ref<any>([]);
const dataListCopy = ref<any>([]);
const radioValue = ref(0);

const loadData = async () => {
  const res = await currentList();
  if (res.code === 200) {
    console.log(res);
    option.value = res.data;
    dataList.value = res.data[0].list;
    dataListCopy.value = res.data[0].list;
  }
}

onMounted(() => {
  loadData();
})

function checkCount(num:number) {
  return dataList.value.filter((item:any) => item.status === num).length;
}

const allCount = computed(() => {
  return checkCount(1) + checkCount(2) + checkCount(3) + checkCount(4) + checkCount(5) + checkCount(6);
})

function handleChange() {
  dataListCopy.value = dataList.value;
  if (radioValue.value !== 0) {
    dataListCopy.value = dataListCopy.value.filter((item:any) => item.status === radioValue.value);
  } else {
    dataListCopy.value = dataListCopy.value;
  }
}

watch(selectValue, () => {
  dataListCopy.value = option.value.filter((item:any) => item.id === selectValue.value)[0].list;
})
</script>

<style scoped>
hr {
  margin: 0.5em 0;
  border-color: #fff;
}

.el-col {
  margin-bottom: 1em;
}
.el-card {
  margin-bottom: 1em;
}

.bg {
  background-color: #f5f7fa;
  padding: 1em;
  border-radius: .2em;
  height: 14em;
}

.item {
  display: flex;
  align-items: start;
  justify-content: space-around;
  gap: 1em;
}

.item .pic {
  display: flex;
  flex-direction: column;
  align-items: center;
  font-size: 1.2em;
  font-weight: bold;
  gap: 0.5em;
}

.item .pic .font {
  font-size: 2em;
}

.foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1em;
}
</style>
