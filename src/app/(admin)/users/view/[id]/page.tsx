import { PageStub } from "@/components/page-stub";

export default function Page() {
  return (
    <PageStub
      title="Zaposleni"
      trail={[{ label: "Domov", href: "/admin" }, { label: "Zaposleni", href: "/admin/users/employees" }, { label: "Uredi" }]}
    />
  );
}
