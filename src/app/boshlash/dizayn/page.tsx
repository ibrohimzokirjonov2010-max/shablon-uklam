import { redirect } from "next/navigation";

/** The step lives in the one-question flow now. */
export default function Page() {
  redirect("/boshlash?savol=dizayn");
}
