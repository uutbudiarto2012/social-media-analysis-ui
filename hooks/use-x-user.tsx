"use client"

import { XUser } from "@/types/twitter"
import { useEffect, useState } from "react"


export function useXUser() {
  const [user, setUser] = useState<XUser | null>(null)
  const [loading, setLoading] = useState(true)
  const [connected, setConnected] = useState(false)

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await fetch("/api/x/me")
        const data = await res.json()

        if (data.connected) {
          setUser(data.user)
          setConnected(true)
        }
      } catch (error) {
        console.error("Failed to fetch X user", error)
      } finally {
        setLoading(false)
      }
    }

    fetchUser()
  }, [])

  const disconnect = async () => {
    try {
      await fetch("/api/x/disconnect", {
        method: "POST",
      })

      setUser(null)
      setConnected(false)
    } catch (error) {
      console.error("Failed to disconnect X", error)
    }
  }

  return {
    disconnect,
    user,
    connected,
    loading,
  }
}