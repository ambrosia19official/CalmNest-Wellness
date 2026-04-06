"use server";

import { createSupabaseServerClient } from "@/lib/supabase-server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function login(
  _prevState: { error: string } | null,
  formData: FormData
) {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  const supabase = await createSupabaseServerClient();

  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    return { error: "Invalid email or password. Please try again." };
  }

  redirect("/admin");
}

export async function logout() {
  const supabase = await createSupabaseServerClient();
  await supabase.auth.signOut();
  redirect("/admin/login");
}

export async function deleteMessages(ids: string[]): Promise<{ error?: string }> {
  if (!ids.length) return {};

  const supabase = await createSupabaseServerClient();

  const { error } = await supabase
    .from("contact_messages")
    .delete()
    .in("id", ids);

  if (error) {
    return { error: "Failed to delete messages. Please try again." };
  }

  revalidatePath("/admin");
  return {};
}
