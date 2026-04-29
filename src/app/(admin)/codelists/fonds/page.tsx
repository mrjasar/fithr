import { PageStub } from "@/components/page-stub";

export default function Page() {
  return (
    <PageStub
      title="Fond ur"
      trail={[{ label: "Domov", href: "/admin" }, { label: "Fond ur" }]}
    />
  );
}
