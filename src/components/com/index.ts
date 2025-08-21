interface Dict {
    label: string,
    value: string | boolean
}

export const pageSizeOptions:Dict[] = [
    { label: "A4", value: "A4" },
    { label: "A5", value: "A5" },
];

export const pageOrientationOptions:Dict[] = [
    { label: "竖向", value: "portrait" },
    { label: "横向", value: "landscape" },
]

export const pageSizeMap:Record<string, any> = {
    A4: { width: '595px', height: '842px' },
    A5: { width: '420px', height: '595px' },
};

export const ok:Dict[] = [
    { label: '是', value: true },
    { label: '否', value: false },
]

export const alignment:Dict[] = [
    { label: '靠左', value: 'left' },
    { label: '居中', value: 'center' },
    { label: '靠右', value: 'right' },
]

export const decoration:Dict[] = [
    { label: '下划线', value: 'underline' },
    { label: '删除线', value: 'lineThrough' },
    { label: '顶部线', value: 'overline' },
]

export const decorationStyle:Dict[] = [
    { label: '短虚线', value: 'dashed' },
    { label: '点虚线', value: 'dotted' },
    { label: '双实线', value: 'double' },
    { label: '波浪线', value: 'wavy' },
]