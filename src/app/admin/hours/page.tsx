import { PageStub } from "@/components/page-stub";

export default function Page() {
  return (
    <PageStub
      title="Evidenca ur"
      trail={[{ label: "Domov", href: "/admin" }, { label: "Evidenca ur" }]}
      hint="Mesečna evidenca po zaposlenih (Št.ur v mesecu)."
    />
  );
}
