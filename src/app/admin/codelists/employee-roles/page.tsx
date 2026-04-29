import { PageStub } from "@/components/page-stub";

export default function Page() {
  return (
    <PageStub
      title="Delovna mesta"
      trail={[{ label: "Domov", href: "/admin" }, { label: "Delovna mesta" }]}
    />
  );
}
