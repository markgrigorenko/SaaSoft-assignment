<template>
    <div
        class="bg-blue-50 rounded-3xl p-5 md:bg-transparent md:p-0 md:rounded-none"
    >
        <form
            class="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4 xl:gap-6 items-start"
            @submit.prevent
            :aria-label="`Учетная запись ${props.account.login || ''}`"
        >
            <label
                class="col-span-1 text-sm text-gray-700 md:hidden"
                :for="ids.labels"
            >
                Метки
            </label>
            <div
                class="relative mt-2 col-span-1 md:col-span-4 xl:col-span-4 min-w-0"
            >
                <input
                    :id="ids.labels"
                    :value="labelsInput"
                    @input="onLabelsInput"
                    @blur="onBlurLabels"
                    :maxlength="50"
                    autocomplete="off"
                    name="labels"
                    :class="[
                        'block w-full min-w-0 border border-gray-300 rounded-md p-2 bg-white text-gray-900 placeholder-gray-400',
                        errors.labels ? 'border-red-500' : '',
                    ]"
                    placeholder="Метки"
                />
            </div>

            <label
                class="col-span-1 text-sm text-gray-700 md:hidden"
                :for="ids.type"
            >
                Тип записи
            </label>
            <div
                class="relative inline-block mt-2 col-span-1 md:col-span-2 xl:col-span-2 w-full min-w-0"
            >
                <select
                    :id="ids.type"
                    v-model="typeInput"
                    @change="onChangeType"
                    name="accountType"
                    class="block w-full min-w-0 appearance-none bg-white border border-gray-300 rounded-md p-2 pr-8 text-gray-900"
                >
                    <option value="Локальная">Локальная</option>
                    <option value="LDAP">LDAP</option>
                </select>
                <div
                    class="absolute top-1/2 right-2 -translate-y-1/2 pointer-events-none"
                >
                    <ChevronDownIcon class="w-5 h-5 text-gray-500" />
                </div>
            </div>

            <label
                class="col-span-1 text-sm text-gray-700 md:hidden"
                :for="ids.login"
            >
                Логин
            </label>
            <div
                class="relative mt-2 col-span-1 md:col-span-3 xl:col-span-3 min-w-0"
            >
                <input
                    :id="ids.login"
                    v-model.trim="loginInput"
                    @blur="onBlurLogin"
                    :maxlength="100"
                    autocomplete="username"
                    name="username"
                    :class="[
                        'block w-full min-w-0 border border-gray-300 rounded-md p-2 bg-white text-gray-900 placeholder-gray-400',
                        errors.login ? 'border-red-500' : '',
                    ]"
                    placeholder="Логин"
                />
            </div>

            <label
                class="col-span-1 text-sm text-gray-700 md:hidden"
                :for="ids.password"
            >
                Пароль
            </label>
            <div class="col-span-1 md:col-span-3 xl:col-span-3 mt-2 min-w-0">
                <div class="flex items-center gap-2">
                    <template v-if="typeInput === 'Локальная'">
                        <div class="relative flex-1 min-w-0">
                            <input
                                :id="ids.password"
                                v-model.trim="passwordInput"
                                @blur="onBlurPassword"
                                :maxlength="100"
                                :autocomplete="passwordAutocomplete"
                                name="current-password"
                                :type="passwordInputType"
                                :class="[
                                    'block w-full min-w-0 border border-gray-300 rounded-md p-2 pr-10 bg-white text-gray-900 placeholder-gray-400',
                                    errors.password ? 'border-red-500' : '',
                                ]"
                                placeholder="Пароль"
                            />
                            <button
                                type="button"
                                class="absolute inset-y-0 right-2 my-auto flex items-center justify-center text-gray-500 hover:text-gray-700"
                                @click="togglePassword"
                                :aria-label="
                                    passwordInputType === 'password'
                                        ? 'Показать пароль'
                                        : 'Скрыть пароль'
                                "
                            >
                                <EyeIcon
                                    v-if="passwordInputType === 'password'"
                                    class="w-5 h-5"
                                />
                                <EyeSlashIcon v-else class="w-5 h-5" />
                            </button>
                        </div>
                    </template>

                    <button
                        type="button"
                        class="cursor-pointer text-rose-700 bg-rose-100 border border-rose-200 px-3 py-2.5 rounded-md hover:bg-rose-200 active:bg-rose-200 focus:outline-none focus:ring-2 focus:ring-rose-200 transition-colors duration-200 flex items-center justify-center"
                        @click="onRemove"
                        :aria-label="`Удалить учетную запись ${props.account.login || ''}`"
                    >
                        <XMarkIcon class="w-5 h-5" />
                    </button>
                </div>
            </div>
        </form>
    </div>
</template>

<script setup lang="ts">
    import { computed, reactive, ref, watchEffect } from 'vue'
    import { useAccountsStore } from '../stores/accounts'
    import type { Account } from '../stores/accounts'
    import {
        ChevronDownIcon,
        XMarkIcon,
        EyeIcon,
        EyeSlashIcon,
    } from '@heroicons/vue/24/solid'

    const props = defineProps<{ account: Account }>()
    const store = useAccountsStore()

    const labelsInput = ref<string>('')
    const typeInput = ref<Account['type']>('Локальная')
    const loginInput = ref<string>('')
    const passwordInput = ref<string>('')

    const showPassword = ref(false)

    const errors = reactive<{
        labels: boolean
        login: boolean
        password: boolean
    }>({
        labels: false,
        login: false,
        password: false,
    })

    const ids = computed(() => ({
        labels: `labels-${props.account.id}`,
        type: `type-${props.account.id}`,
        login: `login-${props.account.id}`,
        password: `password-${props.account.id}`,
    }))

    watchEffect(() => {
        labelsInput.value = props.account.labels.map((l) => l.text).join('; ')
        typeInput.value = props.account.type
        loginInput.value = props.account.login
        passwordInput.value = props.account.password ?? ''
    })

    const passwordInputType = computed<'text' | 'password'>(() =>
        showPassword.value ? 'text' : 'password',
    )
    const passwordAutocomplete = computed<'current-password' | 'new-password'>(
        () => 'current-password',
    )

    const normalizedLabels = computed<{ text: string }[]>(() => {
        const raw = labelsInput.value.trim()
        if (!raw) return []
        return raw
            .split(';')
            .map((s) => s.trim())
            .filter(Boolean)
            .map((text) => ({ text }))
    })

    const onLabelsInput = (e: Event) => {
        labelsInput.value = (e.target as HTMLInputElement).value
    }

    const onBlurLabels = () => {
        errors.labels = labelsInput.value.length > 50
        if (!errors.labels)
            store.update({
                id: props.account.id,
                labels: normalizedLabels.value,
            })
    }

    const onChangeType = () => {
        if (typeInput.value === 'LDAP') {
            passwordInput.value = ''
            errors.password = false
            store.update({ id: props.account.id, type: 'LDAP', password: null })
        } else {
            store.update({
                id: props.account.id,
                type: 'Локальная',
                password: '',
            })
        }
    }

    const onBlurLogin = () => {
        errors.login =
            loginInput.value.length === 0 || loginInput.value.length > 100
        if (!errors.login)
            store.update({ id: props.account.id, login: loginInput.value })
    }

    const onBlurPassword = () => {
        if (typeInput.value !== 'Локальная') return
        errors.password =
            passwordInput.value.length === 0 || passwordInput.value.length > 100
        if (!errors.password)
            store.update({
                id: props.account.id,
                password: passwordInput.value,
            })
    }

    const togglePassword = () => {
        showPassword.value = !showPassword.value
    }

    const onRemove = () => store.remove(props.account.id)
</script>
