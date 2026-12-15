/**
 * Kiểu dùng chung — nguồn: 04-architecture/db-schema.md §2.
 * Không thêm giá trị mới ở đây khi db-schema.md chưa có (Luật "Một nguồn sự thật").
 */
export type Vnd = number;
export type IsoDate = string;
export type HhMm = string;
export type LatLng = { lat: number; lng: number };

export const ACCOUNT_STATUSES = ['pending', 'active', 'locked'] as const;
export type AccountStatus = (typeof ACCOUNT_STATUSES)[number];

export const ACCOUNT_ROLES = ['user', 'admin'] as const;
export type AccountRole = (typeof ACCOUNT_ROLES)[number];

export const TRIP_ROLES = ['organizer', 'member'] as const;
export type TripRole = (typeof TRIP_ROLES)[number];

export const TRAVEL_INTERESTS = ['phuot', 'nghi_duong', 'am_thuc', 'van_hoa'] as const;
export type TravelInterest = (typeof TRAVEL_INTERESTS)[number];

export const PACES = ['thu_tha', 'vua_phai', 'day_dac'] as const;
export type Pace = (typeof PACES)[number];

export const TASK_STATUSES = ['todo', 'in_progress', 'done'] as const;
export type TaskStatus = (typeof TASK_STATUSES)[number];

export const BUDGET_CATEGORIES = ['transport', 'lodging', 'food', 'reserve'] as const;
export type BudgetCategory = (typeof BUDGET_CATEGORIES)[number];

export const ITEM_SOURCES = ['ai', 'manual'] as const;
export type ItemSource = (typeof ITEM_SOURCES)[number];
