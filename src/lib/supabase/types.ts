import type { ReportCategory } from "../constants";
import type { ReportStatus } from "../status";

export interface ReportRow {
  id: string;
  tracking_code_hash: string;
  title: string;
  category: ReportCategory;
  description: string;
  kecamatan: string;
  kelurahan: string | null;
  address_detail: string;
  latitude?: number | null;
  longitude?: number | null;
  incident_date: string | null;
  photo_path: string | null;
  status: ReportStatus;
  created_at: string;
  updated_at: string;
}

export interface StatusHistoryRow {
  id: string;
  report_id: string;
  from_status: ReportStatus | null;
  to_status: ReportStatus;
  note: string;
  changed_by: string | null;
  changed_at: string;
}

export interface InternalNoteRow {
  id: string;
  report_id: string;
  author_id: string;
  author_email: string;
  note: string;
  created_at: string;
}

export interface AuditLogRow {
  id: string;
  actor_id: string;
  actor_email: string;
  action: string;
  entity_type: string;
  entity_id: string | null;
  summary: string;
  created_at: string;
}

export interface AdminDashboardStats {
  total: number;
  byStatus: Record<ReportStatus, number>;
  byCategory: Record<ReportCategory, number>;
  withCoordinates: number;
}

export interface PublicTrackedReport {
  title: string;
  category: ReportCategory;
  description: string;
  kecamatan: string;
  kelurahan: string | null;
  addressDetail: string;
  latitude?: number | null;
  longitude?: number | null;
  incidentDate: string | null;
  status: ReportStatus;
  photoUrl: string | null;
  createdAt: string;
  updatedAt: string;
  history: Array<{
    id: string;
    toStatus: ReportStatus;
    note: string;
    changedAt: string;
  }>;
}
