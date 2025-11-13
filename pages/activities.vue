<template>
    <div class="max-w-4xl mx-auto">
        <h1
            class="text-3xl md:text-4xl font-bold mb-8 text-center bg-gradient-to-r from-orange-300 via-pink-400 to-purple-500 bg-clip-text text-transparent"
        >
            活動記録
        </h1>

        <div class="space-y-8">
            <article
                v-for="(activity, index) in activities"
                :key="index"
                class="bg-gray-800/60 backdrop-blur-sm rounded-lg shadow-lg hover:shadow-xl transition-all border border-purple-500/20 hover:border-pink-500/40 overflow-hidden"
            >
                <div class="p-6">
                    <div class="flex items-center justify-between mb-4">
                        <h2 class="text-2xl font-bold text-gray-100">
                            {{ activity.title }}
                        </h2>
                        <span
                            class="text-sm text-gray-300 bg-gray-700/50 border border-purple-500/30 px-3 py-1 rounded-full"
                        >
                            {{ activity.date }}
                        </span>
                    </div>

                    <div v-if="activity.location" class="mb-4">
                        <span class="text-gray-300 text-sm">
                            📍 {{ activity.location }}
                        </span>
                    </div>

                    <p class="text-gray-300 leading-relaxed mb-4">
                        {{ activity.description }}
                    </p>

                    <div v-if="activity.participants" class="mb-4">
                        <p class="text-sm text-gray-300 mb-2">
                            <strong>参加者:</strong>
                            {{ activity.participants }}名
                        </p>
                    </div>

                    <div
                        v-if="
                            activity.highlights &&
                            activity.highlights.length > 0
                        "
                        class="mt-4"
                    >
                        <h3 class="text-lg font-semibold text-gray-100 mb-2">
                            ハイライト
                        </h3>
                        <ul
                            class="list-disc list-inside space-y-1 text-gray-300"
                        >
                            <li
                                v-for="(
                                    highlight, hIndex
                                ) in activity.highlights"
                                :key="hIndex"
                            >
                                {{ highlight }}
                            </li>
                        </ul>
                    </div>

                    <div
                        v-if="activity.photos && activity.photos.length > 0"
                        class="mt-4 grid grid-cols-2 md:grid-cols-3 gap-2"
                    >
                        <div
                            v-for="(photo, pIndex) in activity.photos"
                            :key="pIndex"
                            class="aspect-square bg-gray-700/50 border border-purple-500/20 rounded-lg flex items-center justify-center text-gray-400"
                        >
                            <svg
                                class="w-12 h-12"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                    stroke-width="2"
                                    d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                                />
                            </svg>
                        </div>
                    </div>
                </div>
            </article>
        </div>

        <!-- 活動予定セクション -->
        <div v-if="upcomingActivities.length > 0" class="mt-12">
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
                今後の活動予定
            </h2>
            <div class="space-y-4">
                <div
                    v-for="(activity, index) in upcomingActivities"
                    :key="index"
                    class="bg-gradient-to-r from-orange-500/20 via-pink-500/20 to-purple-500/20 backdrop-blur-sm border-l-4 border-purple-500 p-4 rounded"
                >
                    <div class="flex items-center justify-between mb-2">
                        <h3 class="text-lg font-semibold text-gray-100">
                            {{ activity.title }}
                        </h3>
                        <span class="text-sm text-orange-400 font-semibold">
                            {{ activity.date }}
                        </span>
                    </div>
                    <p class="text-gray-300 text-sm">
                        {{ activity.description }}
                    </p>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
// 活動記録データを contents/activities.json から読み込む
import activitiesData from "../contents/activities.json";

const activities = ref(activitiesData.activities);
const upcomingActivities = ref(activitiesData.upcomingActivities);
</script>
