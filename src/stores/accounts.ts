import { defineStore } from 'pinia'

export type AccountType = 'LDAP' | 'Локальная'
export type LabelItem = { text: string }
export type Account = {
    id: string
    labels: LabelItem[]
    type: AccountType
    login: string
    password: string | null
}

const STORAGE_KEY = 'accounts-store'
const uid = () => Math.random().toString(36).slice(2) + Date.now().toString(36)

export const useAccountsStore = defineStore('accounts', {
    state: (): { accounts: Account[]; initialized: boolean } => ({
        accounts: [],
        initialized: false,
    }),
    actions: {
        load(): void {
            if (this.initialized) return
            const raw = localStorage.getItem(STORAGE_KEY)
            if (raw) {
                try {
                    const parsed = JSON.parse(raw) as Account[]
                    if (Array.isArray(parsed)) this.accounts = parsed
                } catch {}
            }
            this.initialized = true
        },
        persist(): void {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(this.accounts))
        },
        add(): void {
            this.accounts.push({
                id: uid(),
                labels: [],
                type: 'Локальная',
                login: '',
                password: '',
            })
            this.persist()
        },
        update(payload: { id: string } & Partial<Omit<Account, 'id'>>): void {
            const i = this.accounts.findIndex((a) => a.id === payload.id)
            if (i === -1) return
            this.accounts[i] = { ...this.accounts[i], ...payload }
            this.persist()
        },
        remove(id: string): void {
            this.accounts = this.accounts.filter((a) => a.id !== id)
            this.persist()
        },
    },
})
