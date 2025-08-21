<template>
    <div class="w-1/12 h-full border-r border-gray-200 p-2">
        <div class="text-lg font-semibold text-center mb-5">组件</div>
        <el-collapse>
            <el-collapse-item :title="item.text" :name="item.text" :key="item.text" v-for="item in list">
                <Draggable
                    v-model="item.child"
                    :group="{ name: 'components', pull: 'clone', put: false }"
                    :clone="cloneComponent"
                    :sort="false"
                    class="grid grid-cols-2 gap-2"
                    item-key="label"
                >
                    <template #item="{ element }">
                        <div
                            class="cursor-move h-20 border-2 border-gray-200 hover:border-sky-300 text-center flex flex-col"
                        >
                            <div class="text-sm bg-gray-200 py-0.5 text-gray-600">
                                {{ element.label }}
                            </div>
                            <div class="h-full flex justify-center items-center">
                                <component :is="element.icon" class="text-2xl text-gray-200" />
                            </div>
                        </div>
                    </template>
                </Draggable>
            </el-collapse-item>
        </el-collapse>
        <div class="text-center text-gray-500 mt-2">
            拖拽组件到画布中
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import Draggable from "vuedraggable";
import MaterialSymbolsFontDownload from '~icons/material-symbols/font-download';
import MaterialSymbolsImagesmode from '~icons/material-symbols/imagesmode';
import MaterialSymbolsTable from '~icons/material-symbols/table';
import MaterialSymbolsViewColumn from '~icons/material-symbols/view-column';
import MaterialSymbolsFormatListBulletedRounded from '~icons/material-symbols/format-list-bulleted-rounded';
import MaterialSymbolsFormatListNumberedRounded from '~icons/material-symbols/format-list-numbered-rounded';
import MaterialSymbolsAlignVerticalTopRounded from '~icons/material-symbols/align-vertical-top-rounded';
import MaterialSymbolsAlignVerticalBottomRounded from '~icons/material-symbols/align-vertical-bottom-rounded';

const id = ref<number>(0);
const list = ref<Record<string, any>[]>([
    { text: "基础组件", child: [
        { label: "文本", text: "文本", el: "text", icon:MaterialSymbolsFontDownload  },
        { label: "图片", text: "", el: "image", icon:MaterialSymbolsImagesmode },
        { label: "表格", text: "", el: "table", icon:MaterialSymbolsTable },
    ]},
    { text: "容器组件", child: [
        { label: "列容器", text: "", el: "columns", icon:MaterialSymbolsViewColumn, tasks: [] },
        { label: "无序", text: "", el: "ul", icon:MaterialSymbolsFormatListNumberedRounded, tasks: [] },
        { label: "有序", text: "", el: "ol", icon:MaterialSymbolsFormatListBulletedRounded, tasks: [] },
        { label: "页眉", text: "", el: "header", icon:MaterialSymbolsAlignVerticalTopRounded, tasks: [] },
        { label: "页脚", text: "", el: "footer", icon:MaterialSymbolsAlignVerticalBottomRounded, tasks: [] },
    ] }
]);

const cloneComponent = (element: Record<string, any>) => {
    const el:Record<string, any> = { ...JSON.parse(JSON.stringify(element)), id: id.value++ };

    switch (element.el) {
        case "text":
            el.bold = false;
            el.alignment = "left";
            el.width = "*";
            el.fontSize = 12;
            // el.color = '';
            // el.background = '';
            break;
        case "columns":
            el.columnGap = 0;
            break;
        case "table":
            el.tasks = [];
            break;
    }

    return el;
};
</script>
