import { PageStub } from "@/components/page-stub";

export default function Page() {
  return (
    <PageStub
      title="Poročila o delu"
      trail={[{ label: "Domov", href: "/admin" }, { label: "Poročila o delu" }]}
    />
  );
}
