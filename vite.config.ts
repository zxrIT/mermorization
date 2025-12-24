import {defineConfig} from 'vite'
import path from "path"
import vue from '@vitejs/plugin-vue'
import preloadImages from "./Plugins/preloadImages.ts";
import ViteAutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import {ElementPlusResolver} from 'unplugin-vue-components/resolvers'
import IconsResolver from 'unplugin-icons/resolver'
import Icons from 'unplugin-icons/vite'

export default defineConfig(() => {
    return {
        plugins: [vue(), ViteAutoImport({
            imports: ['vue', 'vue-router'],
            dts: 'src/auto-imports.d.ts'
        }), Components({
            resolvers: [
                ElementPlusResolver(),
                IconsResolver({
                    enabledCollections: ['ep'],
                }),
            ],
            dts: 'src/components.d.ts',
        }), Icons({
            autoInstall: true,
        }), preloadImages({
            dir: "src/assets/static/**/*.{jpg,png,svg}",
            attr: {
                rel: "preload",
            }
        })],
        resolve: {alias: {"@": path.resolve(process.cwd(), "src")}},
    }
})
