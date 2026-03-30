import { Agent } from "./types";

// Helper to generate 100 mock agents
const generateAgents = (): Agent[] => {
  const specialties = [
    'Authentication', 'Billing', 'Technical', 'Network', 'AI Support', 
    'Infrastructure', 'Cloud Services', 'Data Integrity', 'Connectivity', 'Security',
    'UI/UX', 'Hardware', 'Access Control', 'Backend', 'DevOps', 
    'OS Support', 'App Support', 'Web Services', 'Scripting', 'Database',
    'Frontend', 'Hosting', 'Design', 'Mobile', 'API Integration'
  ];
  
  const statuses: ('Online' | 'Busy' | 'Offline')[] = ['Online', 'Busy', 'Offline'];
  const firstNames = ['Sarah', 'Bill', 'Devin', 'Netty', 'Alice', 'Bob', 'Charlie', 'Dana', 'Evan', 'Fiona', 'George', 'Hannah', 'Ivan', 'Jenny', 'Kevin', 'Liam', 'Mia', 'Noah', 'Olivia', 'Peter', 'Quinn', 'Rachel', 'Sam', 'Tina', 'Uma', 'Victor', 'Wendy', 'Xavier', 'Yara', 'Zach', 'Amber', 'Brian', 'Catherine', 'David', 'Elena', 'Frank', 'Grace', 'Henry', 'Isabel', 'Jack', 'Karen', 'Leo', 'Maria', 'Nathan', 'Ophelia', 'Paul', 'Queenie', 'Robert', 'Sophia', 'Tom'];
  
  const agents: Agent[] = [];
  
  for (let i = 1; i <= 100; i++) {
    const specialty = specialties[Math.floor(Math.random() * specialties.length)];
    const status = statuses[Math.floor(Math.random() * statuses.length)];
    const name = `${firstNames[i % firstNames.length]} ${String.fromCharCode(65 + (i % 26))}.`;
    
    agents.push({
      id: i.toString(),
      name: name,
      specialty: specialty,
      activeTickets: Math.floor(Math.random() * 8),
      status: status,
      avatar: `https://i.pravatar.cc/150?u=${i + 100}`
    });
  }
  return agents;
};

export const MOCK_AGENTS: Agent[] = generateAgents();

export const MOCK_TICKETS = [
  { id: 'T-8842', subject: 'Login Failed', category: 'Auth', status: 'Routed', priority: 'High', agent: 'Sarah S.', eta: '15m' },
  { id: 'T-8843', subject: 'Double Charge', category: 'Billing', status: 'Processing', priority: 'Normal', agent: 'Alice A.', eta: '2h' },
  { id: 'T-8844', subject: 'API 500 Error', category: 'Technical', status: 'Resolved', priority: 'Critical', agent: 'Devin C.', eta: 'Done' },
  { id: 'T-8845', subject: 'Slow Dashboard', category: 'Technical', status: 'Pending', priority: 'Low', agent: 'Peter P.', eta: '4h' },
  { id: 'T-8846', subject: 'Cannot Export PDF', category: 'Technical', status: 'Routed', priority: 'Normal', agent: 'Mia M.', eta: '1h' },
];

export const MOCK_USER_HISTORY = [
    { id: 'T-1029', subject: 'Login issue on mobile', status: 'Closed' },
    { id: 'T-1150', subject: 'Payment declined', status: 'Resolved' },
    { id: 'T-2204', subject: 'Cannot access admin panel', status: 'Pending' }
];