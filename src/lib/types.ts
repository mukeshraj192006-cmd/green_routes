
export type RequestStatus = 'Pending' | 'Assigned' | 'Collected' | 'Rejected';
export type WasteType = 'Wet Waste' | 'Dry Waste' | 'Plastic' | 'Medical' | 'Other';
export type UserRole = 'household' | 'admin' | 'worker';

export interface UserProfile {
  uid: string;
  name: string;
  email?: string;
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
  userId: string;
  userName: string;
  address: string;
  location: {
    latitude: number;
    longitude: number;
  };
  wasteType: WasteType;
  status: RequestStatus;
  workerId?: string;
  timestamp: string;
  rejectionReason?: string;
}

export interface Complaint {
  id: string;
  userId: string;
  description: string;
  timestamp: string;
  status: 'Pending' | 'Resolved';
  requestId?: string;
}

export interface Worker extends UserProfile {
  role: 'worker';
  attendance: 'Present' | 'Absent';
}
