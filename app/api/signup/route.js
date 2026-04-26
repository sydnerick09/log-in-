import { NextResponse } from "next/server";

let users = []; // temporary storage (use DB later)

export async function POST(req) {
  const { email, password } = await req.json();

  if (!email || !password) {
    return NextResponse.json({ message: "All fields required" }, { status: 400 });
  }

  const exists = users.find((u) => u.email === email);
  if (exists) {
    return NextResponse.json({ message: "User already exists" }, { status: 400 });
  }

  users.push({ email, password });

  return NextResponse.json({ message: "Signup successful" });
}