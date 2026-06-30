import "dotenv/config";
import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL! });
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log("Seeding database...");

  await prisma.school.deleteMany();

  // 0. School
  const school = await prisma.school.create({
    data: {
      id: "cm0_default_school_id",
      name: "CEM Frères Bouzid",
      slug: "cem-bouzid",
      address: "15 Rue des Frères Bouzid, Alger",
      phone: "021 00 00 01",
      email: "contact@cem-bouzid.dz",
    },
  });
  const s = school.id;
  console.log(`Created school: ${school.name}`);

  // 1. Academic Year
  const academicYear = await prisma.academicYear.create({
    data: { name: "2025-2026", startDate: new Date("2025-09-15"), endDate: new Date("2026-06-30"), isActive: true, schoolId: s },
  });
  console.log(`Created academic year: ${academicYear.name}`);

  // 2. Levels
  const levels = await Promise.all([
    prisma.level.create({ data: { name: "1AM", order: 1, schoolId: s } }),
    prisma.level.create({ data: { name: "2AM", order: 2, schoolId: s } }),
    prisma.level.create({ data: { name: "3AM", order: 3, schoolId: s } }),
    prisma.level.create({ data: { name: "4AM", order: 4, schoolId: s } }),
  ]);
  console.log(`Created ${levels.length} levels`);

  // 3. Classes
  const classes = await Promise.all([
    prisma.class.create({ data: { name: "1AM1", levelId: levels[0].id, studentCount: 38, shift: "MORNING", schoolId: s } }),
    prisma.class.create({ data: { name: "1AM2", levelId: levels[0].id, studentCount: 36, shift: "MORNING", schoolId: s } }),
    prisma.class.create({ data: { name: "1AM3", levelId: levels[0].id, studentCount: 40, shift: "AFTERNOON", schoolId: s } }),
    prisma.class.create({ data: { name: "1AM4", levelId: levels[0].id, studentCount: 35, shift: "AFTERNOON", schoolId: s } }),
    prisma.class.create({ data: { name: "2AM1", levelId: levels[1].id, studentCount: 37, shift: "MORNING", schoolId: s } }),
    prisma.class.create({ data: { name: "2AM2", levelId: levels[1].id, studentCount: 34, shift: "MORNING", schoolId: s } }),
    prisma.class.create({ data: { name: "2AM3", levelId: levels[1].id, studentCount: 39, shift: "AFTERNOON", schoolId: s } }),
    prisma.class.create({ data: { name: "3AM1", levelId: levels[2].id, studentCount: 33, shift: "MORNING", schoolId: s } }),
    prisma.class.create({ data: { name: "3AM2", levelId: levels[2].id, studentCount: 36, shift: "AFTERNOON", schoolId: s } }),
    prisma.class.create({ data: { name: "4AM1", levelId: levels[3].id, studentCount: 32, shift: "MORNING", schoolId: s } }),
    prisma.class.create({ data: { name: "4AM2", levelId: levels[3].id, studentCount: 35, shift: "AFTERNOON", schoolId: s } }),
  ]);
  console.log(`Created ${classes.length} classes`);

  // 4. Subjects
  const subjects = await Promise.all([
    prisma.subject.create({ data: { name: "Arabic Language", shortName: "Ar", color: "#ef4444", requiresSpecialRoom: false, schoolId: s } }),
    prisma.subject.create({ data: { name: "French Language", shortName: "Fr", color: "#3b82f6", requiresSpecialRoom: false, schoolId: s } }),
    prisma.subject.create({ data: { name: "English Language", shortName: "En", color: "#8b5cf6", requiresSpecialRoom: false, schoolId: s } }),
    prisma.subject.create({ data: { name: "Mathematics", shortName: "Math", color: "#f59e0b", requiresSpecialRoom: false, schoolId: s } }),
    prisma.subject.create({ data: { name: "Physics & Technology", shortName: "Phy", color: "#06b6d4", requiresSpecialRoom: true, schoolId: s } }),
    prisma.subject.create({ data: { name: "Natural Sciences", shortName: "Sci", color: "#10b981", requiresSpecialRoom: true, schoolId: s } }),
    prisma.subject.create({ data: { name: "History & Geography", shortName: "HG", color: "#84cc16", requiresSpecialRoom: false, schoolId: s } }),
    prisma.subject.create({ data: { name: "Islamic Education", shortName: "Isl", color: "#22c55e", requiresSpecialRoom: false, schoolId: s } }),
    prisma.subject.create({ data: { name: "Civic Education", shortName: "Civ", color: "#a855f7", requiresSpecialRoom: false, schoolId: s } }),
    prisma.subject.create({ data: { name: "Physical Education", shortName: "PE", color: "#ec4899", requiresSpecialRoom: true, schoolId: s } }),
    prisma.subject.create({ data: { name: "Computer Science", shortName: "CS", color: "#6366f1", requiresSpecialRoom: true, schoolId: s } }),
    prisma.subject.create({ data: { name: "Tamazight", shortName: "Tam", color: "#14b8a6", requiresSpecialRoom: false, schoolId: s } }),
    prisma.subject.create({ data: { name: "Art Education", shortName: "Art", color: "#f97316", requiresSpecialRoom: false, schoolId: s } }),
  ]);
  console.log(`Created ${subjects.length} subjects`);

  // 5. Teachers
  const teachers = await Promise.all([
    prisma.teacher.create({ data: { firstName: "Ahmed", lastName: "Benali", email: "a.benali@cem.dz", phone: "0555 10 10 01", employmentType: "PERMANENT", speciality: "Arabic", color: "#ef4444", schoolId: s } }),
    prisma.teacher.create({ data: { firstName: "Fatima", lastName: "Zidane", email: "f.zidane@cem.dz", phone: "0555 10 10 02", employmentType: "PERMANENT", speciality: "French", color: "#3b82f6", schoolId: s } }),
    prisma.teacher.create({ data: { firstName: "Sami", lastName: "Khodja", email: "s.khodja@cem.dz", phone: "0555 10 10 03", employmentType: "PERMANENT", speciality: "English", color: "#8b5cf6", schoolId: s } }),
    prisma.teacher.create({ data: { firstName: "Karima", lastName: "Messoudi", email: "k.messoudi@cem.dz", phone: "0555 10 10 04", employmentType: "PERMANENT", speciality: "Mathematics", color: "#f59e0b", schoolId: s } }),
    prisma.teacher.create({ data: { firstName: "Reda", lastName: "Ouali", email: "r.ouali@cem.dz", phone: "0555 10 10 05", employmentType: "PERMANENT", speciality: "Physics", color: "#06b6d4", schoolId: s } }),
    prisma.teacher.create({ data: { firstName: "Nadia", lastName: "Bouzid", email: "n.bouzid@cem.dz", phone: "0555 10 10 06", employmentType: "PERMANENT", speciality: "Natural Sciences", color: "#10b981", schoolId: s } }),
    prisma.teacher.create({ data: { firstName: "Youcef", lastName: "Ait Saada", email: "y.aitsaada@cem.dz", phone: "0555 10 10 07", employmentType: "PERMANENT", speciality: "History & Geography", color: "#84cc16", schoolId: s } }),
    prisma.teacher.create({ data: { firstName: "Amina", lastName: "Hadjer", email: "a.hadjer@cem.dz", phone: "0555 10 10 08", employmentType: "PERMANENT", speciality: "Islamic Education", color: "#22c55e", schoolId: s } }),
    prisma.teacher.create({ data: { firstName: "Malik", lastName: "Djeziri", email: "m.djeziri@cem.dz", phone: "0555 10 10 09", employmentType: "TEMPORARY", speciality: "Physical Education", color: "#ec4899", schoolId: s } }),
    prisma.teacher.create({ data: { firstName: "Sofia", lastName: "Boumediene", email: "s.boumediene@cem.dz", phone: "0555 10 10 10", employmentType: "PERMANENT", speciality: "Computer Science", color: "#6366f1", schoolId: s } }),
    prisma.teacher.create({ data: { firstName: "Larbi", lastName: "Toumi", email: "l.toumi@cem.dz", phone: "0555 10 10 11", employmentType: "TEMPORARY", speciality: "Tamazight", color: "#14b8a6", schoolId: s } }),
    prisma.teacher.create({ data: { firstName: "Nesrine", lastName: "Bechir", email: "n.bechir@cem.dz", phone: "0555 10 10 12", employmentType: "PART_TIME", speciality: "Art Education", color: "#f97316", schoolId: s } }),
    prisma.teacher.create({ data: { firstName: "Farid", lastName: "Mehdaoui", email: "f.mehdaoui@cem.dz", phone: "0555 10 10 13", employmentType: "PERMANENT", speciality: "Arabic", color: "#dc2626", schoolId: s } }),
    prisma.teacher.create({ data: { firstName: "Samira", lastName: "Guerfi", email: "s.guerfi@cem.dz", phone: "0555 10 10 14", employmentType: "PERMANENT", speciality: "Mathematics", color: "#d97706", schoolId: s } }),
  ]);
  console.log(`Created ${teachers.length} teachers`);

  // 6. Rooms
  const rooms = await Promise.all([
    prisma.room.create({ data: { name: "Room 01", type: "CLASSROOM", capacity: 40, schoolId: s } }),
    prisma.room.create({ data: { name: "Room 02", type: "CLASSROOM", capacity: 40, schoolId: s } }),
    prisma.room.create({ data: { name: "Room 03", type: "CLASSROOM", capacity: 38, schoolId: s } }),
    prisma.room.create({ data: { name: "Room 04", type: "CLASSROOM", capacity: 38, schoolId: s } }),
    prisma.room.create({ data: { name: "Room 05", type: "CLASSROOM", capacity: 36, schoolId: s } }),
    prisma.room.create({ data: { name: "Room 06", type: "CLASSROOM", capacity: 36, schoolId: s } }),
    prisma.room.create({ data: { name: "Science Lab", type: "SCIENCE_LAB", capacity: 30, schoolId: s } }),
    prisma.room.create({ data: { name: "Computer Lab", type: "COMPUTER_LAB", capacity: 24, schoolId: s } }),
    prisma.room.create({ data: { name: "Library", type: "LIBRARY", capacity: 30, schoolId: s } }),
    prisma.room.create({ data: { name: "Gymnasium", type: "GYM", capacity: 50, schoolId: s } }),
  ]);
  console.log(`Created ${rooms.length} rooms`);

  // 7. Time Slots
  const days = ["SUNDAY", "MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY"] as const;
  const periods = [
    { period: 1, start: "08:00", end: "09:00" },
    { period: 2, start: "09:00", end: "10:00" },
    { period: 3, start: "10:00", end: "11:00" },
    { period: 4, start: "11:00", end: "12:00" },
    { period: 5, start: "13:00", end: "14:00" },
    { period: 6, start: "14:00", end: "15:00" },
  ];
  for (const day of days) {
    for (const p of periods) {
      await prisma.timeSlot.create({ data: { dayOfWeek: day, periodNumber: p.period, startTime: p.start, endTime: p.end, schoolId: s } });
    }
  }
  console.log("Created 30 time slots");

  // 8. Teacher-Subject
  const tsPairs = [
    [teachers[0].id, subjects[0].id], [teachers[12].id, subjects[0].id],
    [teachers[1].id, subjects[1].id], [teachers[2].id, subjects[2].id],
    [teachers[3].id, subjects[3].id], [teachers[13].id, subjects[3].id],
    [teachers[4].id, subjects[4].id], [teachers[5].id, subjects[5].id],
    [teachers[6].id, subjects[6].id], [teachers[7].id, subjects[7].id],
    [teachers[8].id, subjects[9].id], [teachers[9].id, subjects[10].id],
    [teachers[10].id, subjects[11].id], [teachers[11].id, subjects[12].id],
  ];
  for (const [teacherId, subjectId] of tsPairs) {
    await prisma.teacherSubject.create({ data: { teacherId, subjectId, schoolId: s } });
  }
  console.log(`Created ${tsPairs.length} teacher-subject assignments`);

  // 9. Class-Subject
  const csData = classes.flatMap((cls) => {
    const base = [
      { subjectId: subjects[0].id, teacherId: getTeacherForSubject(teachers, subjects[0].id), weeklyHours: 5 },
      { subjectId: subjects[1].id, teacherId: getTeacherForSubject(teachers, subjects[1].id), weeklyHours: 4 },
      { subjectId: subjects[2].id, teacherId: getTeacherForSubject(teachers, subjects[2].id), weeklyHours: 3 },
      { subjectId: subjects[3].id, teacherId: getTeacherForSubject(teachers, subjects[3].id), weeklyHours: 5 },
      { subjectId: subjects[4].id, teacherId: getTeacherForSubject(teachers, subjects[4].id), weeklyHours: 3 },
      { subjectId: subjects[5].id, teacherId: getTeacherForSubject(teachers, subjects[5].id), weeklyHours: 2 },
      { subjectId: subjects[6].id, teacherId: getTeacherForSubject(teachers, subjects[6].id), weeklyHours: 2 },
      { subjectId: subjects[7].id, teacherId: getTeacherForSubject(teachers, subjects[7].id), weeklyHours: 2 },
      { subjectId: subjects[8].id, teacherId: getTeacherForSubject(teachers, subjects[8].id), weeklyHours: 1 },
      { subjectId: subjects[9].id, teacherId: getTeacherForSubject(teachers, subjects[9].id), weeklyHours: 2 },
      { subjectId: subjects[10].id, teacherId: getTeacherForSubject(teachers, subjects[10].id), weeklyHours: 1 },
      { subjectId: subjects[12].id, teacherId: getTeacherForSubject(teachers, subjects[12].id), weeklyHours: 1 },
    ];
    if (["1AM1", "1AM2", "2AM1", "3AM1"].includes(cls.name)) {
      base.push({ subjectId: subjects[11].id, teacherId: getTeacherForSubject(teachers, subjects[11].id), weeklyHours: 2 });
    }
    return base.map((b) => ({ classId: cls.id, subjectId: b.subjectId, teacherId: b.teacherId, weeklyHours: b.weeklyHours }));
  });
  for (const d of csData) {
    await prisma.classSubject.create({ data: { ...d, schoolId: s } });
  }
  console.log(`Created ${csData.length} class-subject assignments`);

  // 10. Teacher Availability
  const allSlots = await prisma.timeSlot.findMany({ where: { schoolId: s } });
  if (allSlots.length > 0) {
    for (const p of allSlots.filter((t) => t.dayOfWeek === "THURSDAY" && t.periodNumber >= 5)) {
      await prisma.teacherAvailability.create({ data: { teacherId: teachers[4].id, dayOfWeek: "THURSDAY", periodId: p.id, available: false, schoolId: s } });
    }
    for (const p of allSlots.filter((t) => t.periodNumber >= 5).slice(0, 5)) {
      await prisma.teacherAvailability.create({ data: { teacherId: teachers[8].id, dayOfWeek: p.dayOfWeek, periodId: p.id, available: false, schoolId: s } });
    }
    console.log("Created teacher availabilities");
  }

  // 11. Teacher Constraints
  await prisma.teacherConstraint.create({ data: { teacherId: teachers[3].id, type: "MAX_LESSONS_PER_DAY", value: "5", priority: "HARD", schoolId: s } });
  await prisma.teacherConstraint.create({ data: { teacherId: teachers[4].id, type: "MORNING_ONLY", value: "true", priority: "HARD", schoolId: s } });
  await prisma.teacherConstraint.create({ data: { teacherId: teachers[0].id, type: "MAX_CONSECUTIVE_LESSONS", value: "3", priority: "SOFT", schoolId: s } });
  await prisma.teacherConstraint.create({ data: { teacherId: teachers[5].id, type: "AVOID_GAPS", value: "true", priority: "SOFT", schoolId: s } });
  console.log("Created teacher constraints");

  // 12. Class Constraints
  for (const c of classes.filter((c) => c.shift === "MORNING")) {
    await prisma.classConstraint.create({ data: { classId: c.id, type: "MORNING_ONLY", value: "true", priority: "HARD", schoolId: s } });
  }
  for (const c of classes.filter((c) => c.shift === "AFTERNOON")) {
    await prisma.classConstraint.create({ data: { classId: c.id, type: "AFTERNOON_ONLY", value: "true", priority: "HARD", schoolId: s } });
  }
  await prisma.classConstraint.create({ data: { classId: classes[0].id, type: "MAX_LESSONS_PER_DAY", value: "6", priority: "HARD", schoolId: s } });
  await prisma.classConstraint.create({ data: { classId: classes[classes.length - 1].id, type: "NO_LAST_PERIOD", value: "true", priority: "SOFT", schoolId: s } });
  console.log("Created class constraints");

  // 13. Room Constraints
  const lab = rooms.find((r) => r.type === "SCIENCE_LAB");
  const gym = rooms.find((r) => r.type === "GYM");
  const comp = rooms.find((r) => r.type === "COMPUTER_LAB");
  if (lab) await prisma.roomConstraint.create({ data: { roomId: lab.id, type: "ONLY_FOR_SUBJECT", value: subjects[5].id, priority: "HARD", schoolId: s } });
  if (gym) await prisma.roomConstraint.create({ data: { roomId: gym.id, type: "ONLY_FOR_SUBJECT", value: subjects[9].id, priority: "HARD", schoolId: s } });
  if (comp) await prisma.roomConstraint.create({ data: { roomId: comp.id, type: "ONLY_FOR_SUBJECT", value: subjects[10].id, priority: "HARD", schoolId: s } });
  console.log("Created room constraints");

  // 14. Fixed Lessons
  const tue1 = allSlots.find((t) => t.dayOfWeek === "TUESDAY" && t.periodNumber === 1);
  const wed1 = allSlots.find((t) => t.dayOfWeek === "WEDNESDAY" && t.periodNumber === 1);
  if (tue1 && gym) {
    await prisma.fixedLesson.create({ data: { classId: classes[0].id, subjectId: subjects[9].id, teacherId: teachers[8].id, roomId: gym.id, dayOfWeek: "TUESDAY", periodId: tue1.id, schoolId: s } });
  }
  if (wed1 && comp) {
    await prisma.fixedLesson.create({ data: { classId: classes[0].id, subjectId: subjects[10].id, teacherId: teachers[9].id, roomId: comp.id, dayOfWeek: "WEDNESDAY", periodId: wed1.id, schoolId: s } });
  }
  console.log("Created fixed lessons");

  // 15. General School Constraints
  await prisma.generalSchoolConstraint.create({ data: { type: "LUNCH_BREAK", value: "11:00-13:00", priority: "HARD", schoolId: s } });
  await prisma.generalSchoolConstraint.create({ data: { type: "MAX_LESSONS_PER_DAY", value: "7", priority: "HARD", schoolId: s } });
  await prisma.generalSchoolConstraint.create({ data: { type: "SAME_SUBJECT_LIMIT", value: "2", priority: "SOFT", schoolId: s } });
  console.log("Created general school constraints");

  // 16. Lessons
  const lessons = await Promise.all(
    csData.slice(0, 10).map((cs) =>
      prisma.lesson.create({
        data: {
          academicYearId: academicYear.id,
          classId: cs.classId,
          subjectId: cs.subjectId,
          teacherId: cs.teacherId,
          periodsPerWeek: Math.ceil(cs.weeklyHours / 2),
          requiresConsecutivePeriods: false,
          schoolId: s,
        },
      })
    )
  );
  console.log(`Created ${lessons.length} lessons`);

  // 17. Constraints (unified)
  await prisma.constraint.create({ data: { schoolId: s, type: "MAX_LESSONS_PER_DAY", priority: "HARD", payload: { limit: 7 } } });
  await prisma.constraint.create({ data: { schoolId: s, type: "AVOID_GAPS", priority: "SOFT", payload: {} } });
  console.log("Created unified constraints");

  console.log("\nSeeding complete!");
}

function getTeacherForSubject(teachers: { id: string; speciality: string | null }[], _subjectId: string) {
  return teachers[Math.floor(Math.random() * teachers.length)].id;
}

main().catch((e) => { console.error("Seed error:", e); process.exit(1); }).finally(() => prisma.$disconnect());
