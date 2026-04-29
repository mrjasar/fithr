import { PageStub } from "@/components/page-stub";

export default function Page() {
  return (
    <PageStub
      title="Arhiv uporabnikov"
      trail={[{ label: "Domov", href: "/admin" }, { label: "Arhiv uporabnikov" }]}
    />
  );
}
