import { CollectionRequest, Complaint, Worker } from './types';

export const mockWorkers: Worker[] = [
  {
    id: 'worker-001',
    name: 'Karthik Raja',
    currentLocation: { latitude: 9.9191, longitude: 78.1235 },
    assignedArea: 'Area A',
    attendance: 'Present',
  },
  {
    id: 'worker-002',
    name: 'Priya Selvam',
    currentLocation: { latitude: 9.9252, longitude: 78.1198 },
    assignedArea: 'Area B',
    attendance: 'Present',
  },
  {
    id: 'worker-003',
    name: 'Muthu Kumar',
    currentLocation: { latitude: 9.9312, longitude: 78.1255 },
    assignedArea: 'Area A',
    attendance: 'Absent',
  },
];

export const mockRequests: CollectionRequest[] = [
  {
    id: 'req-001',
    userId: 'user-101',
    userName: 'Anand',
    location: { address: '123 Anna Nagar, Madurai', latitude: 9.932, longitude: 78.12 },
    wasteType: 'Wet Waste',
    status: 'Collected',
    assignedWorkerId: 'worker-001',
    timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
    photoProofUrl: 'https://picsum.photos/seed/proof1/400/300',
  },
  {
    id: 'req-002',
    userId: 'user-102',
    userName: 'Bhavani',
    location: { address: '456 KK Nagar, Madurai', latitude: 9.91, longitude: 78.13 },
    wasteType: 'Dry Waste',
    status: 'Assigned',
    assignedWorkerId: 'worker-002',
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'req-003',
    userId: 'user-103',
    userName: 'Chandru',
    location: { address: '789 Simmakkal, Madurai', latitude: 9.925, longitude: 78.115 },
    wasteType: 'Plastic',
    status: 'Pending',
    timestamp: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
  },
  {
    id: 'req-004',
    userId: 'user-104',
    userName: 'Divya',
    location: { address: '101 Vilangudi, Madurai', latitude: 9.94, longitude: 78.1 },
    wasteType: 'Medical',
    status: 'Rejected',
    timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
  },
];

export const mockComplaints: Complaint[] = [
  {
    id: 'comp-01',
    userId: 'user-105',
    userName: 'Eswar',
    description: "Worker marked 'Collected' but the garbage was not picked up from my doorstep.",
    timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
    status: 'Pending',
    relatedRequestId: 'req-005',
  },
  {
    id: 'comp-02',
    userId: 'user-102',
    userName: 'Bhavani',
    description: 'The worker did not arrive at the scheduled time today.',
    timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    status: 'Resolved',
    relatedRequestId: 'req-002',
  },
];
