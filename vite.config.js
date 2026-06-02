import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import tailwindcss from '@tailwindcss/vite'

import Components from 'unplugin-vue-components/vite';
import { AntDesignVueResolver } from 'unplugin-vue-components/resolvers';

import { createSvgIconsPlugin } from 'vite-plugin-svg-icons'
import path from 'path'


// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    vueDevTools(),
    
    // 配置 tailwindcss 插件
    tailwindcss(),
    
    // 配置 unplugin-vue-components 插件
    // 自动导入 Ant Design Vue 组件库中的组件
    // 并在需要使用时自动导入组件 (按需引入)
    Components({
      resolvers: [
        AntDesignVueResolver({
          importStyle: false, // css in js
        }),
      ],
    }),

    // 配置 vite-plugin-svg-icons 插件
    // 该插件用于将指定目录下的 SVG 图标文件转换为可在 Vue 组件中使用的 SVG Sprite
    createSvgIconsPlugin({
      // 指定项目中存放 SVG 图标的目录路径（插件会扫描此目录下的所有 .svg 文件）
      iconDirs: [path.resolve(process.cwd(), 'src/assets/icons')],
      // 定义生成的 <symbol> 元素的 id 属性的命名格式
      symbolId: 'icon-[name]',

      /**
       * 自定义 SVG Sprite 的插入位置
       * @default: body-last
       */
      inject: 'body-last',
      /**
         * 自定义 dom id
         * @default: __svg__icons__dom__
         */
      customDomId: '__svg__icons__dom__',
    }),

  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    },
  },
  server: {
    port: 15173,
    // proxy: {
    //   '/api': {
    //     target: 'http://localhost:28080',
    //     changeOrigin: true,
    //     secure: false,
    //     rewrite: (path) => path.replace(/^\/api/, ''),
    //   },
    // },
  },
})
