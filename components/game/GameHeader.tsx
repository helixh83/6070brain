export default function GameHeader({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="mb-6">
      <h1 className="text-3xl font-extrabold text-ink-900 sm:text-4xl">{title}</h1>
      <p className="mt-2 text-lg text-ink-700">{description}</p>
    </div>
  );
}
