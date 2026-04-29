import { PageStub } from "@/components/page-stub";

export default function Page() {
  return (
    <PageStub
      title="Vloga podpisnika"
      trail={[{ label: "Domov", href: "/admin" }, { label: "Vloga podpisnika" }]}
    />
  );
}
