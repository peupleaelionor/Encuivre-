import { redirect } from "next/navigation";

/** L'ancien écran de connexion n'existe plus : on entre directement. */
export default function LoginPage() {
  redirect("/ceo");
}
