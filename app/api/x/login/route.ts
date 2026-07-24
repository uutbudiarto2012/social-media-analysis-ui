import { NextResponse } from "next/server"
import { generateCodeChallenge, generateCodeVerifier, generateState } from "@/lib/x-oauth"

export async function GET() {
  const verifier = generateCodeVerifier()
  const challenge = generateCodeChallenge(verifier)
  const state = generateState()

  const params = new URLSearchParams({
    response_type: "code",
    client_id: process.env.X_CLIENT_ID!,
    redirect_uri: process.env.X_REDIRECT_URI!,
    scope: "users.read tweet.read follows.read offline.access",
    state,
    code_challenge: challenge,
    code_challenge_method: "S256",
  })

  const authUrl = `https://x.com/i/oauth2/authorize?${params}`

  const res = NextResponse.redirect(authUrl)

  res.cookies.set("x_verifier", verifier)
  res.cookies.set("x_state", state)

  return res
}