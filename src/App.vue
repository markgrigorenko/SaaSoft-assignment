<template>
    <div class="min-h-screen bg-[#F6F6FB] flex justify-center items-center">
        <div class="p-6 bg-white rounded-xl shadow-lg max-w-5xl mx-auto w-full">
            <div class="flex items-center justify-between mb-3">
                <h1 class="text-2xl font-bold text-[#313762]">
                    Учетные записи
                </h1>
                <button
                    @click="add"
                    class="bg-blue-500 text-white px-3 py-1.5 transition-colors duration-300 ease-in-out hover:bg-blue-600 cursor-pointer rounded-md flex items-center"
                >
                    <PlusCircleIcon class="w-5 h-5 mr-1" />
                    Добавить учетную запись
                </button>
            </div>

            <div class="alert shadow-sm my-6 bg-white border border-blue-50">
                <span class="text-[#313762]">
                    Для указания нескольких меток для одной пары логин/пароль
                    используйте разделитель ";"
                </span>
            </div>

            <div
                v-if="store.accounts.length > 0"
                class="hidden md:grid md:grid-cols-12 md:gap-4 xl:gap-6 md:px-1 md:pb-2 text-xs text-[#313762] opacity-70"
            >
                <div class="md:col-span-4 xl:col-span-4">Метки</div>
                <div class="md:col-span-2 xl:col-span-2">Тип записи</div>
                <div class="md:col-span-3 xl:col-span-3">Логин</div>
                <div class="md:col-span-3 xl:col-span-3">Пароль</div>
            </div>

            <div class="space-y-4">
                <AccountRow
                    v-for="acc in store.accounts"
                    :key="acc.id"
                    :account="acc"
                />
            </div>

            <div
                v-if="store.accounts.length === 0"
                class="mt-10 opacity-60 text-[#313762]"
            >
                Нет учетных записей. Нажмите «Добавить учетную запись».
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
    import AccountRow from './components/AccountRow.vue'

    import { onMounted } from 'vue'
    import { useAccountsStore } from './stores/accounts'

    import { PlusCircleIcon } from '@heroicons/vue/24/solid'

    const store = useAccountsStore()
    const add = () => store.add()
    onMounted(() => store.load())
</script>
