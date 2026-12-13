// Lược đồ dữ liệu. Thời điểm lưu dạng epoch ms (UTC); ngày thuần (hạn đăng kiểm,
// ngày sinh…) lưu chuỗi "YYYY-MM-DD"; tiền lưu số nguyên VND.
//
// QUY TẮC MIGRATION: chỉ THÊM (bảng/cột mới, cột mới phải nullable hoặc có
// default). Không đổi tên/xóa cột trong cùng bản phát hành — nhờ vậy "quay về
// bản cũ" trong trang Cập nhật vẫn chạy được trên DB đã nâng cấp.
// Sửa file này xong: `npm run db:generate` để sinh file SQL trong drizzle/.

import { index, integer, sqliteTable, text, uniqueIndex } from 'drizzle-orm/sqlite-core';
import type {
  AccessoryCategory,
  BlockKind,
  ChargeKind,
  CollateralKind,
  FileKind,
  FineSource,
  FineStatus,
  FuelType,
  PaymentMethod,
  RentalChannel,
  RentalSource,
  RentalStatus,
  RentalType,
  Role,
  TemplateKind,
  Transmission,
} from '../shared/constants.js';
import type { IdCardType } from '../shared/cccd.js';
import type { CashCategory, CashDirection, CashMethod } from '../shared/cashflow.js';
import type { PaymentDirection, PaymentPurpose, SettlementRecord } from '../shared/money.js';
import type { EnergyMethod } from '../shared/pricing.js';

const createdAt = () => integer('created_at').notNull();
const updatedAt = () => integer('updated_at').notNull();

export const users = sqliteTable('users', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  username: text('username').notNull().unique(),
  displayName: text('display_name').notNull(),
  passwordHash: text('password_hash').notNull(),
  role: text('role').$type<Role>().notNull().default('staff'),
  active: integer('active', { mode: 'boolean' }).notNull().default(true),
  createdAt: createdAt(),
  lastLoginAt: integer('last_login_at'),
});

export const sessions = sqliteTable(
  'sessions',
  {
    tokenHash: text('token_hash').primaryKey(),
    userId: integer('user_id').notNull(),
    createdAt: createdAt(),
    expiresAt: integer('expires_at').notNull(),
    lastSeenAt: integer('last_seen_at').notNull(),
    userAgent: text('user_agent'),
    ip: text('ip'),
  },
  (t) => [index('sessions_user_idx').on(t.userId)],
);

export const settings = sqliteTable('settings', {
  key: text('key').primaryKey(),
  value: text('value').notNull(),
  updatedAt: updatedAt(),
});

export const auditLog = sqliteTable(
  'audit_log',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    at: integer('at').notNull(),
    userId: integer('user_id'),
    action: text('action').notNull(),
    entity: text('entity'),
    entityId: text('entity_id'),
    detail: text('detail'),
    ip: text('ip'),
  },
  (t) => [index('audit_entity_idx').on(t.entity, t.entityId), index('audit_at_idx').on(t.at)],
);

export const files = sqliteTable('files', {
  id: text('id').primaryKey(),
  kind: text('kind').$type<FileKind>().notNull(),
  mime: text('mime').notNull(),
  size: integer('size').notNull(),
  width: integer('width'),
  height: integer('height'),
  path: text('path').notNull(),
  thumbPath: text('thumb_path'),
  originalName: text('original_name'),
  sha256: text('sha256').notNull(),
  takenAt: integer('taken_at'),
  createdBy: integer('created_by'),
  createdAt: createdAt(),
  /** Lúc đã gửi ra ngoài Pi (Telegram). NULL = chưa gửi → lần sao lưu sau gửi tiếp. */
  offsiteAt: integer('offsite_at'),
});

export const vehicles = sqliteTable('vehicles', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  plate: text('plate').notNull(),
  plateKey: text('plate_key').notNull().unique(),
  make: text('make').notNull().default(''),
  model: text('model').notNull().default(''),
  year: integer('year'),
  color: text('color'),
  seats: integer('seats'),
  transmission: text('transmission').$type<Transmission>(),
  fuel: text('fuel').$type<FuelType>(),
  vin: text('vin'),
  engineNo: text('engine_no'),
  odo: integer('odo').notNull().default(0),
  active: integer('active', { mode: 'boolean' }).notNull().default(true),
  ownerType: text('owner_type').$type<'own' | 'consigned'>().notNull().default('own'),
  ownerName: text('owner_name'),
  ownerPhone: text('owner_phone'),
  ownerSharePct: integer('owner_share_pct'),
  priceDay: integer('price_day').notNull().default(0),
  priceHour: integer('price_hour').notNull().default(0),
  priceWeekendDay: integer('price_weekend_day'),
  kmLimitDay: integer('km_limit_day').notNull().default(0),
  overKmFee: integer('over_km_fee').notNull().default(0),
  overHourFee: integer('over_hour_fee').notNull().default(0),
  depositAmount: integer('deposit_amount').notNull().default(0),
  /** Giá thuê tháng (null/0 = không nhận thuê tháng). */
  priceMonth: integer('price_month'),
  /** Giới hạn km mỗi tháng (null = 30 × km/ngày). */
  kmLimitMonth: integer('km_limit_month'),
  /** Xe điện: số lượt sạc miễn phí mỗi ngày thuê (null = 0). Lượt đặt trước khi đổi quy tắc giữ cách tính cũ (xem shared/pricing.ts). */
  freeCharges: integer('free_charges'),
  /** Xe điện: phí mỗi lượt cắm-rút sạc vượt số lần miễn phí (null/0 = không thu). */
  chargeFee: integer('charge_fee'),
  /** Xe điện: tiền điện — đ mỗi 1% pin thiếu khi trả / mỗi km đi, cách tính mặc định (null = theo mặc định, 0 = không thu). */
  energyFeePct: integer('energy_fee_pct'),
  energyFeeKm: integer('energy_fee_km'),
  energyMethod: text('energy_method').$type<EnergyMethod>(),
  inspectionExpiry: text('inspection_expiry'),
  insuranceTndsExpiry: text('insurance_tnds_expiry'),
  insuranceBodyExpiry: text('insurance_body_expiry'),
  roadFeeExpiry: text('road_fee_expiry'),
  nextServiceOdo: integer('next_service_odo'),
  nextServiceDate: text('next_service_date'),
  photoFileId: text('photo_file_id'),
  registrationFileId: text('registration_file_id'),
  /** Giấy đăng ký xe (cà vẹt): số, ngày cấp "YYYY-MM-DD", nơi cấp, tên chủ xe ghi trên giấy — in hợp đồng Mioto. */
  regNumber: text('reg_number'),
  regDate: text('reg_date'),
  regPlace: text('reg_place'),
  regOwner: text('reg_owner'),
  notes: text('notes'),
  createdAt: createdAt(),
  updatedAt: updatedAt(),
  archivedAt: integer('archived_at'),
});

/** Khoảng xe không cho thuê được (gara, chủ xe dùng). Cũng là bằng chứng khi tra phạt nguội. */
export const vehicleBlocks = sqliteTable(
  'vehicle_blocks',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    vehicleId: integer('vehicle_id').notNull(),
    kind: text('kind').$type<BlockKind>().notNull(),
    startAt: integer('start_at').notNull(),
    endAt: integer('end_at'),
    location: text('location'),
    notes: text('notes'),
    createdBy: integer('created_by'),
    createdAt: createdAt(),
    /** Ghi nhầm: hủy (không xóa) — vẫn giữ làm bằng chứng khi tra phạt nguội, nhưng không còn chặn lịch. */
    voidedAt: integer('voided_at'),
    voidReason: text('void_reason'),
  },
  (t) => [index('blocks_vehicle_idx').on(t.vehicleId, t.startAt)],
);

/** Danh mục phụ kiện dùng chung cho cả đội xe (tên chuẩn, giá trị đền bù gợi ý). */
export const accessoryCatalog = sqliteTable('accessory_catalog', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  name: text('name').notNull(),
  /** Tên không dấu, chữ thường — chống trùng "Sạc dự phòng" / "sac du phong". */
  nameKey: text('name_key').notNull().unique(),
  aliases: text('aliases'),
  category: text('category').$type<AccessoryCategory>().notNull().default('other'),
  defaultValue: integer('default_value').notNull().default(0),
  highlight: integer('highlight', { mode: 'boolean' }).notNull().default(false),
  essential: integer('essential', { mode: 'boolean' }).notNull().default(false),
  evOnly: integer('ev_only', { mode: 'boolean' }).notNull().default(false),
  archivedAt: integer('archived_at'),
  createdBy: integer('created_by'),
  createdAt: createdAt(),
  updatedAt: updatedAt(),
});

/** Phụ kiện đang có trên từng xe. */
export const vehicleAccessories = sqliteTable(
  'vehicle_accessories',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    vehicleId: integer('vehicle_id').notNull(),
    catalogId: integer('catalog_id'),
    name: text('name').notNull(),
    category: text('category').$type<AccessoryCategory>().notNull().default('other'),
    quantity: integer('quantity').notNull().default(1),
    note: text('note'),
    /** null = dùng giá trị mặc định của danh mục. */
    value: integer('value'),
    checkOnHandover: integer('check_on_handover', { mode: 'boolean' }).notNull().default(true),
    showInShare: integer('show_in_share', { mode: 'boolean' }).notNull().default(false),
    photoFileId: text('photo_file_id'),
    sortOrder: integer('sort_order').notNull().default(0),
    createdBy: integer('created_by'),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
    removedAt: integer('removed_at'),
  },
  (t) => [index('vehicle_accessories_vehicle_idx').on(t.vehicleId)],
);

export const customers = sqliteTable(
  'customers',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    fullName: text('full_name').notNull(),
    idNumber: text('id_number').unique(),
    oldIdNumber: text('old_id_number'),
    idCardType: text('id_card_type').$type<IdCardType>(),
    dob: text('dob'),
    gender: text('gender'),
    idIssueDate: text('id_issue_date'),
    idIssuePlace: text('id_issue_place'),
    permanentAddress: text('permanent_address'),
    currentAddress: text('current_address'),
    phone: text('phone'),
    phone2: text('phone2'),
    zalo: text('zalo'),
    email: text('email'),
    occupation: text('occupation'),
    licenseNumber: text('license_number'),
    licenseClass: text('license_class'),
    licenseExpiry: text('license_expiry'),
    licenseIssueDate: text('license_issue_date'),
    licenseIssuePlace: text('license_issue_place'),
    emergencyName: text('emergency_name'),
    emergencyPhone: text('emergency_phone'),
    emergencyRelation: text('emergency_relation'),
    notes: text('notes'),
    blacklisted: integer('blacklisted', { mode: 'boolean' }).notNull().default(false),
    blacklistReason: text('blacklist_reason'),
    idFrontFileId: text('id_front_file_id'),
    idBackFileId: text('id_back_file_id'),
    licenseFrontFileId: text('license_front_file_id'),
    licenseBackFileId: text('license_back_file_id'),
    portraitFileId: text('portrait_file_id'),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
    archivedAt: integer('archived_at'),
  },
  (t) => [index('customers_phone_idx').on(t.phone)],
);

export const rentals = sqliteTable(
  'rentals',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    code: text('code').notNull().unique(),
    type: text('type').$type<RentalType>().notNull().default('self_drive'),
    status: text('status').$type<RentalStatus>().notNull(),
    customerId: integer('customer_id').notNull(),
    vehicleId: integer('vehicle_id').notNull(),
    scheduledStart: integer('scheduled_start').notNull(),
    scheduledEnd: integer('scheduled_end').notNull(),
    actualStart: integer('actual_start'),
    actualEnd: integer('actual_end'),
    pickupMethod: text('pickup_method').$type<'at_shop' | 'delivery'>().notNull().default('at_shop'),
    pickupLocation: text('pickup_location'),
    returnLocation: text('return_location'),
    /** Bảng giá xe tại thời điểm đặt (JSON VehiclePricing) — đổi giá xe sau này không ảnh hưởng. */
    pricing: text('pricing').notNull(),
    kmLimit: integer('km_limit').notNull().default(0),
    depositRequired: integer('deposit_required').notNull().default(0),
    fineHoldAmount: integer('fine_hold_amount').notNull().default(0),
    fineHoldUntil: integer('fine_hold_until'),
    /** Cọc giữ lại chờ phạt nguội đã thỏa thuận khi đặt xe — in vào hợp đồng (null = lượt cũ, theo cài đặt). */
    fineHoldRequired: integer('fine_hold_required'),
    fineHoldDays: integer('fine_hold_days'),
    /** Số liệu chốt lúc quyết toán + công nợ nếu khách chưa trả đủ (null = chưa quyết toán / lượt cũ). */
    settlement: text('settlement', { mode: 'json' }).$type<SettlementRecord>(),
    /** Phụ kiện kèm lượt này, chỉnh lúc đặt xe; present=false = lượt này không kèm (null = theo danh sách của xe). */
    accessories: text('accessories', { mode: 'json' }).$type<HandoverAccessory[]>(),
    notes: text('notes'),
    cancelReason: text('cancel_reason'),
    /** Lần tra phạt nguội gần nhất cho riêng lượt này (trước khi hoàn cọc). */
    fineCheckedAt: integer('fine_checked_at'),
    /** Số vi phạm chưa xử phạt tìm thấy trong lúc khách giữ xe ở lần tra đó. */
    fineCheckFound: integer('fine_check_found'),
    /** Kênh đặt xe: trực tiếp hay qua app (Mioto) — quyết định mẫu hợp đồng/biên bản. */
    channel: text('channel').$type<RentalChannel>().notNull().default('direct'),
    /** Mã chuyến trên app (in làm số hợp đồng Mioto). */
    channelRef: text('channel_ref'),
    /** Tiền thuê đúng như trên app = giá trị hợp đồng (thay cho bảng giá xe). */
    channelPrice: integer('channel_price'),
    /** Đơn giá/ngày hiện trên app (null = tự chia đều theo số ngày). */
    channelDayPrice: integer('channel_day_price'),
    /** Phí sàn — CHỈ quản trị thấy, không bao giờ in. Có tiền app chuyển về thì phí = trả trước qua app − tiền chuyển về. */
    channelFeePct: integer('channel_fee_pct'),
    channelFee: integer('channel_fee'),
    /** App đã chuyển tiền về (tiền khách trả trước qua app sau khi trừ phí). */
    channelPayout: integer('channel_payout'),
    channelPaidAt: integer('channel_paid_at'),
    /** Xe ký gửi: % chủ xe hưởng, chốt lúc giao xe để đổi % sau này không làm sai số cũ. Xe nhà: null. */
    ownerSharePct: integer('owner_share_pct'),
    /** Lượt trực tiếp: khách biết tới qua đâu. */
    source: text('source').$type<RentalSource>(),
    createdBy: integer('created_by'),
    handledBy: integer('handled_by'),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
  },
  (t) => [
    index('rentals_vehicle_idx').on(t.vehicleId, t.scheduledStart),
    index('rentals_customer_idx').on(t.customerId),
    index('rentals_status_idx').on(t.status),
  ],
);

/**
 * Mỗi lần đổi giờ trả khi khách đang giữ xe (gia hạn / trả sớm) — căn cứ in phụ lục hợp đồng.
 * Tổng tiền = tổng các khoản phải trả của lượt trước/sau khi đổi.
 */
export const rentalExtensions = sqliteTable(
  'rental_extensions',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    rentalId: integer('rental_id').notNull(),
    /** Lần thứ mấy (in số phụ lục). */
    seq: integer('seq').notNull(),
    oldEnd: integer('old_end').notNull(),
    newEnd: integer('new_end').notNull(),
    oldTotal: integer('old_total').notNull(),
    newTotal: integer('new_total').notNull(),
    oldKmLimit: integer('old_km_limit').notNull().default(0),
    newKmLimit: integer('new_km_limit').notNull().default(0),
    createdBy: integer('created_by'),
    createdAt: createdAt(),
  },
  (t) => [index('extensions_rental_idx').on(t.rentalId)],
);

/**
 * Xe nào nằm trong tay khách từ lúc nào đến lúc nào (theo giờ THỰC TẾ).
 * Nguồn sự thật để tra phạt nguội. Đổi xe giữa chừng = thêm một đoạn.
 */
export const rentalSegments = sqliteTable(
  'rental_segments',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    rentalId: integer('rental_id').notNull(),
    vehicleId: integer('vehicle_id').notNull(),
    startAt: integer('start_at').notNull(),
    endAt: integer('end_at'),
    note: text('note'),
  },
  (t) => [index('segments_vehicle_idx').on(t.vehicleId, t.startAt), index('segments_rental_idx').on(t.rentalId)],
);

/** Người lái phụ (người thuê = rentals.customer_id là người lái chính). */
export const rentalDrivers = sqliteTable(
  'rental_drivers',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    rentalId: integer('rental_id').notNull(),
    customerId: integer('customer_id').notNull(),
    note: text('note'),
  },
  (t) => [uniqueIndex('rental_drivers_uq').on(t.rentalId, t.customerId)],
);

export interface HandoverPhoto {
  slot: string;
  fileId: string;
}
/** Ảnh chụp tình trạng một phụ kiện lúc giao/nhận (lưu nguyên khối, không phụ thuộc thay đổi sau này). */
export interface HandoverAccessory {
  /** id trong vehicle_accessories (null nếu phụ kiện đã bị xóa khỏi xe). */
  id: number | null;
  name: string;
  quantity: number;
  value: number;
  present: boolean;
  note?: string | null;
}
export interface HandoverDamage {
  zone: string;
  note: string;
  fileId?: string | null;
  isNew?: boolean;
}

export const handovers = sqliteTable(
  'handovers',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    rentalId: integer('rental_id').notNull(),
    kind: text('kind').$type<'pickup' | 'return'>().notNull(),
    vehicleId: integer('vehicle_id').notNull(),
    at: integer('at').notNull(),
    odo: integer('odo').notNull(),
    fuelLevel: integer('fuel_level').notNull(),
    checklist: text('checklist', { mode: 'json' }).$type<Record<string, boolean>>().notNull(),
    photos: text('photos', { mode: 'json' }).$type<HandoverPhoto[]>().notNull(),
    damages: text('damages', { mode: 'json' }).$type<HandoverDamage[]>().notNull(),
    accessories: text('accessories', { mode: 'json' }).$type<HandoverAccessory[]>().notNull().default([]),
    notes: text('notes'),
    signatureFileId: text('signature_file_id'),
    /** Chữ ký mẫu của cửa hàng (Cài đặt → Cửa hàng) tại lúc giao/nhận — đóng vào văn bản sinh sau đó. */
    ownerSignatureFileId: text('owner_signature_file_id'),
    staffUserId: integer('staff_user_id'),
    createdAt: createdAt(),
  },
  (t) => [index('handovers_rental_idx').on(t.rentalId)],
);

export const charges = sqliteTable(
  'charges',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    rentalId: integer('rental_id').notNull(),
    kind: text('kind').$type<ChargeKind>().notNull(),
    description: text('description').notNull(),
    amount: integer('amount').notNull(),
    /** Dòng tiền thuê do bộ tính giá sinh ra — được tính lại khi đổi lịch. */
    auto: integer('auto', { mode: 'boolean' }).notNull().default(false),
    createdBy: integer('created_by'),
    createdAt: createdAt(),
  },
  (t) => [index('charges_rental_idx').on(t.rentalId)],
);

export const payments = sqliteTable(
  'payments',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    rentalId: integer('rental_id').notNull(),
    direction: text('direction').$type<PaymentDirection>().notNull(),
    purpose: text('purpose').$type<PaymentPurpose>().notNull(),
    method: text('method').$type<PaymentMethod>().notNull(),
    amount: integer('amount').notNull(),
    at: integer('at').notNull(),
    note: text('note'),
    createdBy: integer('created_by'),
    createdAt: createdAt(),
    voidedAt: integer('voided_at'),
    voidReason: text('void_reason'),
  },
  (t) => [index('payments_rental_idx').on(t.rentalId)],
);

export const collaterals = sqliteTable(
  'collaterals',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    rentalId: integer('rental_id').notNull(),
    kind: text('kind').$type<CollateralKind>().notNull(),
    description: text('description').notNull(),
    photoFileIds: text('photo_file_ids', { mode: 'json' }).$type<string[]>().notNull(),
    receivedAt: integer('received_at').notNull(),
    returnedAt: integer('returned_at'),
    notes: text('notes'),
    createdBy: integer('created_by'),
    createdAt: createdAt(),
  },
  (t) => [index('collaterals_rental_idx').on(t.rentalId)],
);

export const contractTemplates = sqliteTable('contract_templates', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  name: text('name').notNull(),
  kind: text('kind').$type<TemplateKind>().notNull(),
  fileId: text('file_id').notNull(),
  version: integer('version').notNull().default(1),
  isDefault: integer('is_default', { mode: 'boolean' }).notNull().default(false),
  active: integer('active', { mode: 'boolean' }).notNull().default(true),
  builtin: text('builtin'),
  /** Mẫu dùng cho lượt qua kênh nào (null = lượt trực tiếp). */
  channel: text('channel').$type<RentalChannel>(),
  notes: text('notes'),
  createdAt: createdAt(),
  updatedAt: updatedAt(),
});

/** Văn bản đã sinh — đóng băng: không bao giờ sinh lại đè lên bản cũ. */
export const documents = sqliteTable(
  'documents',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    rentalId: integer('rental_id').notNull(),
    templateId: integer('template_id'),
    templateName: text('template_name').notNull(),
    templateVersion: integer('template_version').notNull(),
    kind: text('kind').$type<TemplateKind>().notNull(),
    docxFileId: text('docx_file_id').notNull(),
    pdfFileId: text('pdf_file_id'),
    sha256: text('sha256').notNull(),
    data: text('data', { mode: 'json' }).$type<Record<string, unknown>>().notNull(),
    scanFileIds: text('scan_file_ids', { mode: 'json' }).$type<string[]>().notNull(),
    createdBy: integer('created_by'),
    createdAt: createdAt(),
  },
  (t) => [index('documents_rental_idx').on(t.rentalId)],
);

export const trafficFines = sqliteTable(
  'traffic_fines',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    vehicleId: integer('vehicle_id'),
    plate: text('plate').notNull(),
    plateKey: text('plate_key').notNull(),
    violatedAt: integer('violated_at').notNull(),
    location: text('location'),
    violation: text('violation'),
    amount: integer('amount'),
    source: text('source').$type<FineSource>().notNull().default('csgt'),
    noticeFileId: text('notice_file_id'),
    rentalId: integer('rental_id'),
    customerId: integer('customer_id'),
    status: text('status').$type<FineStatus>().notNull().default('new'),
    notes: text('notes'),
    /** Hồ sơ ghi nhầm / trùng: hủy (không xóa) — vẫn giữ để đối chiếu, không tính nhắc / công nợ. */
    voidedAt: integer('voided_at'),
    voidReason: text('void_reason'),
    createdBy: integer('created_by'),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
  },
  (t) => [index('fines_plate_idx').on(t.plateKey, t.violatedAt), index('fines_customer_idx').on(t.customerId)],
);

/**
 * Sổ thu chi ngoài lượt thuê: chi phí xe, chi phí chung (bến bãi, lương…), thu khác.
 * Tiền thuê KHÔNG ghi ở đây — lấy từ bảng payments. Không xóa: hủy phiếu bằng voidedAt.
 */
export const cashEntries = sqliteTable(
  'cash_entries',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    direction: text('direction').$type<CashDirection>().notNull(),
    category: text('category').$type<CashCategory>().notNull(),
    amount: integer('amount').notNull(),
    /** Ngày chi/thu. */
    at: integer('at').notNull(),
    /** null = chi phí chung của cửa hàng. */
    vehicleId: integer('vehicle_id'),
    method: text('method').$type<CashMethod>().notNull().default('cash'),
    description: text('description'),
    /** Nơi chi / người nhận (gara, cây xăng…). */
    vendor: text('vendor'),
    /** ODO lúc bảo dưỡng / sửa chữa. */
    odo: integer('odo'),
    receiptFileIds: text('receipt_file_ids', { mode: 'json' }).$type<string[]>().notNull().default([]),
    /** Khoản tự ghi từ khoản định kỳ nào, cho kỳ nào ("YYYY-MM"). */
    recurringId: integer('recurring_id'),
    period: text('period'),
    /** Khoản app tự ghi theo lượt thuê (phí sàn Mioto) — sửa ở lượt thuê, không sửa tay ở Thu chi. */
    rentalId: integer('rental_id'),
    createdBy: integer('created_by'),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
    voidedAt: integer('voided_at'),
    voidReason: text('void_reason'),
  },
  (t) => [
    index('cash_entries_at_idx').on(t.at),
    index('cash_entries_vehicle_idx').on(t.vehicleId, t.at),
    uniqueIndex('cash_entries_recurring_uq').on(t.recurringId, t.period),
  ],
);

/** Khoản thu chi định kỳ (bến bãi, lương, trả góp, bảo hiểm năm…): app tự ghi vào sổ khi đến kỳ. */
export const recurringCosts = sqliteTable('recurring_costs', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  category: text('category').$type<CashCategory>().notNull(),
  amount: integer('amount').notNull(),
  vehicleId: integer('vehicle_id'),
  method: text('method').$type<CashMethod>().notNull().default('cash'),
  description: text('description'),
  vendor: text('vendor'),
  dayOfMonth: integer('day_of_month').notNull().default(1),
  intervalMonths: integer('interval_months').notNull().default(1),
  /** Kỳ đầu tiên "YYYY-MM". */
  startMonth: text('start_month').notNull(),
  /** Kỳ cuối (null = không hạn). */
  endMonth: text('end_month'),
  active: integer('active', { mode: 'boolean' }).notNull().default(true),
  createdBy: integer('created_by'),
  createdAt: createdAt(),
  updatedAt: updatedAt(),
});

/** Bộ đếm số hợp đồng theo năm: "rental-2026" → 17. */
export const sequences = sqliteTable('sequences', {
  name: text('name').primaryKey(),
  value: integer('value').notNull(),
});

/** Chống gửi trùng nhắc việc (Telegram): mỗi khóa chỉ gửi một lần. */
export const reminderLog = sqliteTable('reminder_log', {
  key: text('key').primaryKey(),
  sentAt: integer('sent_at').notNull(),
});

/**
 * Hàng đợi thông báo Telegram (đặt xe mới, đã giao xe, phạt nguội mới…): gửi ngay, lỗi mạng thì
 * gửi lại sau — không mất tin. Tin đã gửi được dọn sau 30 ngày.
 */
export const notifyQueue = sqliteTable(
  'notify_queue',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    html: text('html').notNull(),
    attempts: integer('attempts').notNull().default(0),
    nextAttemptAt: integer('next_attempt_at').notNull(),
    lastError: text('last_error'),
    sentAt: integer('sent_at'),
    /** Bỏ hẳn (quá 24 giờ vẫn không gửi được). */
    droppedAt: integer('dropped_at'),
    createdAt: createdAt(),
  },
  (t) => [index('notify_queue_pending_idx').on(t.sentAt, t.nextAttemptAt)],
);

/**
 * Lịch bảo dưỡng theo hạng mục của từng xe (thay dầu, lọc gió, má phanh, lốp…): mỗi mục một chu kỳ
 * km và/hoặc tháng, tính từ lần làm gần nhất. Bỏ mục = archivedAt (giữ lịch sử).
 */
export const maintenanceItems = sqliteTable(
  'maintenance_items',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    vehicleId: integer('vehicle_id').notNull(),
    name: text('name').notNull(),
    /** Mã hạng mục gợi ý (oil, brake_pads…); null = tự đặt. */
    preset: text('preset'),
    intervalKm: integer('interval_km'),
    intervalMonths: integer('interval_months'),
    /** Lần làm gần nhất: ODO + ngày "YYYY-MM-DD" (null = chưa biết). */
    lastOdo: integer('last_odo'),
    lastDate: text('last_date'),
    notes: text('notes'),
    sortOrder: integer('sort_order').notNull().default(0),
    archivedAt: integer('archived_at'),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
  },
  (t) => [index('maintenance_items_vehicle_idx').on(t.vehicleId)],
);

/** Mỗi lần làm một hạng mục bảo dưỡng (kèm phiếu chi nếu có). */
export const maintenanceRecords = sqliteTable(
  'maintenance_records',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    itemId: integer('item_id').notNull(),
    vehicleId: integer('vehicle_id').notNull(),
    /** "YYYY-MM-DD" giờ VN. */
    doneDate: text('done_date').notNull(),
    odo: integer('odo'),
    cashEntryId: integer('cash_entry_id'),
    notes: text('notes'),
    createdBy: integer('created_by'),
    createdAt: createdAt(),
  },
  (t) => [index('maintenance_records_item_idx').on(t.itemId, t.doneDate)],
);

export type User = typeof users.$inferSelect;
export type Vehicle = typeof vehicles.$inferSelect;
export type AccessoryCatalogItem = typeof accessoryCatalog.$inferSelect;
export type VehicleAccessory = typeof vehicleAccessories.$inferSelect;
export type VehicleBlock = typeof vehicleBlocks.$inferSelect;
export type Customer = typeof customers.$inferSelect;
export type Rental = typeof rentals.$inferSelect;
export type RentalSegment = typeof rentalSegments.$inferSelect;
export type RentalExtension = typeof rentalExtensions.$inferSelect;
export type Handover = typeof handovers.$inferSelect;
export type Charge = typeof charges.$inferSelect;
export type Payment = typeof payments.$inferSelect;
export type Collateral = typeof collaterals.$inferSelect;
export type ContractTemplate = typeof contractTemplates.$inferSelect;
export type DocumentRow = typeof documents.$inferSelect;
export type TrafficFine = typeof trafficFines.$inferSelect;
export type FileRow = typeof files.$inferSelect;
export type AuditRow = typeof auditLog.$inferSelect;
export type CashEntry = typeof cashEntries.$inferSelect;
export type RecurringCost = typeof recurringCosts.$inferSelect;
export type MaintenanceItem = typeof maintenanceItems.$inferSelect;
export type MaintenanceRecord = typeof maintenanceRecords.$inferSelect;
