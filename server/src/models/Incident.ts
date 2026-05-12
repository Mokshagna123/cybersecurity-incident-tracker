export interface Incident {
  id: string;
  title: string;
  description: string;

  severity: "Low" | "Medium" | "High" | "Critical";

  status: "Open" | "Investigating" | "Resolved" | "Closed";

  assignedTo: string;

  createdAt: string;
  updatedAt: string;
}