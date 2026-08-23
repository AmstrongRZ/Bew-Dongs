import ClassCard from "./ClassCard";

export default function CardGrid({ classes }) {
  return (
    <div className="grid w-full max-w-[900px] grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 place-items-center">
      {classes.map((c) => (
        <ClassCard key={c.id} classData={c} />
      ))}
    </div>
  );
}
