// src/app/odontogram/_components/odontogram/Odontogram.tsx

'use client';

import { useState, useCallback } from 'react';
import { Box } from '@mantine/core';
import Tooth from './Tooth';
import {
  PERMANENT_TEETH,
  PRIMARY_TEETH,
  ALL_PERMANENT,
  ALL_PRIMARY,
} from './constants';
import type { ToothData, ToothCondition, TreatmentStatus } from './types';

// ============================================================================
// TYPES & INTERFACES
// ============================================================================

interface OdontogramProps {
  /**
   * Callback when tooth data is updated
   */
  onToothUpdate?: (toothId: number, data: ToothData) => void;

  /**
   * Initial odontogram data (for editing existing records)
   */
  initialData?: Record<number, ToothData>;

  /**
   * Patient age (for determining which teeth to show/disable)
   */
  patientAge?: number;

  /**
   * Read-only mode (disable interactions)
   */
  readOnly?: boolean;

  /**
   * Compact mode (smaller size)
   */
  compact?: boolean;
}

// ============================================================================
// HELPER FUNCTIONS
// ============================================================================

/**
 * Initialize empty tooth data for all teeth
 */
const initializeTeethData = (): Record<number, ToothData> => {
  const data: Record<number, ToothData> = {};

  // Initialize permanent teeth
  ALL_PERMANENT.forEach((id) => {
    data[id] = {
      id,
      type: 'permanent',
      condition: 'healthy',
      treatmentStatus: 'none',
      surfaces: {
        top: 'healthy',
        bottom: 'healthy',
        left: 'healthy',
        right: 'healthy',
        center: 'healthy',
      },
      notes: '',
      isPresent: true,
    };
  });

  // Initialize primary teeth
  ALL_PRIMARY.forEach((id) => {
    data[id] = {
      id,
      type: 'primary',
      condition: 'healthy',
      treatmentStatus: 'none',
      surfaces: {
        top: 'healthy',
        bottom: 'healthy',
        left: 'healthy',
        right: 'healthy',
        center: 'healthy',
      },
      notes: '',
      isPresent: true,
    };
  });

  return data;
};

// ============================================================================
// MAIN COMPONENT
// ============================================================================

export default function Odontogram({
  onToothUpdate,
  initialData,
  patientAge = 25,
  readOnly = false,
  compact = false,
}: OdontogramProps) {
  // ============================================================================
  // STATE
  // ============================================================================

  const [teethData, setTeethData] = useState<Record<number, ToothData>>(() => {
    if (initialData) {
      // Merge initial data with default structure
      const defaultData = initializeTeethData();
      return { ...defaultData, ...initialData };
    }
    return initializeTeethData();
  });

  // ============================================================================
  // HANDLERS
  // ============================================================================

  /**
   * Handle tooth condition/status update
   */
  const handleToothChange = useCallback(
    (toothId: number, updates: Partial<ToothData>) => {
      setTeethData((prev) => {
        const updated = {
          ...prev,
          [toothId]: {
            ...prev[toothId],
            ...updates,
          },
        };

        // Call parent callback if provided
        if (onToothUpdate) {
          onToothUpdate(toothId, updated[toothId]);
        }

        return updated;
      });
    },
    [onToothUpdate]
  );

  /**
   * Handle condition change (cavity, crown, etc)
   */
  const handleConditionChange = useCallback(
    (toothId: number, condition: ToothCondition, surface?: string) => {
      if (readOnly) {
        return;
      }

      setTeethData((prev) => {
        const currentTooth = prev[toothId];
        const updates: Partial<ToothData> = {};

        if (surface && surface !== 'all') {
          // Update specific surface
          updates.surfaces = {
            ...currentTooth.surfaces,
            [surface]: condition,
          };
        } else if (surface === 'all') {
          // Update all surfaces
          updates.surfaces = {
            top: condition,
            bottom: condition,
            left: condition,
            right: condition,
            center: condition,
          };
          updates.condition = condition;
        } else {
          // Update overall condition
          updates.condition = condition;
        }

        const updated = {
          ...prev,
          [toothId]: {
            ...currentTooth,
            ...updates,
          },
        };

        // Call parent callback
        if (onToothUpdate) {
          onToothUpdate(toothId, updated[toothId]);
        }

        return updated;
      });
    },
    [readOnly, onToothUpdate]
  );

  /**
   * Handle treatment status change (done/todo)
   */
  const handleStatusChange = useCallback(
    (toothId: number, status: TreatmentStatus) => {
      if (readOnly) {
        return;
      }

      handleToothChange(toothId, { treatmentStatus: status });
    },
    [readOnly, handleToothChange]
  );

  /**
   * Clear all markings on a tooth
   */
  const handleClearTooth = useCallback(
    (toothId: number) => {
      if (readOnly) {
        return;
      }

      handleToothChange(toothId, {
        condition: 'healthy',
        treatmentStatus: 'none',
        surfaces: {
          top: 'healthy',
          bottom: 'healthy',
          left: 'healthy',
          right: 'healthy',
          center: 'healthy',
        },
        notes: '',
      });
    },
    [readOnly, handleToothChange]
  );

  // ============================================================================
  // RENDER HELPERS
  // ============================================================================

  /**
   * Render a row of teeth
   */
  const renderTeethRow = (
    toothNumbers: readonly number[],
    startX: number,
    startY: number
  ) => {
    return (
      <g transform={`translate(${startX}, ${startY})`}>
        {toothNumbers.map((toothId, index) => {
          const toothData = teethData[toothId];
          const positionX = index * 25; // 20px tooth + 5px spacing

          return (
            <Tooth
              key={toothId}
              number={toothId}
              data={toothData}
              positionX={positionX}
              positionY={0}
              onConditionChange={handleConditionChange}
              onStatusChange={handleStatusChange}
              onClear={handleClearTooth}
              readOnly={readOnly}
              compact={compact}
              patientAge={patientAge}
            />
          );
        })}
      </g>
    );
  };

  // ============================================================================
  // RENDER - UPDATED FOR BETTER LAYOUT
  // ============================================================================

  return (
    <Box
      style={{
        textAlign: 'center',
        padding: compact ? '8px' : '24px',
        userSelect: 'none',
        width: '100%',
        maxWidth: '1200px',
        margin: '0 auto',
      }}
    >
      <svg
        version="1.1"
        width="100%"
        viewBox="0 0 420 160"
        preserveAspectRatio="xMidYMid meet"
        style={{
          maxWidth: '100%',
          height: 'auto',
        }}
      >
        <g transform="scale(1)">
          {/* PERMANENT TEETH - UPPER */}
          {/* Quadrant 1: Upper Right (18-11) */}
          {renderTeethRow(PERMANENT_TEETH.quadrant1, 0, 0)}

          {/* Quadrant 2: Upper Left (21-28) */}
          {renderTeethRow(PERMANENT_TEETH.quadrant2, 210, 0)}

          {/* PRIMARY TEETH - UPPER */}
          {/* Quadrant 5: Upper Right (55-51) */}
          {renderTeethRow(PRIMARY_TEETH.quadrant5, 75, 40)}

          {/* Quadrant 6: Upper Left (61-65) */}
          {renderTeethRow(PRIMARY_TEETH.quadrant6, 210, 40)}

          {/* Midline separator - UPPER */}
          <g transform="translate(200, 35)">
            <text
              x="0"
              y="0"
              textAnchor="middle"
              fontSize="12"
              fill="#000"
              fontWeight="bold"
            >
              ▼
            </text>
          </g>

          {/* Midline separator - MIDDLE */}
          <g transform="translate(200, 65)">
            <text
              x="0"
              y="0"
              textAnchor="middle"
              fontSize="12"
              fill="#000"
              fontWeight="bold"
            >
              ▲
            </text>
            <text
              x="0"
              y="15"
              textAnchor="middle"
              fontSize="12"
              fill="#000"
              fontWeight="bold"
            >
              ▼
            </text>
          </g>

          {/* PRIMARY TEETH - LOWER */}
          {/* Quadrant 8: Lower Right (85-81) */}
          {renderTeethRow(PRIMARY_TEETH.quadrant8, 75, 80)}

          {/* Quadrant 7: Lower Left (71-75) */}
          {renderTeethRow(PRIMARY_TEETH.quadrant7, 210, 80)}

          {/* PERMANENT TEETH - LOWER */}
          {/* Quadrant 4: Lower Right (48-41) */}
          {renderTeethRow(PERMANENT_TEETH.quadrant4, 0, 120)}

          {/* Quadrant 3: Lower Left (31-38) */}
          {renderTeethRow(PERMANENT_TEETH.quadrant3, 210, 120)}

          {/* Midline separator - LOWER */}
          <g transform="translate(200, 155)">
            <text
              x="0"
              y="0"
              textAnchor="middle"
              fontSize="12"
              fill="#000"
              fontWeight="bold"
            >
              ▲
            </text>
          </g>
        </g>
      </svg>
    </Box>
  );
}