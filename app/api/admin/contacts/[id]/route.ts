import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { createClient } from "@/lib/supabase/server";

export async function PATCH(
  request: Request,
  props: { params: Promise<{ id: string }> }
) {
  // 1. Verify Authentication
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
  }

  const { id } = await props.params;

  try {
    const body = await request.json();
    const { status } = body;

    if (!status || !["UNREAD", "READ", "ARCHIVED"].includes(status)) {
      return NextResponse.json({ error: "Invalid status value" }, { status: 400 });
    }

    const updated = await db.contactMessage.update({
      where: { id },
      data: { status },
    });

    return NextResponse.json({ success: true, contact: updated });
  } catch (err) {
    console.error(`Update contact error for ID ${id}:`, err);
    return NextResponse.json(
      { error: "Failed to update contact message status." },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: Request,
  props: { params: Promise<{ id: string }> }
) {
  // 1. Verify Authentication
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
  }

  const { id } = await props.params;

  try {
    await db.contactMessage.delete({
      where: { id },
    });

    return NextResponse.json({
      success: true,
      message: "Contact message deleted successfully.",
    });
  } catch (err) {
    console.error(`Delete contact error for ID ${id}:`, err);
    return NextResponse.json({ error: "Failed to delete contact message." }, { status: 500 });
  }
}
