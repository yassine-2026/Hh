import { db } from "@/db";
import { tracks, lessons, exercises } from "@/db/schema";
import { eq, asc } from "drizzle-orm";

export async function getTracks() {
  return db.select().from(tracks).orderBy(asc(tracks.order));
}

export async function getTrackBySlug(slug: string) {
  const result = await db.select().from(tracks).where(eq(tracks.slug, slug)).limit(1);
  return result[0] || null;
}

export async function getLessonsByTrack(trackId: number) {
  return db.select().from(lessons).where(eq(lessons.trackId, trackId)).orderBy(asc(lessons.order));
}

export async function getLessonBySlug(slug: string) {
  const result = await db.select().from(lessons).where(eq(lessons.slug, slug)).limit(1);
  return result[0] || null;
}

export async function getExercisesByLesson(lessonId: number) {
  return db.select().from(exercises).where(eq(exercises.lessonId, lessonId)).orderBy(asc(exercises.order));
}

export async function getAllLessons() {
  return db.select().from(lessons).orderBy(asc(lessons.order));
}
