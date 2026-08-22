import { requireChatGPTUser } from "../chatgpt-auth";
import { ensureProfile } from "../profile-data";
import ProfileClient from "./profile-client";

export const dynamic = "force-dynamic";
export default async function ProfilePage(){const user=await requireChatGPTUser("/profile");const profile=await ensureProfile(user);return <ProfileClient initial={profile}/>}
