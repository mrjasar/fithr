import { PageStub } from "@/components/page-stub";

export default function Page() {
  return (
    <PageStub
      title="Obvestila"
      trail={[{ label: "Domov", href: "/admin" }, { label: "Obvestila" }]}
      hint="Email obvestila – seznam (Zadeva, Vsebina, Prejemniki, Poslano)."
    />
  );
}
