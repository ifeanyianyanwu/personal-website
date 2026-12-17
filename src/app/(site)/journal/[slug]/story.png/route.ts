import { formatDate, getJournal, getPost } from "@/lib/journal";
import { storyImage } from "@/lib/og";

export async function generateStaticParams() {
  return (await getJournal()).map(({ slug }) => ({ slug }));
}

/** The upright picture that "Instagram story" shares. Built with the site, like the share cards. */
export async function GET(_: Request, { params }: { params: Promise<{ slug: string }> }) {
  const found = await getPost((await params).slug);
  if (!found) return new Response("Not found", { status: 404 });
  const { post } = found;
  return storyImage({ eyebrow: `Journal · ${formatDate(post.date)}`, lead: post.title.lead, accent: post.title.accent, sub: post.summary });
}
