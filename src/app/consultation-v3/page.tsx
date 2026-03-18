'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import {
    ActionIcon,
    Box,
    Button,
    Container,
    Group,
    Stack,
    Tabs,
    Text,
    Title,
    Select,
} from '@mantine/core';
import {
    IconMenu2,
    IconChevronDown,
    IconUsers,
} from '@tabler/icons-react';
import MainSidebar from './_components/shared/MainSidebar';
import TopHeader from './_components/shared/TopHeader';
import QueueCard from './_components/antrean/QueueCard';
import QueueFilters from './_components/antrean/QueueFilters';

export default function AntreanPage() {
    const router = useRouter();
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
    const [activeTab, setActiveTab] = useState('saat-ini');
    const [selectedUnit, setSelectedUnit] = useState('Unit Pelayanan 1');
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedDoctor, setSelectedDoctor] = useState('Semua');

    // Data untuk tab "Saat Ini" (6 queues)
    const queueDataCurrent = [
        {
            queueNumber: 'B001',
            name: 'Cahyadi Andika Halim',
            doctor: 'dr. Nurrul Izzah Riani',
            service: 'Konsultasi Tatap Muka',
            date: '10 Oktober 2025',
            location: 'Ruang 201',
            payment: 'Pribadi',
            status: 'Prioritas',
            statusColor: 'red',
            secondaryStatus: 'Berlangsung',
            secondaryStatusColor: 'orange',
        },
        {
            queueNumber: 'B002',
            name: 'Cahyadi Andika Halim',
            doctor: 'dr. Nurrul Izzah Riani',
            service: 'Konsultasi Tatap Muka',
            date: '10 Oktober 2025',
            location: 'Ruang 201',
            payment: 'Pribadi',
            status: 'ICD',
            statusColor: 'blue',
            secondaryStatus: 'Dipanggil',
            secondaryStatusColor: 'cyan',
        },
        {
            queueNumber: 'A001',
            name: 'Siti Aminah',
            doctor: 'dr. Rowena',
            service: 'Telemedicine',
            date: '10 Oktober 2025',
            location: 'Wa.me/6281234567...',
            payment: 'BPJS',
            status: 'Dijadwalkan',
            statusColor: 'orange',
            secondaryStatus: 'Menunggu',
            secondaryStatusColor: 'yellow',
        },
        {
            queueNumber: 'C002',
            name: 'Budi Santoso',
            doctor: 'dr. Rowena',
            service: 'Konsultasi Tatap Muka',
            date: '10 Oktober 2025',
            location: 'Ruang 202',
            payment: 'Asuransi',
            status: 'Umum',
            statusColor: 'blue',
            secondaryStatus: 'Dijadwalkan',
            secondaryStatusColor: 'orange',
        },
        {
            queueNumber: 'C003',
            name: 'Dewi Lestari',
            doctor: 'dr. Eka Ananda',
            service: 'Radiologi Thorax',
            date: '10 Oktober 2025',
            location: 'Ruang 201',
            payment: 'Pribadi',
            status: 'Umum',
            statusColor: 'blue',
            secondaryStatus: 'Dijadwalkan',
            secondaryStatusColor: 'orange',
        },
        {
            queueNumber: 'D001',
            name: 'Ahmad Yani',
            doctor: 'dr. Eka Ananda',
            service: 'Konsultasi Persalinan',
            date: '10 Oktober 2025',
            location: 'Ruang 201',
            payment: 'BPJS',
            status: 'Umum',
            statusColor: 'blue',
            secondaryStatus: 'Dijadwalkan',
            secondaryStatusColor: 'orange',
        },
    ];

    // Data untuk tab "Selesai" (5 queues)
    const queueDataCompleted = [
        {
            queueNumber: 'A002',
            name: 'Rina Wijaya',
            doctor: 'dr. Nurrul Izzah Riani',
            service: 'Konsultasi Tatap Muka',
            date: '09 Oktober 2025',
            location: 'Ruang 201',
            payment: 'BPJS',
            status: 'Selesai',
            statusColor: 'green',
            secondaryStatus: 'Sudah Bayar',
            secondaryStatusColor: 'teal',
        },
        {
            queueNumber: 'B003',
            name: 'Andi Prasetyo',
            doctor: 'dr. Rowena',
            service: 'Konsultasi Tatap Muka',
            date: '09 Oktober 2025',
            location: 'Ruang 202',
            payment: 'Pribadi',
            status: 'Selesai',
            statusColor: 'green',
            secondaryStatus: 'Sudah Bayar',
            secondaryStatusColor: 'teal',
        },
        {
            queueNumber: 'C001',
            name: 'Maya Sari',
            doctor: 'dr. Eka Ananda',
            service: 'Radiologi Thorax',
            date: '09 Oktober 2025',
            location: 'Ruang 201',
            payment: 'Asuransi',
            status: 'Selesai',
            statusColor: 'green',
            secondaryStatus: 'Menunggu Pembayaran',
            secondaryStatusColor: 'yellow',
        },
        {
            queueNumber: 'D002',
            name: 'Joko Susilo',
            doctor: 'dr. Nurrul Izzah Riani',
            service: 'Konsultasi Tatap Muka',
            date: '08 Oktober 2025',
            location: 'Ruang 201',
            payment: 'Pribadi',
            status: 'Selesai',
            statusColor: 'green',
            secondaryStatus: 'Sudah Bayar',
            secondaryStatusColor: 'teal',
        },
        {
            queueNumber: 'E001',
            name: 'Lilis Suryani',
            doctor: 'dr. Rowena',
            service: 'Telemedicine',
            date: '08 Oktober 2025',
            location: 'Wa.me/6281234567...',
            payment: 'BPJS',
            status: 'Selesai',
            statusColor: 'green',
            secondaryStatus: 'Sudah Bayar',
            secondaryStatusColor: 'teal',
        },
    ];

    // Conditional data based on active tab
    const queueData = activeTab === 'saat-ini' ? queueDataCurrent : queueDataCompleted;

    const doctors = ['Semua', 'dr. Nurrul Izzah Riani', 'dr. Rowena', 'dr. Eka Ananda'];

    // Filter data berdasarkan search dan doctor
    const filteredData = queueData.filter((queue) => {
        const matchesSearch = queue.name
            .toLowerCase()
            .includes(searchQuery.toLowerCase());
        const matchesDoctor =
            selectedDoctor === 'Semua' || queue.doctor === selectedDoctor;
        return matchesSearch && matchesDoctor;
    });

    const handleModePengisianClick = () => {
        // Navigate ke mode pengisian dengan queue pertama dari tab "Saat Ini"
        if (queueDataCurrent.length > 0) {
            router.push(`/consultation-v3/pengisian/${queueDataCurrent[0].queueNumber}`);
        }
    };

    return (
        <Box className="min-h-screen bg-gray-50">
            {/* Top Header Bar */}
            <TopHeader
                userRole="Dokter"
                hospitalName="RS Melati"
                branchName="Quality Assurance"
            />

            <Box style={{ display: 'flex', minHeight: 'calc(100vh - 44px)' }}>
                {/* Sidebar */}
                <MainSidebar collapsed={sidebarCollapsed} />

                {/* Main Content */}
                <Box style={{ flex: 1, backgroundColor: '#f8f9fa', overflowY: 'auto' }}>
                    <Container fluid p="lg">
                        {/* Header */}
                        <Group justify="space-between" mb="lg">
                            <ActionIcon
                                variant="subtle"
                                size="lg"
                                onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
                            >
                                <IconMenu2 size={20} />
                            </ActionIcon>
                            <Title order={4} c="#02626b" fw={700}>
                                Antrean Layanan
                            </Title>
                            <Box style={{ width: 40 }} />
                        </Group>

                        {/* Unit Selection */}
                        <Select
                            value={selectedUnit}
                            onChange={(value) => setSelectedUnit(value || 'Unit Pelayanan 1')}
                            data={['Unit Pelayanan 1', 'Unit Pelayanan 2', 'Unit Pelayanan 3']}
                            size="md"
                            mb="md"
                            rightSection={<IconChevronDown size={16} />}
                            styles={{
                                input: {
                                    backgroundColor: '#02626b',
                                    color: 'white',
                                    fontWeight: 600,
                                    border: 'none',
                                },
                                section: {
                                    color: 'white',
                                },
                            }}
                        />

                        {/* Total Info */}
                        <Stack align="center" mb="lg" gap="xs">
                            <Text size="md" fw={600} c="dimmed">
                                Total Antrean: {filteredData.length}
                            </Text>
                            <Text size="sm" c="#02626b" fw={600}>
                                No Antrean Sekarang {filteredData[0]?.queueNumber || '-'}
                            </Text>
                        </Stack>

                        {/* Tabs */}
                        <Tabs
                            value={activeTab}
                            onChange={(value) => setActiveTab(value || 'saat-ini')}
                            variant="default"
                            color="#02626b"
                            mb="lg"
                            styles={{
                                tab: {
                                    padding: '12px 24px',
                                    fontSize: '15px',
                                    fontWeight: 600,
                                    color: '#868e96',
                                    '&[data-active]': {
                                        color: '#02626b',
                                        borderBottomWidth: '3px',
                                        borderBottomColor: '#02626b',
                                    },
                                },
                                list: {
                                    borderBottom: '2px solid #dee2e6',
                                },
                            }}
                        >
                            <Tabs.List grow>
                                <Tabs.Tab value="saat-ini">Saat Ini</Tabs.Tab>
                                <Tabs.Tab value="selesai">Selesai</Tabs.Tab>
                            </Tabs.List>
                        </Tabs>

                        {/* Queue Filters */}
                        <QueueFilters
                            searchQuery={searchQuery}
                            onSearchChange={setSearchQuery}
                            selectedDoctor={selectedDoctor}
                            onDoctorChange={setSelectedDoctor}
                            doctors={doctors}
                        />

                        {/* Results Count */}
                        <Text size="sm" c="dimmed" mb="md">
                            Menampilkan {filteredData.length} dari {queueData.length} antrean
                        </Text>

                        {/* Queue Cards Grid */}
                        <div
                            style={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
                                gap: '16px',
                                marginBottom: '24px',
                            }}
                        >
                            {filteredData.map((queue) => (
                                <QueueCard key={queue.queueNumber} queue={queue} />
                            ))}
                        </div>

                        {/* Empty State */}
                        {filteredData.length === 0 && (
                            <Box ta="center" py="xl">
                                <Text c="dimmed" size="lg" fw={500}>
                                    Tidak ada antrean yang sesuai filter
                                </Text>
                                <Text c="dimmed" size="sm" mt="xs">
                                    Coba ubah filter atau pencarian Anda
                                </Text>
                            </Box>
                        )}

                        {/* Bottom Action Buttons */}
                        <Group justify="space-between" mt="xl">
                            <Button
                                variant="outline"
                                color="#02626b"
                                size="md"
                                radius="md"
                                fullWidth
                                style={{ maxWidth: '48%' }}
                            >
                                Lihat Slot Jadwal
                            </Button>
                            <Button
                                variant="filled"
                                color="#02626b"
                                size="md"
                                radius="md"
                                fullWidth
                                style={{ maxWidth: '48%' }}
                            >
                                Tambahkan Antrean
                            </Button>
                        </Group>

                        {/* Mode Pengisian Button (Floating) */}
                        <Box
                            style={{
                                position: 'fixed',
                                bottom: 20,
                                right: 20,
                                zIndex: 1000,
                            }}
                        >
                            <Button
                                variant="filled"
                                color="#02626b"
                                size="md"
                                radius="md"
                                leftSection={<IconUsers size={18} />}
                                style={{
                                    boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
                                }}
                                onClick={handleModePengisianClick}
                            >
                                Mode Pengisian
                            </Button>
                        </Box>
                    </Container>
                </Box>
            </Box>
        </Box>
    );
}