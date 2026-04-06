import type { Metadata } from "next";
import { createSupabaseServerClient } from "@/lib/supabase-server";
import AdminClient from "./AdminClient";
import type { ContactMessage } from "@/lib/supabase";

export const metadata: Metadata = {
  title: "Admin — Contact Messages",
};

export const revalidate = 0;

async function getMessages(): Promise<ContactMessage[]> {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("contact_messages")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Failed to fetch messages:", error.message);
    return [];
  }

  return data ?? [];
}

export default async function AdminPage() {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const messages = await getMessages();

  return (
    <AdminClient
      messages={messages}
      userEmail={user?.email ?? ""}
    />
  );
}
