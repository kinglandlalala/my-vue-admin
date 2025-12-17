<template>
  <div id="container"></div>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted, ref } from "vue";
import AMapLoader from "@amap/amap-jsapi-loader";
import { getMapList } from "@/api/map";
import chargingStation from "../../../assets/chargingStation.jpg";

let map: any = null;
const markersData = ref([]);
onMounted(() => {
  AMapLoader.load({
    key: "7d32a3d0c939eca61562d89894bb8ab0",
    version: "1.4.15",
    plugins: ["AMap.Scale"],
  })
    .then((AMap) => {
      map = new AMap.Map("container", {
        viewMode: "3D",
        zoom: 5,
        center: [106, 35],
      });

      getMapList().then((res) => {
        markersData.value = res.data;
        const infoWindow = new AMap.InfoWindow({
          autoMove: true,
          offset: new AMap.Pixel(0, -30),
        });
        markersData.value.forEach((item: any) => {
          const icon = new AMap.Icon({
            size: new AMap.Size(16, 16), // 图标显示大小
            image:
              "https://images.icon-icons.com/72/PNG/256/full_battery_14456.png",
            imageSize: new AMap.Size(16, 16), // 图标实际大小
          });
          const marker = new AMap.Marker({
            position: item.position,
            icon,
            title: item.title,
          });
          marker.on("click", () => {
            infoWindow.setContent(
              `<div style="display: flex; flex-direction: column; align-items: center; padding: .5em;">
                <div>
                  <img src=${chargingStation} alt="" width="200px"/>
                </div>
                <div style="width:180px;line-height:30px;margin-left:20px">
                  <h3>${item.title}</h3>
                  <p>充电桩数量：${item.count}</p>
                  <p>充电站状态数量：<span style="color: ${
                    item.status === 1 ? "green" : "red"
                  };">${item.status === 1 ? "使用中" : "维护中"}</span></p>
                </div>
              </div>`
            );
            infoWindow.open(map, marker.getPosition());
          });
          map.add(marker);
        });
      });
    })
    .catch((e) => {
      console.log(e);
    });
});

onUnmounted(() => {
  map?.destroy();
});
</script>

<style scoped>
#container {
  width: 100%;
  height: 88vh;
}
</style>
