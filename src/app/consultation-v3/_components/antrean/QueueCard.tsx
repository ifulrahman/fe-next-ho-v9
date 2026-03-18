'use client';

import { useRouter } from 'next/navigation';
import {
  ActionIcon,
  Badge,
  Button,
  Card,
  Group,
  Menu,
  Stack,
  Text,
  Title,
} from '@mantine/core';
import {
  IconDotsVertical,
  IconEye,
  IconPlayerPlay,
  IconCalendar,
  IconUser,
  IconStethoscope,
  IconMapPin,
  IconCreditCard,
  IconPrinter,
} from '@tabler/icons-react';

interface QueueCardProps {
  queue: {
    queueNumber: string;
    name: string;
    doctor: string;
    service: string;
    date: string;
    location: string;
    payment: string;
    status: string;
    statusColor: string;
    secondaryStatus?: string;
    secondaryStatusColor?: string;
  };
}

export default function QueueCard({ queue }: QueueCardProps) {
  const router = useRouter();

  // Check if queue is completed
  const isCompleted = queue.status === 'Selesai';

  const handleStartConsultation = () => {
    router.push(`/consultation-v3/pengisian/${queue.queueNumber}`);
  };

  const handleViewDetail = () => {
    // TODO: Navigate to read-only view
    // console.log('View detail for:', queue.queueNumber);
  };

  const handlePrint = () => {
    // TODO: Print consultation result
    // console.log('Print result for:', queue.queueNumber);
  };

  return (
    <Card
      withBorder
      radius="md"
      padding="lg"
      style={{
        position: 'relative',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
        transition: 'all 0.2s',
        cursor: 'pointer',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
        e.currentTarget.style.transform = 'translateY(-2px)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.1)';
        e.currentTarget.style.transform = 'translateY(0)';
      }}
    >
      {/* Menu Dots */}
      <Menu position="bottom-end" shadow="md">
        <Menu.Target>
          <ActionIcon
            variant="subtle"
            color="gray"
            style={{
              position: 'absolute',
              top: 12,
              right: 12,
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <IconDotsVertical size={18} />
          </ActionIcon>
        </Menu.Target>
        <Menu.Dropdown>
          {isCompleted ? (
            <>
              <Menu.Item
                leftSection={<IconEye size={16} />}
                onClick={(e) => {
                  e.stopPropagation();
                  handleViewDetail();
                }}
              >
                Lihat Detail
              </Menu.Item>
              <Menu.Item
                leftSection={<IconPrinter size={16} />}
                onClick={(e) => {
                  e.stopPropagation();
                  handlePrint();
                }}
              >
                Cetak Hasil
              </Menu.Item>
            </>
          ) : (
            <>
              <Menu.Item
                leftSection={<IconEye size={16} />}
                onClick={(e) => {
                  e.stopPropagation();
                  handleStartConsultation();
                }}
              >
                Lihat Detail
              </Menu.Item>
              <Menu.Item
                leftSection={<IconPlayerPlay size={16} />}
                onClick={(e) => {
                  e.stopPropagation();
                  handleStartConsultation();
                }}
              >
                Mulai Konsultasi
              </Menu.Item>
            </>
          )}
        </Menu.Dropdown>
      </Menu>

      <Stack gap="sm">
        {/* Badges */}
        <Group gap="xs">
          <Badge
            size="md"
            color={queue.statusColor}
            variant="filled"
            radius="sm"
            tt="none"
          >
            {queue.status}
          </Badge>
          {queue.secondaryStatus && (
            <Badge
              size="md"
              color={queue.secondaryStatusColor}
              variant="filled"
              radius="sm"
              tt="none"
            >
              {queue.secondaryStatus}
            </Badge>
          )}
        </Group>

        {/* Patient Name */}
        <Title order={4} c="#02626b" fw={700} lineClamp={1}>
          {queue.name}
        </Title>

        {/* Queue Info Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '12px',
          }}
        >
          {/* No Antrean */}
          <div>
            <Group gap={6} mb={4}>
              <IconUser size={14} color="#868e96" />
              <Text size="xs" c="dimmed" fw={600}>
                No Antrean
              </Text>
            </Group>
            <Text size="sm" fw={600} c="#02626b">
              {queue.queueNumber}
            </Text>
          </div>

          {/* Dokter Terjadwal */}
          <div>
            <Group gap={6} mb={4}>
              <IconStethoscope size={14} color="#868e96" />
              <Text size="xs" c="dimmed" fw={600}>
                Dokter Terjadwal
              </Text>
            </Group>
            <Text size="sm" fw={600} lineClamp={1}>
              {queue.doctor}
            </Text>
          </div>

          {/* Tanggal Pelayanan */}
          <div>
            <Group gap={6} mb={4}>
              <IconCalendar size={14} color="#868e96" />
              <Text size="xs" c="dimmed" fw={600}>
                Tanggal Pelayanan
              </Text>
            </Group>
            <Text size="sm">{queue.date}</Text>
          </div>

          {/* Jenis Layanan */}
          <div>
            <Group gap={6} mb={4}>
              <IconStethoscope size={14} color="#868e96" />
              <Text size="xs" c="dimmed" fw={600}>
                Jenis Layanan
              </Text>
            </Group>
            <Text size="sm" lineClamp={1}>
              {queue.service}
            </Text>
          </div>

          {/* Lokasi */}
          <div>
            <Group gap={6} mb={4}>
              <IconMapPin size={14} color="#868e96" />
              <Text size="xs" c="dimmed" fw={600}>
                Lokasi
              </Text>
            </Group>
            <Text size="sm" lineClamp={1}>
              {queue.location}
            </Text>
          </div>

          {/* Pembayaran */}
          <div>
            <Group gap={6} mb={4}>
              <IconCreditCard size={14} color="#868e96" />
              <Text size="xs" c="dimmed" fw={600}>
                Pembayaran
              </Text>
            </Group>
            <Text size="sm">{queue.payment}</Text>
          </div>
        </div>

        {/* CONDITIONAL Action Buttons */}
        <Group grow gap="xs" mt="md">
          {isCompleted ? (
            // Buttons for completed queues
            <>
              <Button
                variant="outline"
                color="#02626b"
                size="sm"
                radius="md"
                leftSection={<IconEye size={16} />}
                onClick={(e) => {
                  e.stopPropagation();
                  handleViewDetail();
                }}
              >
                Lihat Detail
              </Button>
              <Button
                variant="filled"
                color="#02626b"
                size="sm"
                radius="md"
                leftSection={<IconPrinter size={16} />}
                onClick={(e) => {
                  e.stopPropagation();
                  handlePrint();
                }}
              >
                Cetak Hasil
              </Button>
            </>
          ) : (
            // Buttons for active queues
            <>
              <Button
                variant="outline"
                color="#02626b"
                size="sm"
                radius="md"
                onClick={(e) => {
                  e.stopPropagation();
                  handleStartConsultation();
                }}
              >
                Assessment Awal
              </Button>
              <Button
                variant="filled"
                color="#02626b"
                size="sm"
                radius="md"
                onClick={(e) => {
                  e.stopPropagation();
                  handleStartConsultation();
                }}
              >
                Masuk
              </Button>
            </>
          )}
        </Group>
      </Stack>
    </Card>
  );
}