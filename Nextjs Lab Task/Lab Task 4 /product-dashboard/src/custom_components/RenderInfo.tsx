type RenderInfoProps = {
  label: string;
};

export default function RenderInfo({ label }: RenderInfoProps) {
  const time = new Date().toISOString();

  return (
    <div className="my-4 rounded border border-gray-300 p-4 dark:border-gray-700">
      <h2 className="font-bold">{label}</h2>
      <p>Render Time: {time}</p>
    </div>
  );
}