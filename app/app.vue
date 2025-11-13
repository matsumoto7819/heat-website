<template>
    <div>
        <!-- ローディング表示 -->
        <Transition name="fade">
            <div
                v-if="isLoading"
                class="fixed inset-0 z-[9999] flex items-center justify-center bg-gray-900/90 backdrop-blur-sm"
            >
                <div class="text-center">
                    <!-- スピナー -->
                    <div
                        class="mx-auto mb-4 h-12 w-12 animate-spin rounded-full border-4 border-purple-500/30 border-t-purple-500"
                    ></div>
                    <!-- テキスト -->
                    <p
                        class="text-lg font-semibold bg-gradient-to-r from-orange-300 via-pink-400 to-purple-500 bg-clip-text text-transparent"
                    >
                        Loading...
                    </p>
                </div>
            </div>
        </Transition>

        <NuxtLayout>
            <NuxtPage />
        </NuxtLayout>
    </div>
</template>

<script setup>
const isLoading = ref(true);
const router = useRouter();

// ページ遷移開始時にローディングを表示
router.beforeEach(() => {
    isLoading.value = true;
});

// ページ遷移完了時にローディングを非表示
router.afterEach(() => {
    // 少し遅延を入れてスムーズに
    setTimeout(() => {
        isLoading.value = false;
    }, 300);
});

// 初回読み込み完了時にローディングを非表示
onMounted(() => {
    setTimeout(() => {
        isLoading.value = false;
    }, 300);
});
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
    transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
    opacity: 0;
}
</style>
