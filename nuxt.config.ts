// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
    devtools: { enabled: true },
    modules: ["@nuxtjs/tailwindcss"],
    // 静的サイト生成（SSG）を有効化
    ssr: false, // 静的生成の場合は false
    nitro: {
        prerender: {
            routes: ["/", "/members", "/activities"],
            crawlLinks: true, // リンクを自動的にクロール
        },
    },
    app: {
        head: {
            title: "HEAT 卓球サークル",
            link: [
                {
                    rel: "icon",
                    type: "image/x-icon",
                    href: "/favicon.ico",
                },
                // 背景画像のpreload（パフォーマンス向上）
                {
                    rel: "preload",
                    as: "image",
                    href: "/heat-logo.png",
                },
                // ロゴ画像のpreload
                {
                    rel: "preload",
                    as: "image",
                    href: "/image/HEAT_logo.jpg",
                },
            ],
        },
    },
});
