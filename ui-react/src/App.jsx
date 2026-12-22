import { useEffect, useState } from "react";
import HealthTable from "./components/HealthTable";
import { getStudentHealth, getCourseHealth } from "./services/healthService";

export default function App() {
  const [student, setStudent] = useState(null);
  const [course, setCourse] = useState(null);

  const loadHealth = async () => {
    const [s, c] = await Promise.all([getStudentHealth(), getCourseHealth()]);
    setStudent(s);
    setCourse(c);
  };

  useEffect(() => { loadHealth(); }, []);

  return (
    <main>
      <h1>Tableau de bord des microservices</h1>
      <p>ReactJS - Fondements</p>
      <HealthTable title="Étudiant en microservices" health={student} />
      <HealthTable title="Cours sur les microservices" health={course} />
      <button onClick={loadHealth}>Actualiser</button>
    </main>
  );
}