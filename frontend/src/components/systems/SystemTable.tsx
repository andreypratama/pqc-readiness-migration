import type { MockSystem } from '../../data/mockAssessment';

type SystemTableProps = {
  systems: MockSystem[];
};

export function SystemTable({ systems }: SystemTableProps) {
  return (
    <div className="table-wrapper">
      <table className="systems-table">
        <thead>
          <tr>
            <th>System</th>
            <th>Owner</th>
            <th>SBOM</th>
            <th>CBOM</th>
            <th>Derived Risk</th>
          </tr>
        </thead>
        <tbody>
          {systems.map((system) => (
            <tr key={system.id}>
              <td>
                <strong>{system.name}</strong>
                <small>{system.id}</small>
              </td>
              <td>{system.owner}</td>
              <td>{system.sbom}</td>
              <td>{system.cbom}</td>
              <td>{system.derivedRisk}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
