export default function HealthTable({ title, health }) {
  return (
    <section>
      <h2>{title}</h2>
      <table>
        <thead>
          <tr><th>Nom</th><th>Statut</th><th>Version</th></tr>
        </thead>
        <tbody>
          {health && (
            <tr>
              <td>{health.name}</td>
              <td>{health.status}</td>
              <td>{health.version}</td>
            </tr>
          )}
        </tbody>
      </table>
    </section>
  );
}