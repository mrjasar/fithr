import { PageStub } from "@/components/page-stub";

export default function Page() {
  return (
    <PageStub
      title="Obvestila"
      trail={[{ label: "Domov", href: "/admin" }, { label: "Obvestila" }]}
      hint="In-app announcements (Naslov, Datum objave, Tip objave)."
    />
  );
}
