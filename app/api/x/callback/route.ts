import { NextResponse } from "next/server"
import { cookies } from "next/headers"

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url)

  const code = searchParams.get("code")
  const state = searchParams.get("state")

  const cookieStore = await cookies()

  const verifier = cookieStore.get("x_verifier")?.value
  const storedState = cookieStore.get("x_state")?.value

  if (!code || !verifier || state !== storedState) {
    return NextResponse.json({ error: "Invalid OAuth state" })
  }

  const tokenRes = await fetch(`${process.env.X_API_BASE_URL}/2/oauth2/token`, {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      Authorization:
        "Basic " +
        Buffer.from(
          `${process.env.X_CLIENT_ID}:${process.env.X_CLIENT_SECRET}`
        ).toString("base64"),
    },
    body: new URLSearchParams({
      code,
      grant_type: "authorization_code",
      client_id: process.env.X_CLIENT_ID!,
      redirect_uri: process.env.X_REDIRECT_URI!,
      code_verifier: verifier,
    }),
  })

  const tokenData = await tokenRes.json()

  const accessToken = tokenData.access_token

  if (!accessToken) {
    return NextResponse.json({ error: tokenData })
  }

  // fetch user profile
  const userRes = await fetch(
    `${process.env.X_API_BASE_URL}/2/users/me?user.fields=public_metrics,created_at`,
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    }
  )

  const user = await userRes.json()
  const res = NextResponse.redirect(process.env.REDIRECT_URL!)
  res.cookies.set("x_user", JSON.stringify(user.data))
  return res;
}