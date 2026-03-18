'use client';

// import { useState } from 'react';
import {
  ActionIcon,
  Button,
  Group,
  // Select,
  TextInput,
} from '@mantine/core';
import {
  IconSearch,
  IconFilter,
  IconCalendar,
} from '@tabler/icons-react';

interface QueueFiltersProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  selectedDoctor: string;
  onDoctorChange: (value: string) => void;
  doctors: string[];
  onFilterClick?: () => void;
  onCalendarClick?: () => void;
}

export default function QueueFilters({
  searchQuery,
  onSearchChange,
  selectedDoctor,
  onDoctorChange,
  doctors,
  onFilterClick,
  onCalendarClick,
}: QueueFiltersProps) {
  return (
    <div>
      {/* Search and Action Icons */}
      <Group mb="lg" gap="md">
        <TextInput
          placeholder="Cari Nama Pasien"
          leftSection={<IconSearch size={16} />}
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          style={{ flex: 1 }}
          size="md"
          styles={{
            input: {
              borderRadius: '8px',
            },
          }}
        />
        
        <ActionIcon 
          variant="default" 
          size={36}
          onClick={onFilterClick}
          style={{
            borderRadius: '8px',
          }}
        >
          <IconFilter size={20} />
        </ActionIcon>
        
        <ActionIcon 
          variant="default" 
          size={36}
          onClick={onCalendarClick}
          style={{
            borderRadius: '8px',
          }}
        >
          <IconCalendar size={20} />
        </ActionIcon>
      </Group>

      {/* Doctor Filter Buttons */}
      <Group mb="lg" gap="xs">
        {doctors.map((doctor) => (
          <Button
            key={doctor}
            variant={selectedDoctor === doctor ? 'filled' : 'outline'}
            color="#02626b"
            size="sm"
            radius="md"
            onClick={() => onDoctorChange(doctor)}
            styles={{
              root: {
                backgroundColor:
                  selectedDoctor === doctor ? '#d1f2eb' : 'transparent',
                color: selectedDoctor === doctor ? '#02626b' : '#02626b',
                borderColor: '#02626b',
                fontWeight: selectedDoctor === doctor ? 600 : 500,
                transition: 'all 0.2s',
                '&:hover': {
                  backgroundColor: selectedDoctor === doctor ? '#b8ebe0' : '#e6f7f5',
                },
              },
            }}
          >
            {doctor}
          </Button>
        ))}
      </Group>
    </div>
  );
}