import { PageStub } from "@/components/page-stub";

export default function Page() {
  return (
    <PageStub
      title="Kvota ur"
      trail={[{ label: "Domov", href: "/admin" }, { label: "Kvota ur" }]}
      hint="Št.ur / Fond ur in Manjko ur za vsakega zaposlenega."
    />
  );
}
