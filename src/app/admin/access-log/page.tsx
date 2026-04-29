import { PageStub } from "@/components/page-stub";

export default function Page() {
  return (
    <PageStub
      title="Zgodovina prijav"
      trail={[{ label: "Domov", href: "/admin" }, { label: "Zgodovina prijav" }]}
    />
  );
}
