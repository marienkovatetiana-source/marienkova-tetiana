import { redirect } from "next/navigation";

// TODO: replace this with the VISEORI case page. The cards already link here,
// so they start working as soon as the page exists. Until then: the work list.
export default function ViseoriCase() {
  redirect("/#work");
}
