export interface WardAssignment {
  id: string;
  staff_id: string;
  ward_id: string;
  profile_id: string;
  created_at: string;
  updated_at: string;
}

export type CreateWardAssignmentInput = Omit<WardAssignment, 'id' | 'created_at' | 'updated_at'>;
export type UpdateWardAssignmentInput = Partial<CreateWardAssignmentInput>;
