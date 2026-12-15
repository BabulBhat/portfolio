import { connectToMongo } from "@/app/lib/db";
import { CategorySchema } from "@/app/lib/model/CategoryModel";
import { NextResponse } from "next/server";

export async function PUT(req, { params }) {
  try {
    const { id } = await params;
    const payload = await req.json();
    await connectToMongo();
    const result = await CategorySchema.findByIdAndUpdate(
      id,
      { categoryname: payload },
      {
        returnDocument: "after",
        runValidators: true,
      },
    );
    console.log(result);

    if (!result) {
      return NextResponse.json(
        { message: "Category Not Found" },
        { status: 404 },
      );
    }
    return NextResponse.json(
      { message: "Update Successfully" },
      { status: 200 },
    );
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(req, { params }) {
  try {
    const { id } = await params;
    await connectToMongo();
    const result = await CategorySchema.findByIdAndDelete(id);
    if (!result) {
      return NextResponse.json(
        { message: "Category Not Found" },
        { status: 404 },
      );
    }
    return NextResponse.json(
      { message: "Delete Successfully" },
      { status: 200 },
    );
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
