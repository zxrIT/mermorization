module.exports = {
    // 调整环境：用 es2020 替代 es2021（兼容低版本 ESLint，或直接用 eslatest）
    env: {
        browser: true,
        es2020: true, // 替换 es2021 为 es2020，或用 eslatest
        node: true,
        'vue/setup-compiler-macros': true // 支持 Vue3 setup 语法糖
    },
    extends: [
        'standard', // Standard 风格指南
        'plugin:vue/vue3-recommended', // Vue3 推荐规则
        'plugin:@typescript-eslint/recommended' // TS 推荐规则
    ],
    // 核心：指定 Vue 解析器，嵌套 TS 解析器
    parser: 'vue-eslint-parser',
    parserOptions: {
        parser: '@typescript-eslint/parser',
        ecmaVersion: 'latest', // 自动适配最新 ES 版本，避免 es2021 报错
        sourceType: 'module'
    },
    plugins: [
        'vue',
        '@typescript-eslint'
    ],
    rules: {
        // 关闭新手不友好的规则（按需调整）
        'vue/multi-word-component-names': 'off', // 关闭组件名多单词限制
        '@typescript-eslint/no-explicit-any': 'warn', // any 类型仅警告
        'no-console': 'warn', // console 仅警告
        'no-unused-vars': 'off', // 禁用原生规则，改用 TS 版本
        '@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_' }] // TS 未使用变量警告
    }
};