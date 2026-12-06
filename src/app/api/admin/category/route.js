import mongoose from "mongoose";
import { connectToMongo } from "@/app/lib/db";
import { NextResponse } from "next/server";
import { CategorySchema } from "@/app/lib/model/CategoryModel";

const SECRET = new TextEncoder().encode(process.env.NEXT_JWT);

export async function GET() {
  await mongoose.connect(connectToMongo);
  const alldata = await CategorySchema.find();
  return NextResponse.json({ alldata });
}

export async function POST(req) {
  const payload = await req.json();
  await mongoose.connect(connectToMongo);
  let success = false;

  const newData = new CategorySchema({
    categoryname: payload.category,
  });

  const result = await newData.save();

  if (result) {
    success = true;
  }

  return NextResponse.json({ result, success });
}
