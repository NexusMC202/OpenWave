import { eq, sql } from "drizzle-orm";
import { getChatGPTUser } from "../../chatgpt-auth";
import { ensureProfile } from "../../profile-data";
import { getDb } from "../../../db";
import { profiles } from "../../../db/schema";

const allowedAccents = new Set(["violet","cyan","rose"]);
export async function POST(request:Request){const user=await getChatGPTUser();if(!user)return Response.json({error:"Требуется вход"},{status:401});const current=await ensureProfile(user);const body=await request.json() as {displayName?:string;bio?:string;accent?:string};const displayName=body.displayName?.trim().slice(0,32)||current.displayName;const bio=body.bio?.trim().slice(0,180)??current.bio;const accent=allowedAccents.has(body.accent||"")?body.accent!:current.accent;const [profile]=await getDb().update(profiles).set({displayName,bio,accent,updatedAt:sql`CURRENT_TIMESTAMP`}).where(eq(profiles.ownerEmail,user.email)).returning();return Response.json({profile});}
