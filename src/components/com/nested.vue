<template>
    <Draggable
        group="components"
        :list="tasks"
        item-key="id"
    >
        <template #item="{ element }">
            <div v-if="element.el === 'text'" :style="getStyle(element)" :class="['hover:border-sky-300 border relative group', el.id === element.id ? 'border-sky-300' : 'border-transparent']" @click="handleClick($event, element)">
                <div class="absolute group-hover:block hidden -top-5 left-0 p-1 bg-sky-300 text-white">{{ element.label }}</div>
                {{ element.text }}
            </div>
            <div v-else-if="element.el === 'image'" :class="['hover:border-sky-300 border relative group', el.id === element.id ? 'border-sky-300' : 'border-transparent']" @click="handleClick($event, element)">
                <div class="absolute group-hover:block hidden -top-5 left-0 p-1 bg-sky-300 text-white">{{ element.label }}</div>
                <img :src="element.image" alt="image">
            </div>
            <div v-else-if="['columns', 'ul', 'ol', 'header', 'footer'].includes(element.el)" :class="['hover:border-sky-300 border border-dashed border-gray-300 relative group', el.id === element.id ? 'border-sky-300' : '']" @click="handleClick($event, element)">
                <NestedDraggable
                    :class="['min-h-3 flex', ['ul', 'ol'].includes(element.el) ? 'flex-col' : '']"
                    :tasks="element.tasks"
                    :group="{ name: 'components', put: handlePut }"
                />
                <div class="absolute group-hover:block hidden -top-5 left-0 p-1 bg-sky-300 text-white">{{ element.label }}</div>
            </div>
            
        </template>
    </Draggable>
</template>

<script setup lang="ts">
import Draggable from "vuedraggable";
import NestedDraggable from "./nested.vue";
import { storeToRefs } from "pinia";
import { useCanvasStore } from "@/store/useCanvasStore";

const canvasStore = useCanvasStore();
const { el } = storeToRefs(canvasStore);

defineProps({
    tasks: {
        type: Array,
        required: true,
    },
});

const getStyle = (element: Record<string, any>) => {
    let style: Record<string, any> = {}
    switch (element.el) {
        case "text":
            const { fontSize, width, margin } = element;
            fontSize && (style.fontSize = `${fontSize}px`);
            if (/^(\*|\d+|auto|\d+%)$/.test(width)) {
                /\d+/.test(width) && (style.width = `${width}px`)
                width === "*" ? (style.flex = 1) : (style.width = width);
            }
            if (margin) {
                margin.includes(',') ? (style.margin = margin.split(',').map((v: string) => `${v.trim()}px`)) : (style.margin = `${margin}px`)
            }
            break
    }

    return style
}

const handlePut = (to: Record<string, any>, from: Record<string, any>, dragEl: Record<string, any>) => {
    const toEl: Record<string, any> = to.el.__draggable_context?.element;
    const fromEl: Record<string, any> = from.el.__draggable_context?.element;
    // const fromEl: Record<string, any> = from.el.__draggable_context.element;
    console.log('to', toEl);
    console.log('from', fromEl);
    console.log('drag', dragEl);

    return true
}

const handleClick = (e: Event, element: Record<string, any>) => {
    e.stopPropagation();
    el.value = element;
}
</script>

<style scoped>
div {
    box-sizing: border-box;
    font-size: 12px;
}
</style>