<script setup>
import {computed,ref} from 'vue';
const props=defineProps({optimized:Boolean});
const all=Array.from({length:2000},(_,i)=>({id:i+1,title:'影片 '+(i+1),year:1990+i%35,watched:i%3===0}));
const keyword=ref(''),count=ref(30);
const matches=computed(()=>all.filter(m=>m.title.includes(keyword.value.trim())));
const rows=computed(()=>props.optimized?matches.value.slice(0,count.value):matches.value);
</script>
<template><main><div :class="optimized?'hero-frame':''"><img v-if="optimized" class="hero" src="./hero-small.jpg" width="480" height="270" decoding="async" alt="蓝色渐变图像"><img v-else class="hero" src="./hero-large.jpg" alt="蓝色渐变图像"></div><h1>观影清单 · {{optimized?'优化版':'问题版'}}</h1><p>{{optimized?'小图、尺寸占位、分页渲染':'900ms 同步长任务、大图、一次渲染全部行'}}</p><input v-model="keyword" placeholder="搜索片名"><p>匹配 {{matches.length}} 条 · 当前渲染 {{rows.length}} 条</p><ul><li v-for="m in rows" :key="m.id">{{m.title}}（{{m.year}}）<span v-if="m.watched">已看</span></li></ul><button v-if="optimized&&count<matches.length" @click="count+=30">加载更多</button><p><a href="./index.html">返回实验入口</a></p></main></template>