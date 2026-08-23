import { useParams } from "react-router-dom";
import ComingSoon from "../components/ComingSoon";
import { contestClasses } from "../data/classes";

export default function PilihKelas() {
  const { classId } = useParams();
  const selected = contestClasses.find((c) => c.id === classId);

  return (
    <ComingSoon
      title="Pilih Kelas"
      description={
        selected
          ? `This page will show the class detail and category picker for "${selected.title} ${selected.subtitle}". Built next.`
          : "This page will show the class detail and category picker. Built next."
      }
    />
  );
}
