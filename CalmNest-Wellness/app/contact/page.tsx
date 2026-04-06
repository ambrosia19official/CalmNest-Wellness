import type { Metadata } from "next";
import ContactClient from "./ContactClient";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with the CalmNest Wellness team. We're here to answer your questions and help you take the first step.",
};

export default function ContactPage() {
  return <ContactClient />;
}
