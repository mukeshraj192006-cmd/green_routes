export type RequestStatus = 'Pending' | 'Assigned' | 'Collected' | 'Rejected';
export type WasteType = 'Wet Waste' | 'Dry Waste' | 'Plastic' | 'Medical' | 'Other';
export type UserRole = 'Household' | 'Admin' | 'Worker';

export interface UserProfile {
  uid: string;
  name: string;
  email: string;
  role: UserRole;
  workerIdNumber?: string;
  address?: string;
  location?: {
    latitude: number;
    longitude: number;
  };
}

export interface CollectionRequest {
  id: string;
  householdId: string;
  userName: string;
  address: string;
  wasteType: WasteType;
  status: RequestStatus;
  assignedCollectorId?: string;
  timestamp: string;
  location: {
    latitude: number;
    longitude: number;
  };
  rejectionReason?: string;
}

export interface Complaint {
  id: string;
  userId: string;
  userName?: string;
  requestId?: string;
  description: string;
  timestamp: string;
  status: 'Pending' | 'Resolved';
}

export interface Worker extends UserProfile {
  role: 'Worker';
  attendance: 'Present' | 'Absent';
  currentLocation: {
    latitude: number;
    longitude: number;
  };
  assignedArea: string;
}
