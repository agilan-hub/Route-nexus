export interface Ticket {
  id: string;
  customerName: string;
  email: string;
  subject: string;
  description: string;
  urgency: string;
  category: string; // Manually selected
  status: 'Pending' | 'Processing' | 'Routed' | 'Resolved';
  createdAt: string;
  
  // AI Enriched Data
  predictedCategory?: string;
  predictedPriority?: string;
  eta?: string;
  effort?: string;
  assignedAgent?: string;
  confidenceScore?: number;
  troubleshootingSteps?: string[];
}

export interface Agent {
  id: string;
  name: string;
  specialty: string;
  activeTickets: number;
  status: 'Online' | 'Busy' | 'Offline';
  avatar: string;
}

export interface MLResponse {
  predicted_category: string;
  predicted_priority: string;
  estimated_eta_minutes: string;
  effort: string;
  recommended_agent: string;
  confidence_scores: Record<string, number>;
}
