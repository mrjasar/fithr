import { PageStub } from "@/components/page-stub";

export default function Page() {
  return (
    <PageStub
      title="Arhiv"
      trail={[{ label: "Domov", href: "/admin" }, { label: "Arhiv" }]}
      hint="Mesečni arhiv evidenc – tabela z gumbi 'Pošlji evidenco'."
    />
  );
}
