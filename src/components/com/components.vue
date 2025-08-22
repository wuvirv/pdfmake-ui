<template>
    <div class="flex items-center" v-for="item in config">
        <div class="text-sm mr-2 leading-8 h-full">{{ item.label }}</div>
        <el-select
            v-if="item.el === 'select'"
            v-model="form[item.name]"
            :options="item.options"
            :placeholder="`选择${item.label}`"
        />
        <el-input v-else-if="item.el === 'input'" v-model="form[item.name]" v-bind="item.props">
            <template v-if="item.suffix" #suffix><component :is="item.suffix" /></template>
        </el-input>
        <el-radio-group v-else-if="item.el === 'radio'" v-model="form[item.name]">
            <el-radio v-for="o in item.options" :value="o.value" :key="o.value">{{ o.label }}</el-radio>
        </el-radio-group>
        <el-color-picker v-else-if="item.el === 'color'" v-model="form[item.name]" />
        <el-upload v-else-if="item.el === 'upload'">

        </el-upload>
        <!-- <component v-else-if="item.slot" :is="item.slot" /> -->
    </div>
</template>

<script setup lang="ts">
defineProps<{
    config: Record<string, any>[]
}>()

const form = defineModel<any>()
</script>