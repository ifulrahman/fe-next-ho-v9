'use client';

import { useRouter } from 'next/navigation';
import {
  ActionIcon,
  Badge,
  Box,
  Group,
  Paper,
  Stack,
  Text,
} from '@mantine/core';
import {
  IconArrowLeft,
  IconInfoCircle,
} from '@tabler/icons-react';

interface Queue {
  queueNumber: string;
  name: string;
  doctor: string;
  service: string;
  date: string;
  location: string;
  status: string;
  statusColor: string;
  secondaryStatus?: string;
  secondaryStatusColor?: string;
}

interface QueueSidebarListProps {
  queues: Queue[];
  activeQueueNumber: string;
  onQueueSelect: (queueNumber: string) => void;
}

export default function QueueSidebarList({
  queues,
  activeQueueNumber,
  onQueueSelect,
}: QueueSidebarListProps) {
  const router = useRouter();

  return (
    <Paper
      style={{
        width: '100%',  // ← GANTI: Ambil width dari parent
        backgroundColor: '#f8f9fa',
        borderRight: '1px solid #e9ecef',
        overflowY: 'auto',
        height: '100%',
      }}
      radius={0}
    >
      {/* Header */}
      <Box
        p="md"
        style={{
          borderBottom: '2px solid #dee2e6',
          backgroundColor: 'white',
          position: 'sticky',
          top: 0,
          zIndex: 10,
        }}
      >
        <Group align="center" justify="center" style={{ position: 'relative' }} mb="xs">
          <ActionIcon
            variant="subtle"
            color="gray"
            onClick={() => router.push('/consultation-v3')}
            style={{ position: 'absolute', left: 0 }}
          >
            <IconArrowLeft size={20} />
          </ActionIcon>
          <Text size="md" fw={700} c="#02626b">
            Antrean Layanan
          </Text>
        </Group>
      </Box>

      {/* Queue List */}
      <Stack gap={0}>
        {queues.map((queue) => {
          const isActive = queue.queueNumber === activeQueueNumber;
          return (
            <Box
              key={queue.queueNumber}
              onClick={() => onQueueSelect(queue.queueNumber)}
              style={{
                padding: '12px',
                cursor: 'pointer',
                backgroundColor: isActive ? 'white' : 'transparent',
                borderLeft: isActive
                  ? '4px solid #02626b'
                  : '4px solid transparent',
                borderBottom: '1px solid #e9ecef',
                transition: 'all 0.2s',
              }}
              onMouseEnter={(e) => {
                if (!isActive) {
                  e.currentTarget.style.backgroundColor = '#e6f7f5';
                }
              }}
              onMouseLeave={(e) => {
                if (!isActive) {
                  e.currentTarget.style.backgroundColor = 'transparent';
                }
              }}
            >
              <Stack gap={6}>
                {/* Badges */}
                <Group gap={4}>
                  <Badge
                    size="xs"
                    color={queue.statusColor}
                    variant="filled"
                    radius="sm"
                    tt="none"
                  >
                    {queue.status}
                  </Badge>
                  {queue.secondaryStatus && (
                    <Badge
                      size="xs"
                      color={queue.secondaryStatusColor}
                      variant="filled"
                      radius="sm"
                      tt="none"
                    >
                      {queue.secondaryStatus}
                    </Badge>
                  )}
                </Group>

                {/* Queue Info */}
                <Text
                  size="sm"
                  fw={isActive ? 700 : 600}
                  c={isActive ? '#02626b' : '#495057'}
                  lineClamp={1}
                >
                  {queue.queueNumber} | {queue.name}
                </Text>

                <div>
                  <Text size="xs" c="dimmed" lineClamp={1}>
                    <IconInfoCircle
                      size={12}
                      style={{ display: 'inline', marginRight: 4 }}
                    />
                    {queue.doctor}
                  </Text>
                  <Text size="xs" c="dimmed" lineClamp={1}>
                    {queue.service}
                  </Text>
                </div>

                <Group gap={4}>
                  <Text size="xs" c="dimmed">
                    {queue.date}
                  </Text>
                  <Text size="xs" c="dimmed">
                    | {queue.location}
                  </Text>
                </Group>

                {/* Action Icons Placeholder */}
                <Group gap={4} mt={4}>
                  <ActionIcon size="xs" variant="subtle" color="gray">
                    <IconInfoCircle size={14} />
                  </ActionIcon>
                  <ActionIcon size="xs" variant="subtle" color="gray">
                    <IconInfoCircle size={14} />
                  </ActionIcon>
                  <ActionIcon size="xs" variant="subtle" color="gray">
                    <IconInfoCircle size={14} />
                  </ActionIcon>
                  <ActionIcon size="xs" variant="subtle" color="red">
                    <IconInfoCircle size={14} />
                  </ActionIcon>
                </Group>
              </Stack>
            </Box>
          );
        })}
      </Stack>
    </Paper>
  );
}