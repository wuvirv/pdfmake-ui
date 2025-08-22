<template>
    <div class="flex-1 flex flex-col p-2 overflow-hidden">
        <div class="text-lg font-semibold text-center mb-5">画布</div>
        <div class="flex flex-1 bg-gray-100 p-2">
            <div class="w-1/2 overflow-y-auto overflow-x-auto p-0.5" @click="handleClick">
                <NestedDraggable id="canvas" class="bg-white leading-none" :style="style" :tasks="list" />
            </div>
            <div class="h-full w-0.5 mx-2 bg-white"></div>
            <iframe class="w-1/2" />
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, nextTick } from "vue";
import { storeToRefs } from "pinia";
import { useCanvasStore } from "@/store/useCanvasStore";
import { pageSizeMap } from "@/components/com"
import pdfMake from "pdfmake/build/pdfmake";
import NestedDraggable from "@/components/com/nested.vue";
// import("@/assets/fonts/vfs_fonts.js");
// pdfMake.addFonts({
//     "Mengshen-HanSerif": {
//         normal: "Mengshen-HanSerif.ttf",
//         bold: "Mengshen-HanSerif.ttf"
//     },
// });

pdfMake.fonts = {
    "SourceHanSans": {
        normal: "https://www.unpkg.com/font-online/fonts/SourceHanSans/SourceHanSans-Normal.otf",
        bold: "https://www.unpkg.com/font-online/fonts/SourceHanSans/SourceHanSans-Bold.otf",
    }
}

const canvasStore = useCanvasStore();
const { el } = storeToRefs(canvasStore);
const list = ref<Record<string, any>[]>([]);

const handleClick = () => {
    if (el.value?.el) {
        el.value = {}
    }
}

const formatPadding = (type?: number) => {
    const { pageMargins } = canvasStore.page
    if (type === 1) {
        const p:string[] = pageMargins.split(',').map((v: string) => `${v.trim()}px`);
        [p[0], p[3]] = [p[3], p[0]];
        return p.join(' ');
    } else {
        return pageMargins.split(',').map((v: string) => +v);
    }
}

const formatProps = (val: Record<string, any>) => {
    let props: Record<string, any> = {}
    switch (val.el) {
        case "text":
            props = { ...props, ...val }
            const { fontSize, width, margin } = val
            fontSize && (props.fontSize = fontSize)
            if (/^(\*|\d+|auto|\d+%)$/.test(width)) {
                /\d+/.test(width) ? (props.width = +width) : (props.width = width)
            } else {
                props.width = "*"
            }
            if (margin) {
                margin.includes(',') ? (props.margin = margin.split(',').map((v: string) => +v)) : (props.margin = +margin)
            }
            break
    }
    return props
}

const formatContent = (val: Record<string, any>[]) => {
    const content:any = []

    for (const v of val) {
        if (['header', 'footer'].includes(v.el)) {
            continue
        }
        if (['columns', 'ul', 'ol'].includes(v.el)) {
            if (v.tasks?.length) {
                const tasks:Record<string, any> = { [v.el]: formatContent(v.tasks) }
                v.el === 'columns' && v.columnGap && (tasks.columnGap = +v.columnGap)
                content.push(tasks);
            }
        } else {
            const element = formatProps(v);
            content.push(element);
        }
    }

    return content
}

const style = computed(() => {
    const { pageSize, pageOrientation } = canvasStore.page
    let style:Record<string, any> = { padding:formatPadding(1), }
    if (pageOrientation === 'portrait') {
        style = { ...style, ...pageSizeMap[pageSize] }
    } else {
        const { width, height } = pageSizeMap[pageSize]
        style = { ...style, width:height, height: width }
    }
    return style
})

watch(list.value, (val: Record<string, any>[]) => {
    const cloneVal = JSON.parse(JSON.stringify(val));
    const clonePage = JSON.parse(JSON.stringify(canvasStore.page));
    const config = {
        ...clonePage,
        pageMargins: formatPadding(),
        defaultStyle: { font: "SourceHanSans" },
    }
    const header = cloneVal.find((v: Record<string, any>) => v.el === 'header');
    const footer = cloneVal.find((v: Record<string, any>) => v.el === 'footer');
    header && (config.header = { columns: formatContent(header.tasks) });
    footer && (config.footer = { columns: formatContent(footer.tasks) });
    config.content = formatContent(cloneVal);
    clonePage.background && (config.background = clonePage.background.includes('function') ? new Function(`return ${clonePage.background}`)() : clonePage.background);
    
    console.log(888, config)

    nextTick(() => {
        pdfMake
            .createPdf(config)
            .getDataUrl((url: string) => {
                const iframe = document.querySelector("iframe");
                if (iframe) {
                    iframe.src = url;
                }
            });
    })
});
</script>
