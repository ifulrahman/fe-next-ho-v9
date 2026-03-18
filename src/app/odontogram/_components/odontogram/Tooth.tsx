// src/app/odontogram/_components/odontogram/Tooth.tsx

'use client';

import { useCallback } from 'react';
import { Menu } from '@mantine/core';
import { CONDITION_COLORS, TREATMENT_BORDER_COLORS } from './constants';
import type { ToothData, ToothCondition, TreatmentStatus } from './types';

// ============================================================================
// TYPES & INTERFACES
// ============================================================================

interface ToothProps {
  /**
   * Tooth number (FDI notation)
   */
  number: number;

  /**
   * Tooth data (condition, status, etc.)
   */
  data: ToothData;

  /**
   * X position in SVG
   */
  positionX: number;

  /**
   * Y position in SVG
   */
  positionY: number;

  /**
   * Callback when tooth condition changes
   */
  onConditionChange: (
    toothId: number,
    condition: ToothCondition,
    surface?: string
  ) => void;

  /**
   * Callback when treatment status changes
   */
  onStatusChange: (toothId: number, status: TreatmentStatus) => void;

  /**
   * Callback to clear all tooth markings
   */
  onClear: (toothId: number) => void;

  /**
   * Read-only mode
   */
  readOnly?: boolean;

  /**
   * Compact mode
   */
  compact?: boolean;

  /**
   * Patient age (for determining disabled state)
   */
  patientAge?: number;
}

// ============================================================================
// MAIN COMPONENT
// ============================================================================

export default function Tooth({
  number,
  data,
  positionX,
  positionY,
  onConditionChange,
  onStatusChange,
  onClear,
  readOnly = false,
  compact = false,
}: ToothProps) {
  // ============================================================================
  // COMPUTED VALUES
  // ============================================================================

  /**
   * Get fill color for a surface based on its condition
   */
  const getSurfaceColor = (surface: string): string => {
    const surfaceCondition =
      data.surfaces[surface as keyof typeof data.surfaces];

    // If condition is healthy, return transparent
    if (surfaceCondition === 'healthy') {
      return 'transparent';
    }

    // Otherwise return the condition color
    return CONDITION_COLORS[surfaceCondition] || 'transparent';
  };

  /**
   * Get stroke color - ALWAYS BLACK unless done/todo
   */
  const getStrokeColor = (): string => {
    // Only use colored border for done/todo status
    if (data.treatmentStatus === 'done') {
      return TREATMENT_BORDER_COLORS.done; // Green
    }
    if (data.treatmentStatus === 'todo') {
      return TREATMENT_BORDER_COLORS.todo; // Blue
    }

    // Default: black border
    return '#000';
  };

  /**
   * Get stroke width based on treatment status
   */
  const getStrokeWidth = (): number => {
    if (data.treatmentStatus === 'done' || data.treatmentStatus === 'todo') {
      return 2; // Thicker border for done/todo
    }
    return 0.5; // Thin black border for normal
  };

  /**
   * Check if tooth should show special symbol
   */
  const shouldShowSymbol = (): boolean => {
    return (
      data.condition === 'absent' ||
      data.condition === 'extracted' ||
      data.condition === 'crown' ||
      data.condition === 'fractured' ||
      data.condition === 'root_canal' ||
      data.condition === 'implant'
    );
  };

  // ============================================================================
  // HANDLERS
  // ============================================================================

  const handleConditionSelect = useCallback(
    (condition: ToothCondition, status: TreatmentStatus) => {
      if (readOnly) {
        return;
      }

      // Update condition
      onConditionChange(number, condition, 'all');

      // Update status
      onStatusChange(number, status);
    },
    [number, onConditionChange, onStatusChange, readOnly]
  );

  const handleClearTooth = useCallback(() => {
    if (readOnly) {
      return;
    }
    onClear(number);
  }, [number, onClear, readOnly]);

  // ============================================================================
  // RENDER HELPERS
  // ============================================================================

  /**
   * Render special symbols (X, circle, lines, etc.)
   */
  const renderSymbol = () => {
    const centerX = 10;
    const centerY = 10;

    switch (data.condition) {
      case 'absent':
      case 'extracted':
        // X symbol
        return (
          <g>
            <line
              x1={centerX - 4}
              y1={centerY - 4}
              x2={centerX + 4}
              y2={centerY + 4}
              stroke="#000"
              strokeWidth="1.5"
            />
            <line
              x1={centerX + 4}
              y1={centerY - 4}
              x2={centerX - 4}
              y2={centerY + 4}
              stroke="#000"
              strokeWidth="1.5"
            />
          </g>
        );

      case 'crown':
        // Circle symbol
        return (
          <circle
            cx={centerX}
            cy={centerY}
            r="4"
            fill="none"
            stroke="#000"
            strokeWidth="1.5"
          />
        );

      case 'fractured':
        // Horizontal line
        return (
          <line
            x1={centerX - 5}
            y1={centerY}
            x2={centerX + 5}
            y2={centerY}
            stroke="#000"
            strokeWidth="1.5"
          />
        );

      case 'root_canal':
        // Vertical line
        return (
          <line
            x1={centerX}
            y1={centerY - 5}
            x2={centerX}
            y2={centerY + 5}
            stroke="#000"
            strokeWidth="1.5"
          />
        );

      case 'implant':
        // Double circle
        return (
          <g>
            <circle
              cx={centerX}
              cy={centerY}
              r="3"
              fill="none"
              stroke="#000"
              strokeWidth="1"
            />
            <circle
              cx={centerX}
              cy={centerY}
              r="5"
              fill="none"
              stroke="#000"
              strokeWidth="1"
            />
          </g>
        );

      default:
        return null;
    }
  };

  /**
   * Render context menu
   */
  const renderContextMenu = () => {
    return (
      <Menu shadow="md" width={200}>
        <Menu.Target>
          <g
            style={{ cursor: readOnly ? 'default' : 'pointer' }}
            opacity={readOnly ? 0.5 : 1}
          >
            {/* Tooth shape */}
            <g transform={`translate(${positionX}, ${positionY})`}>
              {/* Top surface */}
              <polygon
                points="0,0 20,0 15,5 5,5"
                fill={getSurfaceColor('top')}
                stroke={getStrokeColor()}
                strokeWidth={getStrokeWidth()}
                style={{
                  transition: 'fill 0.2s',
                }}
                onMouseEnter={(e) => {
                  if (!readOnly && !shouldShowSymbol()) {
                    e.currentTarget.style.fill = '#f1f3f5';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!readOnly && !shouldShowSymbol()) {
                    e.currentTarget.style.fill = getSurfaceColor('top');
                  }
                }}
              />

              {/* Bottom surface */}
              <polygon
                points="5,15 15,15 20,20 0,20"
                fill={getSurfaceColor('bottom')}
                stroke={getStrokeColor()}
                strokeWidth={getStrokeWidth()}
                style={{
                  transition: 'fill 0.2s',
                }}
                onMouseEnter={(e) => {
                  if (!readOnly && !shouldShowSymbol()) {
                    e.currentTarget.style.fill = '#f1f3f5';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!readOnly && !shouldShowSymbol()) {
                    e.currentTarget.style.fill = getSurfaceColor('bottom');
                  }
                }}
              />

              {/* Left surface */}
              <polygon
                points="0,0 5,5 5,15 0,20"
                fill={getSurfaceColor('left')}
                stroke={getStrokeColor()}
                strokeWidth={getStrokeWidth()}
                style={{
                  transition: 'fill 0.2s',
                }}
                onMouseEnter={(e) => {
                  if (!readOnly && !shouldShowSymbol()) {
                    e.currentTarget.style.fill = '#f1f3f5';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!readOnly && !shouldShowSymbol()) {
                    e.currentTarget.style.fill = getSurfaceColor('left');
                  }
                }}
              />

              {/* Right surface */}
              <polygon
                points="20,0 15,5 15,15 20,20"
                fill={getSurfaceColor('right')}
                stroke={getStrokeColor()}
                strokeWidth={getStrokeWidth()}
                style={{
                  transition: 'fill 0.2s',
                }}
                onMouseEnter={(e) => {
                  if (!readOnly && !shouldShowSymbol()) {
                    e.currentTarget.style.fill = '#f1f3f5';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!readOnly && !shouldShowSymbol()) {
                    e.currentTarget.style.fill = getSurfaceColor('right');
                  }
                }}
              />

              {/* Center surface */}
              <polygon
                points="5,5 15,5 15,15 5,15"
                fill={getSurfaceColor('center')}
                stroke={getStrokeColor()}
                strokeWidth={getStrokeWidth()}
                style={{
                  transition: 'fill 0.2s',
                }}
                onMouseEnter={(e) => {
                  if (!readOnly && !shouldShowSymbol()) {
                    e.currentTarget.style.fill = '#f1f3f5';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!readOnly && !shouldShowSymbol()) {
                    e.currentTarget.style.fill = getSurfaceColor('center');
                  }
                }}
              />

              {/* Symbol overlay (if applicable) */}
              {shouldShowSymbol() && renderSymbol()}

              {/* Tooth number label */}
              <text
                x="10"
                y={compact ? 28 : 30}
                textAnchor="middle"
                fontSize={compact ? 8 : 9}
                fill="#495057"
                fontWeight="500"
                pointerEvents="none"
              >
                {number}
              </text>
            </g>
          </g>
        </Menu.Target>

        {!readOnly && (
          <Menu.Dropdown>
            {/* DONE Section */}
            <Menu.Label>Done</Menu.Label>
            <Menu.Item
              onClick={() => {
                handleConditionSelect('cavity', 'done');
              }}
            >
              Cavity
            </Menu.Item>
            <Menu.Item
              onClick={() => {
                handleConditionSelect('cavities_all', 'done');
              }}
            >
              Cavities All
            </Menu.Item>
            <Menu.Item
              onClick={() => {
                handleConditionSelect('absent', 'done');
              }}
            >
              Absent
            </Menu.Item>
            <Menu.Item
              onClick={() => {
                handleConditionSelect('crown', 'done');
              }}
            >
              Crown
            </Menu.Item>

            <Menu.Divider />

            {/* TO DO Section */}
            <Menu.Label>To Do</Menu.Label>
            <Menu.Item
              onClick={() => {
                handleConditionSelect('cavity', 'todo');
              }}
            >
              Cavity
            </Menu.Item>
            <Menu.Item
              onClick={() => {
                handleConditionSelect('cavities_all', 'todo');
              }}
            >
              Cavities All
            </Menu.Item>
            <Menu.Item
              onClick={() => {
                handleConditionSelect('absent', 'todo');
              }}
            >
              Absent
            </Menu.Item>
            <Menu.Item
              onClick={() => {
                handleConditionSelect('crown', 'todo');
              }}
            >
              Crown
            </Menu.Item>
            <Menu.Item
              onClick={() => {
                handleConditionSelect('fractured', 'todo');
              }}
            >
              Fractured
            </Menu.Item>
            <Menu.Item
              onClick={() => {
                handleConditionSelect('filling', 'todo');
              }}
            >
              Filling
            </Menu.Item>

            <Menu.Divider />

            {/* Clear All */}
            <Menu.Item color="red" onClick={handleClearTooth}>
              Clear All
            </Menu.Item>
          </Menu.Dropdown>
        )}
      </Menu>
    );
  };

  // ============================================================================
  // RENDER
  // ============================================================================

  return renderContextMenu();
}