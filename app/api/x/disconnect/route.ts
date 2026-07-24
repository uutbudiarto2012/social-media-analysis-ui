import { NextResponse } from "next/server"

export async function POST() {

  const res = NextResponse.json({
    success: true
  })

  res.cookies.delete("x_user")
  res.cookies.delete("x_token")

  return res
}