import { chatGPTSignInPath, getChatGPTUser } from "./chatgpt-auth";
import MusicClient from "./music-client";

export const dynamic = "force-dynamic";

export default async function Home() {
  const user = await getChatGPTUser();
  return <MusicClient user={user ? { displayName: user.displayName, email: user.email } : null} signInPath={chatGPTSignInPath("/upload")} />;
}
