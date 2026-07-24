import { cookies } from "next/headers"
import { NextResponse } from "next/server"

export async function GET() {

  const cookieStore = await cookies()

  const xUser = cookieStore.get("x_user")?.value

  if (!xUser) {
    return NextResponse.json({
      connected: false
    })
  }

  const user = JSON.parse(xUser)

  return NextResponse.json({
    connected: true,
    user
  })
}