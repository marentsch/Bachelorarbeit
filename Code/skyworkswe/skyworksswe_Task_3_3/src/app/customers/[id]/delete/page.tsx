import db from "@/src/db";
import { redirect } from "next/navigation";

export default async function DeleteCustomer({ params }: { params: { id: string } }) {
  if (typeof window === 'undefined') {
    try {
      await db.execute("DELETE FROM kunden WHERE id = ?", [params.id]);
      redirect('/customers');
    } catch (error) {
      console.error(error);
    }
  }
}