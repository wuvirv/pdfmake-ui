<template>
    <div class="grid grid-cols-1 text-nowrap gap-y-4">
		<Components v-model="el" :config="config" />
	</div>
</template>

<script setup lang="ts">
import { h } from "vue";
import { storeToRefs } from "pinia";
import { useCanvasStore } from "@/store/useCanvasStore";
import { ok, alignment, decoration, decorationStyle } from "@/components/com"
import Components from "@/components/com/components.vue";

const canvasStore = useCanvasStore();
const { el } = storeToRefs(canvasStore);

const config = [
	{ el:'input', label:'文本内容', name:'text', props:{ type:'textarea', rows:1, } },
	{ el:'input', label:'文本大小', name:'fontSize', props:{ type:'number'}, suffix:h('span', '数值') },
	{ el:'input', label:'文本宽度', name:'width', suffix:h('span', '*, auto, 数值, 百分比') },
	{ el:'input', label:'文本边距', name:'margin' },
	{ el:'radio', label:'是否粗体', name:'bold', options:ok },
	{ el:'radio', label:'对齐方式', name:'alignment', options:alignment },
	{ el:'radio', label:'文本装饰', name:'decoration', options:decoration },
	{ el:'radio', label:'装饰样式', name:'decorationStyle', options:decorationStyle },
	{ el:'color', label:'装饰颜色', name:'decorationColor' },
	{ el:'color', label:'文本颜色', name:'color' },
	{ el:'color', label:'背景颜色', name:'background' },
]
</script>