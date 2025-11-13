<template>
    <div class="max-w-4xl mx-auto">
        <h1
            class="text-3xl md:text-4xl font-bold mb-8 text-center bg-gradient-to-r from-orange-300 via-pink-400 to-purple-500 bg-clip-text text-transparent"
        >
            メンバー紹介
        </h1>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div
                v-for="(member, index) in members"
                :key="index"
                class="bg-gray-800/60 backdrop-blur-sm rounded-lg shadow-lg hover:shadow-xl transition-all border border-purple-500/20 hover:border-pink-500/40 p-6"
            >
                <div class="flex flex-col items-center text-center">
                    <!-- アバター画像プレースホルダー -->
                    <div
                        class="w-24 h-24 bg-gradient-to-br from-orange-400 via-pink-500 to-purple-600 rounded-full flex items-center justify-center text-white text-3xl font-bold mb-4"
                    >
                        {{ member.name.charAt(0) }}
                    </div>
                    <h2 class="text-xl font-bold text-gray-100 mb-2">
                        {{ member.name }}
                    </h2>
                    <p class="text-gray-300 mb-3">
                        {{ member.role }}
                    </p>
                    <p class="text-gray-300 text-sm leading-relaxed">
                        {{ member.description }}
                    </p>
                    <div v-if="member.specialty" class="mt-4">
                        <span
                            class="inline-block bg-gradient-to-r from-orange-500/20 to-purple-500/20 text-orange-300 border border-orange-500/30 text-xs font-semibold px-3 py-1 rounded-full"
                        >
                            {{ member.specialty }}
                        </span>
                    </div>
                </div>
            </div>
        </div>

        <!-- メンバー募集セクション -->
        <div
            class="mt-12 bg-gradient-to-r from-orange-500/20 via-pink-500/20 to-purple-500/20 backdrop-blur-sm border border-purple-500/30 rounded-lg p-6 text-center"
        >
            <h2 class="text-2xl font-bold text-gray-100 mb-4">
                一緒に卓球を楽しみませんか？
            </h2>
            <p class="text-gray-300 mb-4">
                新規メンバーを随時募集しています。初心者の方も大歓迎です！
            </p>
            <a
                href="https://www.instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-block bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-all transform hover:scale-105"
            >
                お問い合わせはこちら
            </a>
        </div>
    </div>
</template>

<script setup>
// メンバーデータを contents/members.json から読み込む
import membersData from "../contents/members.json";

const members = ref(membersData);
</script>
