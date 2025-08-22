<template>
	<div class="grid grid-cols-1 text-nowrap gap-y-4">
		<Components v-model="el" :config="config" />
	</div>
</template>

<script setup lang="ts">
import { storeToRefs } from "pinia";
import { useCanvasStore } from "@/store/useCanvasStore";
import Components from "@/components/com/components.vue";

const canvasStore = useCanvasStore();
const { el } = storeToRefs(canvasStore);

const config = [
	{ el:'upload', label:'上传图片', name:'image' },
]

</script>