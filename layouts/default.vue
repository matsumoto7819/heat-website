<template>
    <div class="min-h-screen bg-gray-900 relative">
        <!-- 背景画像 -->
        <div
            class="fixed inset-0 bg-cover bg-center bg-no-repeat opacity-20"
            style="background-image: url('/heat-logo.png')"
        ></div>

        <!-- コンテンツオーバーレイ -->
        <div class="relative z-10">
            <!-- ヘッダー -->
            <header
                class="bg-gray-900/80 backdrop-blur-sm shadow-lg sticky top-0 z-50 border-b border-purple-500/30"
            >
                <nav class="container mx-auto px-4 py-4">
                    <div class="flex items-center justify-between">
                        <NuxtLink to="/" class="flex items-center">
                            <img
                                src="/image/HEAT_logo.jpg"
                                alt="HEAT ロゴ"
                                class="h-10 md:h-12 object-contain"
                                loading="eager"
                                fetchpriority="high"
                            />
                        </NuxtLink>

                        <!-- モバイルメニューボタン -->
                        <button
                            @click="mobileMenuOpen = !mobileMenuOpen"
                            class="md:hidden p-2 rounded-md text-gray-300 hover:bg-gray-800"
                            aria-label="メニュー"
                        >
                            <svg
                                class="w-6 h-6"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    v-if="!mobileMenuOpen"
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                    stroke-width="2"
                                    d="M4 6h16M4 12h16M4 18h16"
                                />
                                <path
                                    v-else
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                    stroke-width="2"
                                    d="M6 18L18 6M6 6l12 12"
                                />
                            </svg>
                        </button>

                        <!-- デスクトップメニュー -->
                        <div class="hidden md:flex space-x-6">
                            <NuxtLink
                                to="/"
                                class="text-gray-300 hover:text-orange-400 font-medium transition-colors"
                                active-class="text-orange-400 border-b-2 border-orange-400"
                            >
                                TOP
                            </NuxtLink>
                            <NuxtLink
                                to="/members"
                                class="text-gray-300 hover:text-pink-400 font-medium transition-colors"
                                active-class="text-pink-400 border-b-2 border-pink-400"
                            >
                                メンバー紹介
                            </NuxtLink>
                            <NuxtLink
                                to="/activities"
                                class="text-gray-300 hover:text-purple-400 font-medium transition-colors"
                                active-class="text-purple-400 border-b-2 border-purple-400"
                            >
                                活動記録
                            </NuxtLink>
                        </div>
                    </div>

                    <!-- モバイルメニュー -->
                    <div
                        v-if="mobileMenuOpen"
                        class="md:hidden mt-4 space-y-2 pb-4"
                    >
                        <NuxtLink
                            to="/"
                            @click="mobileMenuOpen = false"
                            class="block px-4 py-2 text-gray-300 hover:bg-gray-800 rounded-md font-medium"
                            active-class="bg-purple-900/50 text-orange-400"
                        >
                            TOP
                        </NuxtLink>
                        <NuxtLink
                            to="/members"
                            @click="mobileMenuOpen = false"
                            class="block px-4 py-2 text-gray-300 hover:bg-gray-800 rounded-md font-medium"
                            active-class="bg-purple-900/50 text-pink-400"
                        >
                            メンバー紹介
                        </NuxtLink>
                        <NuxtLink
                            to="/activities"
                            @click="mobileMenuOpen = false"
                            class="block px-4 py-2 text-gray-300 hover:bg-gray-800 rounded-md font-medium"
                            active-class="bg-purple-900/50 text-purple-400"
                        >
                            活動記録
                        </NuxtLink>
                    </div>
                </nav>
            </header>

            <!-- メインコンテンツ -->
            <main class="container mx-auto px-4 py-8">
                <NuxtPage />
            </main>

            <!-- フッター -->
            <footer
                class="bg-gray-900/90 backdrop-blur-sm border-t border-purple-500/30 mt-16"
            >
                <div class="container mx-auto px-4 py-8">
                    <div class="text-center">
                        <p
                            class="text-lg font-bold mb-4 bg-gradient-to-r from-orange-300 via-pink-400 to-purple-500 bg-clip-text text-transparent"
                        >
                            HEAT
                        </p>
                        <div class="flex justify-center space-x-6 mb-4">
                            <a
                                href="https://www.instagram.com/team_heat46?igsh=c3ZuMGUzNXZhZDVh&utm_source=qr"
                                target="_blank"
                                rel="noopener noreferrer"
                                class="text-gray-400 hover:text-pink-400 transition-colors"
                            >
                                Instagram
                            </a>
                            <a
                                href="https://www.net-menber.com/look/data/174033.html"
                                target="_blank"
                                rel="noopener noreferrer"
                                class="text-gray-400 hover:text-purple-400 transition-colors"
                            >
                                スポーツやろうよ
                            </a>
                        </div>
                        <p class="text-sm text-gray-500">
                            © {{ new Date().getFullYear() }} HEAT. All rights
                            reserved.
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    </div>
</template>

<script setup>
const mobileMenuOpen = ref(false);
</script>
