<template>
	<div class="grid grid-cols-1 text-nowrap gap-y-4">
		<Components v-model="page" :config="config" />
	</div>
</template>

<script setup lang="ts">
import { h } from "vue";
import { storeToRefs } from "pinia";
import { useCanvasStore } from "@/store/useCanvasStore";
import { pageSizeOptions, pageOrientationOptions } from "@/components/com"
import Components from "@/components/com/components.vue";

const canvasStore = useCanvasStore();
const { page } = storeToRefs(canvasStore);

const config = [
	{ el:'select', label:'画布大小', name:'pageSize', options:pageSizeOptions },
	{ el:'select', label:'画布方向', name:'pageOrientation', options:pageOrientationOptions },
	{ el:'input', label:'页面边距', name:'pageMargins', suffix:h('span', '左, 上, 右, 下') },
	{ el:'input', label:'背景图层', name:'background', props:{ type:'textarea' } }
]

</script>