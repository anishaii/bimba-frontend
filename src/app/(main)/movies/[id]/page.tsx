import PagePlaceholder from "@/components/PagePlaceholder";

export default async function MoviePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <PagePlaceholder title="Film details" note={`Film page for ${id}: later step.`} />;
}
