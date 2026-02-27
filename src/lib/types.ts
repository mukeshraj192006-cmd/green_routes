export type RequestStatus = 'Pending' | 'Assigned' | 'Collected' | 'Rejected';
export type WasteType = 'Wet Waste' | 'Dry Waste' | 'Plastic' | 'Medical' | 'Other';

export interface CollectionRequest {
  id: string;
  userId: string;
  userName: string;
  location: {
    address: string;
    latitude: number;
    longitude: number;
  };
  wasteType: WasteType;
  status: RequestStatus;
  assignedWorkerId?: string;
  timestamp: string;
  photoProofUrl?: string;
}

export interface Complaint {
  id: string;
  userId: string;
  userName: string;
  description: string;
  timestamp: string;
  status: 'Pending' | 'Resolved';
  relatedRequestId: string;
}

export interface Worker {
  id: string;
  name: string;
  currentLocation: {
    latitude: number;
    longitude: number;
  };
  assignedArea: string;
  attendance: 'Present' | 'Absent';
}
