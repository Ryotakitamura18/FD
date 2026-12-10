// providers/MockAuthProvider.tsx
// Firebase を使わない仮のログイン機能（先生の FirebaseAuthProvider の代わり）
// ログイン状態はブラウザの localStorage に保存する
"use client"

import { useEffect, useMemo, useState } from "react"
import { AuthContext, type AuthContextValue, type AuthUser } from "@/contexts/AuthContext"

const STORAGE_KEY = "mock-auth-user"

const DEMO_USER: AuthUser = {
    uid: "demo-user",
    email: "demo@example.com",
}

export default function MockAuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<AuthUser | null>(null)
    const [loading, setLoading] = useState(true)

    // 画面を開いたときに、保存されているログイン状態を読み込む
    useEffect(() => {
        const saved = localStorage.getItem(STORAGE_KEY)
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setUser(saved ? (JSON.parse(saved) as AuthUser) : null)
        setLoading(false)
    }, [])

    const value = useMemo<AuthContextValue>(
        () => ({
            user,
            loading,
            getIdToken: async () => (user ? "mock-token" : null),
            signInWithGoogle: async () => {
                localStorage.setItem(STORAGE_KEY, JSON.stringify(DEMO_USER))
                setUser(DEMO_USER)
            },
            signOut: async () => {
                localStorage.removeItem(STORAGE_KEY)
                setUser(null)
            },
        }),
        [user, loading],
    )

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
