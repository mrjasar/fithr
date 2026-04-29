/**
 * Seed a demo tenant that mirrors the FIT VAROVANJE-style admin
 * we crawled at moony.si: 1 company, 1 admin user, a handful of
 * locations, the equipment list, public holidays, and an hour fond
 * for the current year.
 */
import { PrismaClient, Role, ShiftType, AbsenceType } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash("demo1234", 10);

  const company = await prisma.company.upsert({
    where: { id: "00000000-0000-0000-0000-000000000001" },
    update: {},
    create: {
      id: "00000000-0000-0000-0000-000000000001",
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
    update: {},
    create: {
      email: "admin@demo.moony",
      passwordHash,
      firstName: "Vlasta",
      lastName: "Demo",
      role: Role.COMPANY_ADMIN,
      companyId: company.id,
    },
  });

  // Job role
  const varnostnik = await prisma.jobRole.upsert({
    where: { companyId_name: { companyId: company.id, name: "VARNOSTNIK" } },
    update: {},
    create: { companyId: company.id, name: "VARNOSTNIK" },
  });

  // Equipment — same items the live tenant had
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

  // Locations
  const loc1 = await prisma.location.create({
    data: {
      companyId: company.id,
      name: "OKRAJNO SODIŠČE V LJUBLJANI - MALA ULICA 3",
      address: "Mala ulica 3, 1000 Ljubljana, Slovenija",
      businessUnit: "PE Ljubljana",
      customerName: "ZZZS Miklošičeva 24, 1000 Ljubljana",
      latitude: 46.05273,
      longitude: 14.50769,
      sortOrder: 1,
    },
  });
  await prisma.location.create({
    data: {
      companyId: company.id,
      name: "VELEPOSLANIŠTVO REPUBLIKE KOREJE",
      address: "Slovenska cesta 54, 1000 Ljubljana",
      businessUnit: "PE Ljubljana",
      latitude: 46.05612,
      longitude: 14.50579,
      sortOrder: 2,
    },
  });
  await prisma.location.create({
    data: {
      companyId: company.id,
      name: "AZILNI DOM - KOTNIKOVA",
      address: "Kotnikova ulica 8, 1000 Ljubljana",
      businessUnit: "PE Ljubljana",
      sortOrder: 3,
    },
  });

  // Hour fund — current year
  const year = new Date().getFullYear();
  const monthlyHours = [168, 160, 184, 176, 168, 176, 184, 168, 176, 184, 168, 184];
  for (let m = 1; m <= 12; m++) {
    await prisma.fond.upsert({
      where: { companyId_year_month: { companyId: company.id, year, month: m } },
      update: { hours: monthlyHours[m - 1] },
      create: { companyId: company.id, year, month: m, hours: monthlyHours[m - 1] },
    });
  }

  // Slovenian public holidays (representative subset)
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
  for (const [date, name] of holidays) {
    await prisma.holiday.create({
      data: { companyId: company.id, date: new Date(date), name },
    });
  }

  // One demo employee linked to the admin user — so the dashboard isn't empty
  await prisma.employee.upsert({
    where: { userId: admin.id },
    update: {},
    create: {
      userId: admin.id,
      companyId: company.id,
      personnelNumber: "0001",
      jobRoleId: varnostnik.id,
      primaryLocationId: loc1.id,
      businessUnit: "PE Ljubljana",
      dailyHours: 8,
      monthlyQuotaFixed: 176,
      gpsRequired: true,
    },
  });

  console.log("Seeded.");
  console.log("Login: admin@demo.moony / demo1234");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
