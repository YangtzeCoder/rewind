export interface Pagination {
  page?: number
  page_size?: number
}

export interface PaginatedResponse<T> {
  items: T[]
  total: number
}

export interface LoginResult {
  token: string
  expires_at: string
}

export interface Project {
  id: string
  name: string
  description: string
  created_at: string
  updated_at: string
}

export interface ProjectListItem {
  id: string
  name: string
  description: string
  created_at: string
  updated_at: string
  total_size: number
}

export interface ProjectInput {
  name: string
  description?: string | null
}

export interface ProjectUpdate {
  name?: string | null
  description?: string | null
}

export interface Dashboard {
  project_count: number
  file_count: number
  version_count: number
  total_size: number
}

export interface ProjectFile {
  id: string
  key: string
  created_at: string
  updated_at: string
  version_count: number
  total_size: number
  latest_version: { version_id: string; size: number; created_at: string } | null
}

export interface FileDetail {
  id: string
  key: string
}

export interface FileListOptions extends Pagination {
  key?: string
}

export interface ApiToken {
  id: string
  name: string
  created_at: string
  viewable: boolean
}

export interface CreatedApiToken {
  id: string
  name: string
  created_at: string
  token: string
}

export interface BackupHistoryRequest {
  project_id: string
  key: string
}

export interface BackupVersion {
  version_id: string
  size: number
  description: string
  created_at: string
}

export interface DownloadResult {
  blob: Blob
  filename: string | undefined
  contentDisposition: string | null
}
