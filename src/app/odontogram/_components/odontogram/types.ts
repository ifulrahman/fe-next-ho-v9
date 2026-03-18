// src/app/odontogram/_components/odontogram/types.ts

/**
 * Odontogram Type Definitions
 * TypeScript interfaces and types for the odontogram system
 */

// ============================================================================
// TOOTH CONDITIONS
// ============================================================================

/**
 * Available tooth conditions
 */
export type ToothCondition =
  | 'healthy'
  | 'cavity'
  | 'cavities_all'
  | 'crown'
  | 'filling'
  | 'fractured'
  | 'absent'
  | 'root_canal'
  | 'implant'
  | 'extracted';

/**
 * Treatment status
 */
export type TreatmentStatus = 'done' | 'todo' | 'none';

/**
 * Tooth type (permanent or primary)
 */
export type ToothType = 'permanent' | 'primary';

// ============================================================================
// SURFACE POSITIONS
// ============================================================================

/**
 * Geometric surface positions (for 5-part tooth)
 */
export type SurfacePosition = 'top' | 'bottom' | 'left' | 'right' | 'center';

/**
 * Dental surface terminology (FDI standard)
 */
export type DentalSurface =
  | 'occlusal'
  | 'mesial'
  | 'distal'
  | 'buccal'
  | 'lingual'
  | 'palatal'
  | 'labial';

// ============================================================================
// TOOTH DATA STRUCTURES
// ============================================================================

/**
 * Surface data for individual tooth surfaces
 */
export interface ToothSurfaces {
  top: ToothCondition;
  bottom: ToothCondition;
  left: ToothCondition;
  right: ToothCondition;
  center: ToothCondition;
}

/**
 * Complete tooth data structure
 */
export interface ToothData {
  /**
   * Tooth ID (FDI notation: 11-48 for permanent, 51-85 for primary)
   */
  id: number;

  /**
   * Tooth type
   */
  type: ToothType;

  /**
   * Overall tooth condition
   */
  condition: ToothCondition;

  /**
   * Treatment status (done/todo/none)
   */
  treatmentStatus: TreatmentStatus;

  /**
   * Individual surface conditions
   */
  surfaces: ToothSurfaces;

  /**
   * Clinical notes for this tooth
   */
  notes: string;

  /**
   * Whether tooth is present (false if extracted/congenitally missing)
   */
  isPresent: boolean;

  /**
   * Date when condition was first detected (ISO string)
   */
  dateDetected?: string;

  /**
   * Date when treatment was completed (ISO string)
   */
  dateCompleted?: string;

  /**
   * Additional metadata
   */
  metadata?: ToothMetadata;
}

/**
 * Additional metadata for tooth
 */
export interface ToothMetadata {
  /**
   * Material used (for fillings, crowns, etc)
   */
  material?: string;

  /**
   * Severity level (1-5, where 5 is most severe)
   */
  severity?: number;

  /**
   * Dentist/practitioner who made the diagnosis
   */
  diagnostician?: string;

  /**
   * Photos/images attached to this tooth
   */
  images?: string[];

  /**
   * Custom tags
   */
  tags?: string[];
}

// ============================================================================
// ODONTOGRAM DATA STRUCTURES
// ============================================================================

/**
 * Complete odontogram data for a patient
 */
export interface OdontogramData {
  /**
   * Patient ID
   */
  patientId: string;

  /**
   * Patient age (for determining which teeth to show)
   */
  patientAge: number;

  /**
   * All teeth data (keyed by tooth ID)
   */
  teeth: Record<number, ToothData>;

  /**
   * Last updated timestamp (ISO string)
   */
  lastUpdated: string;

  /**
   * Version of odontogram (for schema migrations)
   */
  version?: number;
}

// ============================================================================
// UI STATE TYPES
// ============================================================================

/**
 * UI state for tooth interaction
 */
export interface ToothUIState {
  /**
   * Currently selected tooth ID
   */
  selectedToothId: number | null;

  /**
   * Currently hovered tooth ID
   */
  hoveredToothId: number | null;

  /**
   * Whether context menu is open
   */
  menuOpen: boolean;

  /**
   * Menu position (for custom positioning)
   */
  menuPosition: {
    x: number;
    y: number;
  };

  /**
   * Currently clicked surface
   */
  clickedSurface: SurfacePosition | null;
}

// ============================================================================
// MENU & INTERACTION TYPES
// ============================================================================

/**
 * Menu item structure
 */
export interface MenuItem {
  /**
   * Display label
   */
  label: string;

  /**
   * Value/key
   */
  value: string;

  /**
   * Icon (optional)
   */
  icon?: React.ReactNode;

  /**
   * Color (optional)
   */
  color?: string;

  /**
   * Disabled state
   */
  disabled?: boolean;
}

/**
 * Menu group structure
 */
export interface MenuGroup {
  /**
   * Group label
   */
  label: string;

  /**
   * Items in this group
   */
  items: MenuItem[];
}

// ============================================================================
// CALLBACK TYPES
// ============================================================================

/**
 * Callback when tooth condition changes
 */
export type OnToothConditionChange = (
  toothId: number,
  condition: ToothCondition,
  surface?: string
) => void;

/**
 * Callback when treatment status changes
 */
export type OnToothStatusChange = (
  toothId: number,
  status: TreatmentStatus
) => void;

/**
 * Callback when tooth data is updated
 */
export type OnToothUpdate = (toothId: number, data: ToothData) => void;

/**
 * Callback when tooth is cleared
 */
export type OnToothClear = (toothId: number) => void;

// ============================================================================
// VALIDATION TYPES
// ============================================================================

/**
 * Validation result
 */
export interface ValidationResult {
  /**
   * Whether validation passed
   */
  valid: boolean;

  /**
   * Error message (if invalid)
   */
  error?: string;

  /**
   * Field that failed validation
   */
  field?: string;
}

/**
 * Tooth data validation rules
 */
export interface ToothValidationRules {
  /**
   * Required fields
   */
  required?: Array<keyof ToothData>;

  /**
   * Custom validation function
   */
  custom?: (data: ToothData) => ValidationResult;
}

// ============================================================================
// EXPORT TYPES
// ============================================================================

/**
 * Export format options
 */
export type ExportFormat = 'json' | 'pdf' | 'csv' | 'image';

/**
 * Export options
 */
export interface ExportOptions {
  /**
   * Export format
   */
  format: ExportFormat;

  /**
   * Include metadata
   */
  includeMetadata?: boolean;

  /**
   * Include images
   */
  includeImages?: boolean;

  /**
   * File name (without extension)
   */
  fileName?: string;

  /**
   * Additional custom data to include
   */
  customData?: Record<string, unknown>;
}

// ============================================================================
// FILTER & QUERY TYPES
// ============================================================================

/**
 * Filter options for teeth
 */
export interface ToothFilter {
  /**
   * Filter by condition
   */
  condition?: ToothCondition | ToothCondition[];

  /**
   * Filter by treatment status
   */
  treatmentStatus?: TreatmentStatus | TreatmentStatus[];

  /**
   * Filter by tooth type
   */
  type?: ToothType;

  /**
   * Filter by quadrant (1-8)
   */
  quadrant?: number | number[];

  /**
   * Filter by presence
   */
  isPresent?: boolean;

  /**
   * Custom filter function
   */
  custom?: (tooth: ToothData) => boolean;
}

/**
 * Sort options for teeth
 */
export interface ToothSort {
  /**
   * Field to sort by
   */
  field: keyof ToothData;

  /**
   * Sort direction
   */
  direction: 'asc' | 'desc';
}

// ============================================================================
// STATISTICS TYPES
// ============================================================================

/**
 * Odontogram statistics
 */
export interface OdontogramStatistics {
  /**
   * Total teeth count
   */
  totalTeeth: number;

  /**
   * Healthy teeth count
   */
  healthyTeeth: number;

  /**
   * Teeth with cavities
   */
  cavitiesCount: number;

  /**
   * Treated teeth (done)
   */
  treatedTeeth: number;

  /**
   * Pending treatment (todo)
   */
  pendingTreatment: number;

  /**
   * Missing teeth
   */
  missingTeeth: number;

  /**
   * Teeth with crowns
   */
  crownCount: number;

  /**
   * Teeth with fillings
   */
  fillingCount: number;

  /**
   * Overall oral health score (0-100)
   */
  healthScore: number;

  /**
   * Breakdown by tooth type
   */
  byType: {
    permanent: number;
    primary: number;
  };

  /**
   * Breakdown by quadrant
   */
  byQuadrant: Record<number, number>;
}

// ============================================================================
// UTILITY TYPES
// ============================================================================

/**
 * Partial tooth data (for updates)
 */
export type PartialToothData = Partial<ToothData>;

/**
 * Read-only tooth data
 */
export type ReadonlyToothData = Readonly<ToothData>;

/**
 * Deep partial (recursive partial)
 */
export type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P];
};

// ============================================================================
// DEFAULT EXPORTS
// ============================================================================

export default {
  // Re-export all types for convenience
};