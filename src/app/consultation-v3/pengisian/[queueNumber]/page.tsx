// pages/consultation-v3/pengisian/[queueNumber]/page.tsx
'use client';

import { useParams, useRouter } from 'next/navigation';
import { useState, useRef, useEffect } from 'react';
import {
    Box,
    Button,
    Container,
    Group,
} from '@mantine/core';

// Import Components
import TopHeader from '../../_components/shared/TopHeader';
import QueueSidebarList from '../../_components/pengisian/QueueSidebarList';
import PengisianHeader from '../../_components/pengisian/PengisianHeader';
import AssessmentAwalTab from '../../_components/pengisian/tabs/AssessmentAwalTab';
import KonsultasiTab from '../../_components/pengisian/tabs/KonsultasiTab';

export default function PengisianPage() {
    const params = useParams();
    const router = useRouter();
    const queueNumber = params.queueNumber as string;

    // Main tab state
    const [mainTab, setMainTab] = useState('assessment-awal');

    // State for resizable sidebar with localStorage persistence
    const [sidebarWidth, setSidebarWidth] = useState(() => {
        if (typeof window !== 'undefined') {
            const saved = localStorage.getItem('queueSidebarWidth');
            return saved ? parseInt(saved, 10) : 200;
        }
        return 200;
    });
    const [isResizing, setIsResizing] = useState(false);
    const sidebarRef = useRef<HTMLDivElement>(null);

    // Save to localStorage when width changes
    useEffect(() => {
        if (typeof window !== 'undefined') {
            localStorage.setItem('queueSidebarWidth', sidebarWidth.toString());
        }
    }, [sidebarWidth]);

    // SYNCHRONIZED - 6 queues
    const allQueues = [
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
            patientInfo: {
                fullName: 'Cahyadi Andika Halim',
                noRME: 'B001',
                gender: 'Laki-laki',
                birthDate: '10 - 10 - 2004 (20)',
                complaint: 'Pasien memiliki alergi kasang-kasangan, udang, dan debu',
                vitalCheck: '-',
            },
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
            patientInfo: {
                fullName: 'Cahyadi Andika Halim',
                noRME: 'B002',
                gender: 'Laki-laki',
                birthDate: '10 - 10 - 2004 (20)',
                complaint: '-',
                vitalCheck: '-',
            },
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
            patientInfo: {
                fullName: 'Siti Aminah',
                noRME: 'A001',
                gender: 'Perempuan',
                birthDate: '15 - 05 - 1995 (29)',
                complaint: 'Kontrol kehamilan rutin',
                vitalCheck: 'TD: 120/80, Nadi: 80x/menit',
            },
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
            patientInfo: {
                fullName: 'Budi Santoso',
                noRME: 'C002',
                gender: 'Laki-laki',
                birthDate: '20 - 08 - 1988 (36)',
                complaint: 'Medical check up tahunan',
                vitalCheck: '-',
            },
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
            patientInfo: {
                fullName: 'Dewi Lestari',
                noRME: 'C003',
                gender: 'Perempuan',
                birthDate: '12 - 03 - 1990 (34)',
                complaint: 'Pemeriksaan thorax',
                vitalCheck: '-',
            },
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
            patientInfo: {
                fullName: 'Ahmad Yani',
                noRME: 'D001',
                gender: 'Laki-laki',
                birthDate: '08 - 11 - 1992 (32)',
                complaint: 'Kontrol persalinan',
                vitalCheck: '-',
            },
        },
    ];

    // Find current queue data
    const currentQueue =
        allQueues.find((q) => q.queueNumber === queueNumber) || allQueues[0];

    // Handle queue selection from sidebar
    const handleQueueSelect = (selectedQueueNumber: string) => {
        router.push(`/consultation-v3/pengisian/${selectedQueueNumber}`);
    };

    // Handle resize
    const handleMouseDown = () => {
        setIsResizing(true);
    };

    // Save to localStorage when width changes
    useEffect(() => {
        if (typeof window !== 'undefined') {
            localStorage.setItem('queueSidebarWidth', sidebarWidth.toString());
        }
    }, [sidebarWidth]);

    // Handle mouse events for resizing
    useEffect(() => {
        if (!isResizing) {
            return;
        }

        const handleMouseMove = (e: MouseEvent) => {
            const newWidth = e.clientX;
            if (newWidth >= 150 && newWidth <= 400) {
                setSidebarWidth(newWidth);
            }
        };

        const handleMouseUp = () => {
            setIsResizing(false);
        };

        document.addEventListener('mousemove', handleMouseMove);
        document.addEventListener('mouseup', handleMouseUp);

        return () => {
            document.removeEventListener('mousemove', handleMouseMove);
            document.removeEventListener('mouseup', handleMouseUp);
        };
    }, [isResizing]);

    // Handlers untuk Simpan dan Akhiri
    const handleSimpan = () => {
        // console.log('Simpan clicked for queue:', queueNumber);
        // TODO: Save data logic
    };

    const handleAkhiri = () => {
        // console.log('Akhiri clicked for queue:', queueNumber);
        // TODO: End consultation logic
        router.push('/consultation-v3');
    };

    return (
        <Box className="min-h-screen bg-gray-50">
            {/* Top Header Bar */}
            <TopHeader
                userRole="Dokter"
                hospitalName="RS Melati"
                branchName="Quality Assurance"
            />

            {/* Resizable Split Screen Layout */}
            <Box style={{ display: 'flex', minHeight: 'calc(100vh - 44px)' }}>
                {/* LEFT SIDEBAR - Queue List (Resizable) */}
                <Box
                    ref={sidebarRef}
                    style={{
                        width: `${sidebarWidth}px`,
                        backgroundColor: '#f8f9fa',
                        borderRight: '1px solid #e9ecef',
                        position: 'relative',
                        minWidth: '150px',
                        maxWidth: '400px',
                    }}
                >
                    <QueueSidebarList
                        queues={allQueues}
                        activeQueueNumber={queueNumber}
                        onQueueSelect={handleQueueSelect}
                    />

                    {/* Resize Handle */}
                    <Box
                        onMouseDown={handleMouseDown}
                        style={{
                            position: 'absolute',
                            top: 0,
                            right: 0,
                            width: '4px',
                            height: '100%',
                            cursor: 'col-resize',
                            backgroundColor: isResizing ? '#02626b' : '#dee2e6',
                            transition: 'background-color 0.2s',
                            zIndex: 10,
                        }}
                        onMouseEnter={(e) => {
                            if (!isResizing) {
                                e.currentTarget.style.backgroundColor = '#02626b';
                            }
                        }}
                        onMouseLeave={(e) => {
                            if (!isResizing) {
                                e.currentTarget.style.backgroundColor = '#dee2e6';
                            }
                        }}
                    />
                </Box>

                {/* RIGHT CONTENT - Main Content Area */}
                <Box style={{ flex: 1, overflowY: 'auto', backgroundColor: '#f8f9fa' }}>
                    <Container fluid p="lg">
                        {/* Header with Patient Info + Tab Navigation */}
                        <PengisianHeader
                            queueNumber={queueNumber}
                            patientData={currentQueue.patientInfo}
                            status={currentQueue.status}
                            statusColor={currentQueue.statusColor}
                            secondaryStatus={currentQueue.secondaryStatus}
                            secondaryStatusColor={currentQueue.secondaryStatusColor}
                            date="18 Sept 2024"
                            activeMainTab={mainTab}
                            onMainTabChange={setMainTab}
                        />

                        {/* Tab Content - Conditional Render */}
                        <Box mt="md">
                            {mainTab === 'assessment-awal' ? (
                                <AssessmentAwalTab queueNumber={queueNumber} />
                            ) : (
                                <KonsultasiTab queueNumber={queueNumber} />
                            )}
                        </Box>

                        {/* Footer Buttons */}
                        <Group
                            justify="space-between"
                            mt="xl"
                            pt="md"
                            style={{ borderTop: '1px solid #e9ecef' }}
                        >
                            <Button
                                variant="light"
                                color="gray"
                                size="md"
                                radius="md"
                                onClick={handleAkhiri}
                                style={{ minWidth: 150 }}
                            >
                                Simpan dan Akhiri
                            </Button>
                            <Button
                                variant="filled"
                                color="#02626b"
                                size="md"
                                radius="md"
                                onClick={handleSimpan}
                                style={{ minWidth: 150 }}
                            >
                                Simpan
                            </Button>
                        </Group>
                    </Container>
                </Box>
            </Box>
        </Box>
    );
}