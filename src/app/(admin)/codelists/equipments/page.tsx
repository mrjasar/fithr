import { PageStub } from "@/components/page-stub";

export default function Page() {
  return (
    <PageStub
      title="Oprema"
      trail={[{ label: "Domov", href: "/admin" }, { label: "Oprema" }]}
    />
  );
}
