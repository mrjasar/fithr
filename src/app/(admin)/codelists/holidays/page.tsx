import { PageStub } from "@/components/page-stub";

export default function Page() {
  return (
    <PageStub
      title="Prazniki"
      trail={[{ label: "Domov", href: "/admin" }, { label: "Prazniki" }]}
    />
  );
}
