// Kiểu dữ liệu API trả về. Bảng gốc lấy từ lược đồ DB (chỉ import type).

import type {
  AccessoryCatalogItem,
  CashEntry,
  Charge,
  Collateral,
  ContractTemplate,
  Customer,
  DocumentRow,
  Handover,
  HandoverAccessory,
  MaintenanceItem,
  MaintenanceRecord,
  Payment,
  RecurringCost,
  Rental,
  RentalExtension,
  RentalSegment,
  TrafficFine,
  Vehicle,
  VehicleAccessory,
  VehicleBlock,
} from '@api/db/schema';
import type { CashCategory, Period, Quarter } from '@shared/cashflow';
import type { ChannelMoney, MonthPeriod, MoneySummary, PaymentDirection } from '@shared/money';
import type { Quote } from '@shared/pricing';
import type { MaintenancePreset, MaintenanceStatus } from '@shared/maintenance';
import type { AccessoryCategory, PaymentMethod, RentalChannel, RentalSource, RentalStatus, Role } from '@shared/constants';

export type { AccessoryCatalogItem, CashEntry, RecurringCost, HandoverAccessory, VehicleAccessory, Charge, Collateral, ContractTemplate, Customer, DocumentRow, Handover, Payment, Rental, RentalExtension, RentalSegment, TrafficFine, Vehicle, VehicleBlock, MoneySummary, Quote };

export interface SessionUser {
  id: number;
  username: string;
  displayName: string;
  role: Role;
}

export interface UserRow extends SessionUser {
  active: boolean;
  createdAt: number;
  lastLoginAt: number | null;
}

export interface Warning {
  code: string;
  message: string;
  severity: 'info' | 'warn' | 'danger';
}

export interface Conflict {
  type: 'rental' | 'block';
  id: number;
  label: string;
  start: number;
  end: number | null;
}

export interface CustomerLite {
  id: number;
  fullName: string;
  phone: string | null;
}

export interface VehicleStatus {
  state: 'rented' | 'blocked' | 'available' | 'inactive';
  current?: { id: number; code: string; customer: CustomerLite; until: number; scheduledEnd: number };
  next?: { id: number; code: string; customer: CustomerLite; start: number; end: number };
  block?: VehicleBlock;
}

export type VehicleWithStatus = Vehicle & { status?: VehicleStatus; accessoryCount?: number; highlights?: string[] };

export type VehicleAccessoryView = VehicleAccessory & { effectiveValue: number };
export type CatalogItem = AccessoryCatalogItem & { usage: number };

export interface AccessorySuggestion {
  catalogId: number;
  name: string;
  category: AccessoryCategory;
  defaultValue: number;
  score: number;
  reasons: string[];
}

export interface VehicleAccessoriesData {
  items: VehicleAccessoryView[];
  suggestions: AccessorySuggestion[];
  catalog: CatalogItem[];
  copySources: { id: number; plate: string; make: string; model: string; n: number }[];
}

export interface RentalListItem extends Rental {
  customer: CustomerLite;
  vehicle: { id: number; plate: string; make: string; model: string };
  money: MoneySummary;
}

export interface RentalDetail {
  rental: Rental;
  customer: Customer;
  vehicle: Vehicle;
  drivers: Customer[];
  segments: RentalSegment[];
  handovers: Handover[];
  charges: Charge[];
  payments: Payment[];
  collaterals: Collateral[];
  documents: DocumentRow[];
  fines: TrafficFine[];
  /** Các lần gia hạn khi khách đang giữ xe (cũ → mới). */
  extensions: RentalExtension[];
  users: { id: number; displayName: string }[];
  warnings: Warning[];
  money: MoneySummary;
  /** Thuê tháng: lịch từng tháng (đã trả bao nhiêu); null = không phải thuê tháng. */
  monthly: MonthPeriod[] | null;
  /** Lượt qua Mioto: tiền trả trước qua app, phí sàn, app còn phải chuyển về. Chỉ quản trị nhận được. */
  channelMoney?: ChannelMoney | null;
}

export type MaintenanceItemView = MaintenanceItem & { status: MaintenanceStatus };

/** Lịch bảo dưỡng theo hạng mục của một xe. */
export interface MaintenanceData {
  items: MaintenanceItemView[];
  records: MaintenanceRecord[];
  presets: MaintenancePreset[];
}

/** Xe trống & giá cho một khoảng thời gian (báo giá nhanh). */
export interface AvailabilityItem {
  vehicle: Vehicle;
  available: boolean;
  conflicts: Conflict[];
  quote: Quote;
  deposit: number;
}

export interface CustomerDetail {
  customer: Customer;
  rentals: (Rental & { vehicle: { id: number; plate: string; make: string; model: string }; role: 'renter' })[];
  asDriver: (Rental & { vehicle: { id: number; plate: string; make: string; model: string }; role: 'driver' })[];
  fines: TrafficFine[];
  totalSpent: number;
  warnings: Warning[];
}

export interface VehicleDetail {
  vehicle: Vehicle;
  accessories: VehicleAccessoryView[];
  status?: VehicleStatus;
  rentals: (Rental & { customer: CustomerLite })[];
  blocks: VehicleBlock[];
  fines: TrafficFine[];
  revenue: number | null;
  lastHandover: Handover | null;
}

export interface Precheck {
  quote: Quote;
  conflicts: Conflict[];
  warnings: Warning[];
  depositSuggested: number;
  /** Số lượt (không hủy) khách này đã có — gợi ý nguồn "Khách quen". */
  customerRentals: number;
}

export interface Alert {
  kind: string;
  severity: 'info' | 'warn' | 'danger';
  title: string;
  detail: string;
  link: string;
  at?: number;
  remindOwner?: boolean;
  ownerName?: string | null;
  ownerPhone?: string | null;
}

export interface Dashboard {
  alerts: Alert[];
  vehicles: { id: number; plate: string; make: string; model: string; photoFileId: string | null; odo: number; status?: VehicleStatus }[];
  counts: Record<string, number>;
  upcoming: { id: number; code: string; status: string; customer: { id: number; fullName: string }; vehicle: { id: number; plate: string }; at: number; kind: 'pickup' | 'return' }[];
  finance: null | {
    monthStart: number;
    revenue: number;
    received: number;
    depositsHeld: number;
    /** Thu chi thực tế trong tháng (như trang Thu chi). */
    income: number;
    expense: number;
    profit: number;
    rentals: number;
    utilization: { vehicleId: number; plate: string; pct: number }[];
  };
}

export interface CalendarData {
  vehicles: { id: number; plate: string; make: string; model: string; active: boolean; photoFileId: string | null }[];
  items: {
    type: 'rental' | 'block';
    id: number;
    vehicleId: number;
    status: string;
    code: string;
    label: string;
    start: number;
    end: number;
    scheduledEnd: number | null;
    overdue: boolean;
  }[];
}

export interface FineMatch {
  segment: RentalSegment;
  rental: Rental;
  customer: Customer;
  drivers: Customer[];
  nearBoundary: boolean;
}

export interface FineLookup {
  plateKey: string;
  at: number;
  vehicle: Vehicle | null;
  verdict: 'rented' | 'blocked' | 'idle' | 'unknown_vehicle';
  matches: FineMatch[];
  blocks: VehicleBlock[];
  /** Có ghi "Chủ xe sử dụng" lúc đó. */
  ownerHeld: boolean;
  scheduledOnly: { rental: Rental; customer: Customer }[];
  nearby: { rental: Rental; customer: Customer; segment: RentalSegment }[];
}

export interface FineListItem extends TrafficFine {
  customer: CustomerLite | null;
  rental: { id: number; code: string } | null;
  /** Chưa gắn lượt thuê và có ghi chủ xe giữ xe lúc vi phạm. */
  ownerHeld: boolean;
}

export interface BusinessSettings {
  name: string;
  representative: string;
  position: string;
  idNumber: string;
  idIssueDate: string;
  idIssuePlace: string;
  phone: string;
  email: string;
  address: string;
  /** Thường trú / tạm trú của người đại diện — hợp đồng Mioto. */
  permanentAddress: string;
  currentAddress: string;
  taxCode: string;
  bankBin: string;
  bankName: string;
  bankAccount: string;
  bankAccountName: string;
  signCity: string;
  shareNote: string;
  /** Chữ ký mẫu của cửa hàng (file ảnh), '' = chưa ký. */
  signatureFileId: string;
}

export interface RulesSettings {
  weekendDays: number[];
  hourlyMaxHours: number;
  graceMinutes: number;
  holidays: { name: string; from: string; to: string; surchargePct: number }[];
  bufferMinutes: number;
  defaultPickupTime: string;
  fineHoldAmount: number;
  fineHoldDays: number;
  minDriverAge: number;
  checklist: string[];
  deliveryFeeDefault: number;
  /** Phí sàn Mioto mặc định — máy chủ chỉ gửi cho quản trị. */
  miotoFeePct?: number;
  cancelNoticeHours: number;
  cancelForfeitPct: number;
}

export interface SettingsData {
  business: BusinessSettings;
  rules: RulesSettings;
  banks: { bin: string; code: string; name: string }[];
}

export interface MatchedViolation {
  plate: string;
  violatedAt: number | null;
  timeText: string;
  location: string | null;
  violation: string | null;
  status: 'unpaid' | 'paid' | 'unknown';
  statusText: string | null;
  unit: string | null;
  resolvePlaces: string[];
  verdict: 'rented' | 'blocked' | 'idle' | 'unknown_vehicle' | 'no_time';
  renter: { customerId: number; fullName: string; phone: string | null } | null;
  rental: { id: number; code: string } | null;
  nearBoundary: boolean;
  ownerHeld: boolean;
  ownerType: 'own' | 'consigned' | null;
  /** Nhân viên không nhận được tên và SĐT chủ xe. */
  ownerName?: string | null;
  ownerPhone?: string | null;
  recordedFineId: number | null;
}

/** Tra phạt nguội riêng cho một lượt thuê (trước khi hoàn cọc). */
export interface RentalFineCheck {
  ok: boolean;
  error: string | null;
  checkedAt: number;
  violations: MatchedViolation[];
  found: number;
  recorded: number;
}

export interface ViolationCheckResult {
  ok: boolean;
  error?: string;
  plate: string;
  checkedAt?: number;
  violations: MatchedViolation[];
}

export interface FineAutoCheck {
  frequency: 'off' | 'daily' | 'weekly';
  lastRunAt?: number;
  lastError?: string | null;
  lastFound?: number;
  lastNew?: number;
}

export interface FleetCheckResult {
  ok: boolean;
  error: string | null;
  checked: number;
  found: number;
  recorded: number;
  vehicles: { plate: string; ok: boolean; error?: string; found: number; recorded: number }[];
}

// ── Thu chi ──────────────────────────────────────────────────────────────────

export interface CashTotals {
  /** Tiền thuê thực nhận. */
  rent: number;
  otherIncome: number;
  income: number;
  /** Chi vận hành. */
  expense: number;
  /** Phần chủ xe ký gửi phát sinh trong kỳ. */
  ownerShare: number;
  /** Lãi vận hành, đã trừ phần chủ xe. */
  profit: number;
  capitalIn: number;
  capitalOut: number;
  /** Dòng tiền ròng. */
  net: number;
}

export interface VehicleCashRow extends CashTotals {
  vehicleId: number;
  plate: string;
  make: string;
  model: string;
  archived: boolean;
  ownerType: 'own' | 'consigned';
  rentals: number;
  utilization: number | null;
}

export interface RentFlow {
  paymentId: number;
  at: number;
  amount: number;
  direction: PaymentDirection;
  method: PaymentMethod;
  note: string | null;
  rentalId: number;
  code: string;
  vehicleId: number;
  customerName: string;
}

export type LedgerRow =
  | { kind: 'rent'; key: string; at: number; direction: 'in' | 'out'; amount: number; flow: RentFlow; plate: string | null }
  | { kind: 'entry'; key: string; at: number; direction: 'in' | 'out'; amount: number; entry: CashEntry; plate: string | null; recurring: { id: number; description: string | null } | null };

export interface OwnerSettlementRow {
  vehicleId: number;
  plate: string;
  make: string;
  model: string;
  archived: boolean;
  ownerName: string | null;
  ownerPhone: string | null;
  lines: { rentalId: number; code: string; status: RentalStatus; customerName: string; vehicleId: number; at: number; pct: number; rent: number; share: number; customerDue: number }[];
  share: number;
  paid: number;
  /** Âm là đã trả dư. */
  remaining: number;
}

export interface CashflowReport {
  period: Period;
  filter: 'all' | 'shared' | number;
  totals: CashTotals;
  receivables: { owed: number; owedCount: number; upcoming: number; upcomingCount: number; depositsHeld: number };
  trend: (CashTotals & { key: string })[];
  categories: { category: CashCategory; amount: number; count: number }[];
  vehicles: VehicleCashRow[];
  shared: CashTotals | null;
  rentals: { id: number; code: string; status: RentalStatus; customerName: string; start: number; end: number; total: number; paid: number; due: number }[];
  ledger: LedgerRow[];
  allocation: { sharedExpense: number; fleet: number };
  vehicleOptions: { id: number; plate: string; make: string; model: string; archived: boolean }[];
  /** So sánh kênh cho các lượt nhận xe trong kỳ. */
  channels: {
    rows: { channel: RentalChannel; rentals: number; days: number; revenue: number; fee: number; net: number }[];
    sources: { source: RentalSource | null; rentals: number; revenue: number }[];
    returning: number;
  };
  ownerSettlement: { rows: OwnerSettlementRow[]; owedAllTime: number };
  /** Lượt qua Mioto chưa nhận tiền app chuyển về. */
  channelOwed: (ChannelMoney & { id: number; code: string; vehicleId: number; channel: RentalChannel; channelRef: string | null; status: RentalStatus; start: number; end: number; plate: string; customerName: string })[];
}

export type RecurringRow = RecurringCost & { plate: string | null };

/** Doanh thu theo quý (kê khai thuế): theo tiền thật nhận được, tách thuê trực tiếp / qua app. */
export interface RevenueMonthRow {
  key: string;
  label: string;
  direct: number;
  /** Khách trả qua app (app khai/khấu trừ thay). */
  app: number;
  /** Khách đặt qua app nhưng trả thẳng cho cửa hàng. */
  appDirect: number;
  declared: number;
}
export interface RevenueReport {
  quarter: Quarter;
  includeAppDirect: boolean;
  months: RevenueMonthRow[];
  totals: Omit<RevenueMonthRow, 'key' | 'label'>;
  lines: { paymentId: number; at: number; amount: number; code: string; rentalId: number; group: 'direct' | 'app' | 'app_direct' }[];
}
