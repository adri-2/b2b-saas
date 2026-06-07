import { useState, useEffect, useCallback } from "react";
import { useOrganization, useAuth, CreateOrganization } from "@clerk/react";
import KandanBoard from "../components/KandanBoard";
import { getTasks } from "../services/api";
function DashboardPage() {
  const { getToken } = useAuth();
  const { organization, memberships } = useOrganization({
    memberships: { infinite: true },
  });
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const memberCount = memberships?.count ?? 0;
  const orgId = organization?.id;

  const loadTasks = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getTasks(getToken);
      setTasks(data);
    } catch (err) {
      setError(err.message || "Failed to load tasks");
    } finally {
      setLoading(false);
    }
  }, [getToken]);

  useEffect(() => {
    if (orgId) {
      loadTasks();
    } else {
      setLoading(false);
    }
  }, [orgId, loadTasks]);

  if (!organization) {
    return (
      <div className={"dashboard-container"}>
        <div className={"no-org-container"}>
          <h1 className={"no-org-title"}>Welcome to TaskBoard</h1>
          <p className={"no-org-text"}>
            Create or join an organization to start managing tasks with your
            team.
          </p>
          <CreateOrganization afterCreateOrganizationUrl={"/dashboard"} />
        </div>
      </div>
    );
  }

  return (
    <div className={"dashboard-container"}>
      <div className={"dashboard-header"}>
        <div>
          <h1 className={"dashboard-title"}>{organization.name}</h1>
          <p className={"org-members"}>
            {memberCount} member{memberCount !== 1 ? "s" : ""}
          </p>
        </div>
      </div>

      {loading ? (
        <p className={"text-muted"}>Loading tasks...</p>
      ) : error ? (
        <div className={"card-error"}>
          <p className={"text-error text-error-title"}>Error loading tasks</p>
          <p className={"text-error text-error-message"}>{error}</p>
        </div>
      ) : (
        <KandanBoard tasks={tasks} setTasks={setTasks} getToken={getToken} />
      )}
    </div>
  );
}

export default DashboardPage;
