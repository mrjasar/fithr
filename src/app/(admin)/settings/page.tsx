import { PageStub } from "@/components/page-stub";

export default function Page() {
  return (
    <PageStub
      title="Nastavitve"
      trail={[{ label: "Domov", href: "/admin" }, { label: "Podjetja", href: "/admin" }, { label: "Uredi" }]}
    />
  );
}
