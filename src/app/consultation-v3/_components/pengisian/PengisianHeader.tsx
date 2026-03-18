'use client';

import {
    Alert,
    Badge,
    Box,
    Card,
    Group,
    Stack,
    Text,
    Title,
} from '@mantine/core';
import {
    IconInfoCircle,
} from '@tabler/icons-react';

interface PengisianHeaderProps {
    queueNumber: string;
    patientData: {
        fullName: string;
        noRME: string;
        gender: string;
        birthDate: string;
        complaint: string;
        vitalCheck: string;
    };
    status: string;
    statusColor: string;
    secondaryStatus?: string;
    secondaryStatusColor?: string;
    date?: string;
    activeMainTab?: string;
    onMainTabChange?: (tab: string) => void;
}

export default function PengisianHeader({
    // queueNumber,
    patientData,
    status,
    statusColor,
    secondaryStatus,
    secondaryStatusColor,
    date = '18 Sept 2024',
    activeMainTab = 'assessment-awal',
    onMainTabChange,
}: PengisianHeaderProps) {

    return (
        <div>
            {/* Title */}
            <Group justify="space-between" align="center" mb="lg">
                <Box style={{ width: 40 }} />
                <Title order={3} c="#02626b" fw={700}>
                    Antrean Layanan
                </Title>
                <Text size="sm" c="dimmed">
                    {date}
                </Text>
            </Group>

            {/* MAIN TAB NAVIGATION - HANYA 1x */}
            <Box
                mb="lg"
                style={{
                    borderBottom: '2px solid #e9ecef',
                }}
            >
                {/* FULL WIDTH TOGGLE BUTTON STYLE TABS (50:50) - Consistent Active State */}
                <Group gap="md" mb="lg" grow>
                    <Box
                        component="button"
                        onClick={() => onMainTabChange?.('assessment-awal')}
                        style={{
                            padding: '11px 20px',
                            fontSize: '14px',
                            fontWeight: 500,
                            color: activeMainTab === 'assessment-awal' ? '#02626b' : '#868e96',
                            backgroundColor: activeMainTab === 'assessment-awal' ? '#e6f7f5' : 'white',
                            border: activeMainTab === 'assessment-awal' ? '2px solid #02626b' : '1px solid #dee2e6',
                            borderRadius: '8px',
                            cursor: 'pointer',
                            transition: 'all 0.2s',
                            outline: 'none',
                            flex: 1,
                        }}
                        onMouseEnter={(e) => {
                            if (activeMainTab !== 'assessment-awal') {
                                e.currentTarget.style.backgroundColor = '#f8f9fa';
                            }
                        }}
                        onMouseLeave={(e) => {
                            if (activeMainTab !== 'assessment-awal') {
                                e.currentTarget.style.backgroundColor = 'white';
                            }
                        }}
                    >
                        Assessment Awal
                    </Box>

                    <Box
                        component="button"
                        onClick={() => onMainTabChange?.('konsultasi')}
                        style={{
                            padding: '11px 20px',
                            fontSize: '14px',
                            fontWeight: 500,
                            color: activeMainTab === 'konsultasi' ? '#02626b' : '#868e96',
                            backgroundColor: activeMainTab === 'konsultasi' ? '#e6f7f5' : 'white',
                            border: activeMainTab === 'konsultasi' ? '2px solid #02626b' : '1px solid #dee2e6',
                            borderRadius: '8px',
                            cursor: 'pointer',
                            transition: 'all 0.2s',
                            outline: 'none',
                            flex: 1,
                        }}
                        onMouseEnter={(e) => {
                            if (activeMainTab !== 'konsultasi') {
                                e.currentTarget.style.backgroundColor = '#f8f9fa';
                            }
                        }}
                        onMouseLeave={(e) => {
                            if (activeMainTab !== 'konsultasi') {
                                e.currentTarget.style.backgroundColor = 'white';
                            }
                        }}
                    >
                        Konsultasi
                    </Box>
                </Group>
            </Box>

            {/* Patient Info Alert */}
            {patientData.complaint !== '-' && (
                <Alert
                    color="yellow"
                    icon={<IconInfoCircle size={18} />}
                    radius="md"
                    mb="md"
                    styles={{
                        root: {
                            backgroundColor: '#fef3c7',
                            borderColor: '#fcd34d',
                            cursor: 'pointer',
                            transition: 'all 0.2s',
                            '&:hover': {
                                backgroundColor: '#fde68a',
                            },
                        },
                        title: { color: '#92400e', fontWeight: 600 },
                        message: { color: '#92400e' },
                    }}
                >
                    {patientData.complaint}. Pasien sedang hamil. Pasien memiliki riwayat
                    penyakit pribadi 348.989p. Asma tidak spesifik. Pasien tidak memiliki
                    riwayat penyakit keluarga.
                </Alert>
            )}

            {/* Patient Info Cards */}
            <Group align="flex-start" gap="md" mb="md" wrap="nowrap">
                {/* Left Card - Patient Basic Info */}
                <Card
                    withBorder
                    radius="md"
                    shadow="sm"
                    p="lg"
                    style={{ flex: '0 0 auto', minWidth: '400px' }}
                >
                    <Stack gap="md">
                        {/* Badges */}
                        <Group justify="space-between" align="center">
                            <Group gap="xs">
                                <Badge
                                    size="md"
                                    color={statusColor}
                                    variant="filled"
                                    radius="sm"
                                    tt="none"
                                >
                                    {status}
                                </Badge>
                                {secondaryStatus && (
                                    <Badge
                                        size="md"
                                        color={secondaryStatusColor}
                                        variant="filled"
                                        radius="sm"
                                        tt="none"
                                    >
                                        {secondaryStatus}
                                    </Badge>
                                )}
                            </Group>
                        </Group>

                        {/* Patient Info Grid */}
                        <Group grow align="flex-start">
                            <Stack gap="xs">
                                <div>
                                    <Text size="xs" c="dimmed" fw={500} mb={2}>
                                        Nama Pasien
                                    </Text>
                                    <Text fw={600} size="sm">
                                        {patientData.fullName}
                                    </Text>
                                </div>
                                <div>
                                    <Text size="xs" c="dimmed" fw={500} mb={2}>
                                        No RME
                                    </Text>
                                    <Text fw={600} size="sm">
                                        {patientData.noRME}
                                    </Text>
                                </div>
                            </Stack>

                            <Stack gap="xs">
                                <div>
                                    <Text size="xs" c="dimmed" fw={500} mb={2}>
                                        Jenis Kelamin
                                    </Text>
                                    <Text size="sm">{patientData.gender}</Text>
                                </div>
                                <div>
                                    <Text size="xs" c="dimmed" fw={500} mb={2}>
                                        Tanggal Lahir
                                    </Text>
                                    <Text size="sm">{patientData.birthDate}</Text>
                                </div>
                            </Stack>
                        </Group>
                    </Stack>
                </Card>

                {/* Right Card - Preview Keluhan */}
                <Card withBorder radius="md" shadow="sm" p="lg" style={{ flex: 1 }}>
                    <Stack gap="md">
                        <div>
                            <Title order={6} fw={700} size="sm" mb="xs">
                                Preview Keluhan
                            </Title>
                            <Text size="sm" c="dimmed">
                                {patientData.complaint !== '-'
                                    ? patientData.complaint
                                    : 'Tidak ada keluhan'}
                            </Text>
                        </div>
                        <div>
                            <Title order={6} fw={700} size="sm" mb="xs">
                                Cek Vital
                            </Title>
                            <Text size="sm" c="dimmed">
                                {patientData.vitalCheck}
                            </Text>
                        </div>
                    </Stack>
                </Card>
            </Group>
        </div>
    );
}