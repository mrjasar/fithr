/**
 * Idempotent seed: every record uses upsert with a stable ID so that
 * `tsx prisma/seed.ts` can run on every Vercel build without duplicating
 * data. Creates a demo company, an admin user, and enough lookup data
 * to make the dashboard look populated.
 */
import { PrismaClient, Role } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

const COMPANY_ID = "00000000-0000-0000-0000-000000000001";
const LOC_IDS = [
  "00000000-0000-0000-0000-0000000000a1",
  "00000000-0000-0000-0000-0000000000a2",
  "00000000-0000-0000-0000-0000000000a3",
];

async function main() {
  const passwordHash = await bcrypt.hash("demo1234", 10);

  const company = await prisma.company.upsert({
    where: { id: COMPANY_ID },
    update: {},
    create: {
      id: COMPANY_ID,
      name: "DEMO VAROVANJE d.d.",
      address: "Mala ulica 1",
      postalCode: "1000",
      city: "Ljubljana",
      nightStart: "22:00",
      nightEnd: "06:00",
    },
  });

  const admin = await prisma.user.upsert({
    where: { email: "admin@demo.moony" },
    update: { passwordHash },
    create: {
      email: "admin@demo.moony",
      passwordHash,
      firstName: "Vlasta",
      lastName: "Demo",
      role: Role.COMPANY_ADMIN,
      companyId: company.id,
    },
  });

  const varnostnik = await prisma.jobRole.upsert({
    where: { companyId_name: { companyId: company.id, name: "VARNOSTNIK" } },
    update: {},
    create: { companyId: company.id, name: "VARNOSTNIK" },
  });

  for (const name of [
    "Orožje",
    "Plinski razpršilec",
    "Sredstva za vezanje in vklepanje",
    "Delovna obleka",
  ]) {
    await prisma.equipment.upsert({
      where: { companyId_name: { companyId: company.id, name } },
      update: {},
      create: { companyId: company.id, name },
    });
  }

  const locationSeeds = [
    {
      id: LOC_IDS[0],
      name: "OKRAJNO SODIŠČE V LJUBLJANI - MALA ULICA 3",
      address: "Mala ulica 3, 1000 Ljubljana, Slovenija",
      businessUnit: "PE Ljubljana",
      customerName: "ZZZS Miklošičeva 24, 1000 Ljubljana",
      latitude: 46.05273,
      longitude: 14.50769,
      sortOrder: 1,
    },
    {
      id: LOC_IDS[1],
      name: "VELEPOSLANIŠTVO REPUBLIKE KOREJE",
      address: "Slovenska cesta 54, 1000 Ljubljana",
      businessUnit: "PE Ljubljana",
      customerName: null,
      latitude: 46.05612,
      longitude: 14.50579,
      sortOrder: 2,
    },
    {
      id: LOC_IDS[2],
      name: "AZILNI DOM - KOTNIKOVA",
      address: "Kotnikova ulica 8, 1000 Ljubljana",
      businessUnit: "PE Ljubljana",
      customerName: null,
      latitude: null,
      longitude: null,
      sortOrder: 3,
    },
  ];

  for (const loc of locationSeeds) {
    await prisma.location.upsert({
      where: { id: loc.id },
      update: {
        name: loc.name,
        address: loc.address,
        businessUnit: loc.businessUnit,
        customerName: loc.customerName,
        latitude: loc.latitude,
        longitude: loc.longitude,
        sortOrder: loc.sortOrder,
      },
      create: { ...loc, companyId: company.id },
    });
  }

  const year = new Date().getFullYear();
  const monthlyHours = [168, 160, 184, 176, 168, 176, 184, 168, 176, 184, 168, 184];
  for (let m = 1; m <= 12; m++) {
    await prisma.fond.upsert({
      where: { companyId_year_month: { companyId: company.id, year, month: m } },
      update: { hours: monthlyHours[m - 1] },
      create: { companyId: company.id, year, month: m, hours: monthlyHours[m - 1] },
    });
  }

  const holidays = [
    [`${year}-01-01`, "Novo leto"],
    [`${year}-01-02`, "Novo leto"],
    [`${year}-02-08`, "Prešernov dan"],
    [`${year}-04-27`, "Dan upora proti okupatorju"],
    [`${year}-05-01`, "Praznik dela"],
    [`${year}-05-02`, "Praznik dela"],
    [`${year}-06-25`, "Dan državnosti"],
    [`${year}-08-15`, "Marijino vnebovzetje"],
    [`${year}-10-31`, "Dan reformacije"],
    [`${year}-11-01`, "Dan spomina na mrtve"],
    [`${year}-12-25`, "Božič"],
    [`${year}-12-26`, "Dan samostojnosti in enotnosti"],
  ] as const;

  // Holiday has no natural unique key in the schema, so use a stable
  // synthetic uuid derived from companyId + date and upsert by id.
  for (const [date, name] of holidays) {
    const id = holidayId(company.id, date);
    await prisma.holiday.upsert({
      where: { id },
      update: { name },
      create: { id, companyId: company.id, date: new Date(date), name },
    });
  }

  await prisma.employee.upsert({
    where: { userId: admin.id },
    update: {},
    create: {
      userId: admin.id,
      companyId: company.id,
      personnelNumber: "0001",
      jobRoleId: varnostnik.id,
      primaryLocationId: LOC_IDS[0],
      businessUnit: "PE Ljubljana",
      dailyHours: 8,
      monthlyQuotaFixed: 176,
      gpsRequired: true,
    },
  });

  console.log("Seeded.");
  console.log("Login: admin@demo.moony / demo1234");
}

// Deterministic v5-ish UUID from a string — keeps holiday rows stable
// across re-seeds without needing a unique index in the schema.
function holidayId(companyId: string, date: string): string {
  const seed = `${companyId}:${date}`;
  let h1 = 0x12345678,
    h2 = 0x9abcdef0;
  for (let i = 0; i < seed.length; i++) {
    const c = seed.charCodeAt(i);
    h1 = Math.imul(h1 ^ c, 2654435761) >>> 0;
    h2 = Math.imul(h2 ^ c, 1597334677) >>> 0;
  }
  const hex = (h1.toString(16).padStart(8, "0") + h2.toString(16).padStart(8, "0"))
    .padEnd(32, "0")
    .slice(0, 32);
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20, 32)}`;
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
