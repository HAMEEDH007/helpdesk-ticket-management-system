export interface TicketRequest {
  title: string;
  description: string;
  priority: string;
  categoryId: number;
}

export interface TicketResponse {
  id: number;
  title: string;
  description: string;
  priority: string;
  status: string;
  createdAt: string;
  employeeName: string;
  categoryName: string;
  assignedToId: number | null;
  assignedToName: string | null;
}