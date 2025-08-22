<template>
    <div class="w-2/12 h-full border-l border-gray-200 flex flex-col p-2">
        <div class="text-lg font-semibold text-center mb-5">属性</div>
        <Canvas v-if="!el.el" />
        <Text v-else-if="el.el === 'text'" />
        <Columns v-else-if="el.el === 'columns'" />
        <Image v-else-if="el.el === 'image'" />
    </div>
</template>

<script setup lang="ts">
import { storeToRefs } from "pinia";
import { useCanvasStore } from "@/store/useCanvasStore";
import Canvas from "@/components/com/canvas.vue";
import Text from "@/components/com/text.vue";
import Columns from "@/components/com/columns.vue";
import Image from "@/components/com/image.vue";

const canvasStore = useCanvasStore();
const { el } = storeToRefs(canvasStore);

</script>
