<template>
    <div class="max-w-4xl mx-auto">
        <!-- ヒーローセクション -->
        <section class="text-center mb-12">
            <h1
                class="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-orange-300 via-pink-400 to-purple-500 bg-clip-text text-transparent italic"
            >
                HEAT
            </h1>
        </section>

        <!-- お知らせセクション -->
        <section class="mb-12">
            <h2
                class="text-2xl font-bold text-gray-100 mb-6 pb-2 border-b-2 border-gradient-to-r from-orange-400 to-purple-500"
                style="
                    border-image: linear-gradient(
                            to right,
                            #fb923c,
                            #ec4899,
                            #a855f7
                        )
                        1;
                "
            >
                お知らせ
            </h2>
            <div class="space-y-4">
                <article
                    v-for="(notice, index) in notices"
                    :key="index"
                    class="bg-gray-800/60 backdrop-blur-sm p-6 rounded-lg shadow-lg hover:shadow-xl transition-all border border-purple-500/20 hover:border-pink-500/40"
                >
                    <div class="flex items-start justify-between mb-2">
                        <h3 class="text-xl font-semibold text-gray-100">
                            {{ notice.title }}
                        </h3>
                        <span
                            class="text-sm text-gray-400 whitespace-nowrap ml-4"
                        >
                            {{ notice.date }}
                        </span>
                    </div>
                    <p class="text-gray-300 leading-relaxed">
                        {{ notice.content }}
                    </p>
                </article>
            </div>
        </section>

        <!-- 更新履歴セクション -->
        <section class="mb-12">
            <h2
                class="text-2xl font-bold text-gray-100 mb-6 pb-2 border-b-2"
                style="
                    border-image: linear-gradient(
                            to right,
                            #fb923c,
                            #ec4899,
                            #a855f7
                        )
                        1;
                "
            >
                更新履歴
            </h2>
            <div
                class="bg-gray-800/60 backdrop-blur-sm rounded-lg shadow-lg p-6 border border-purple-500/20"
            >
                <ul class="space-y-3">
                    <li
                        v-for="(update, index) in updateHistory"
                        :key="index"
                        class="flex items-start"
                    >
                        <span class="text-sm text-gray-400 w-24 flex-shrink-0">
                            {{ update.date }}
                        </span>
                        <span class="text-gray-300">{{ update.content }}</span>
                    </li>
                </ul>
            </div>
        </section>

        <!-- リンクセクション -->
        <section class="mb-12">
            <h2
                class="text-2xl font-bold text-gray-100 mb-6 pb-2 border-b-2"
                style="
                    border-image: linear-gradient(
                            to right,
                            #fb923c,
                            #ec4899,
                            #a855f7
                        )
                        1;
                "
            >
                リンク
            </h2>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <a
                    href="https://www.instagram.com/team_heat46?igsh=c3ZuMGUzNXZhZDVh&utm_source=qr"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500 text-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-all transform hover:scale-105 flex items-center justify-center space-x-3"
                >
                    <svg
                        class="w-8 h-8"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"
                        />
                    </svg>
                    <span class="text-lg font-semibold">Instagram</span>
                </a>
                <a
                    href="https://www.net-menber.com/look/data/174033.html"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-all transform hover:scale-105 flex items-center justify-center space-x-3"
                >
                    <svg
                        class="w-8 h-8"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"
                        />
                    </svg>
                    <span class="text-lg font-semibold">スポーツやろうよ</span>
                </a>
            </div>
        </section>
    </div>
</template>

<script setup>
// お知らせデータ
const notices = ref([
    {
        title: "新規メンバー募集中！",
        date: "2024-11-12",
        content:
            "HEAT卓球サークルでは、一緒に卓球を楽しむメンバーを募集しています。初心者の方も大歓迎です！",
    },
    {
        title: "次回練習日のご案内",
        date: "2024-11-10",
        content:
            "次回の練習日は11月20日（水）19:00からです。皆様のご参加をお待ちしております。",
    },
]);

// 更新履歴データ
const updateHistory = ref([
    { date: "2024-11-12", content: "サイトを開設しました" },
    { date: "2024-11-10", content: "メンバー紹介ページを追加しました" },
    { date: "2024-11-08", content: "活動記録ページを追加しました" },
]);
</script>
