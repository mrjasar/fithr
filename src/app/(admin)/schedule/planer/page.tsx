import { PageStub } from "@/components/page-stub";

export default function Page() {
  return (
    <PageStub
      title="Planer"
      trail={[{ label: "Domov", href: "/admin" }, { label: "Planer" }]}
      hint="Mesečni urnik – grid zaposleni × dnevi (FullCalendar resource view)."
    />
  );
}
