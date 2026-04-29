import { PageStub } from "@/components/page-stub";

export default function Page() {
  return (
    <PageStub
      title="Objekti"
      trail={[{ label: "Domov", href: "/admin" }, { label: "Objekti" }]}
    />
  );
}
