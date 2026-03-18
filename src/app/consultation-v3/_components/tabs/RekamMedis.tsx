'use client';

import { useState } from 'react';
import {
  ActionIcon,
  Box,
  Button,
  Card,
  Group,
  Select,
  Stack,
  Text,
  TextInput,
} from '@mantine/core';
import { IconSearch, IconInfoCircle, IconChevronDown } from '@tabler/icons-react';

interface RekamMedisProps {
  queueNumber: string;
}

export default function RekamMedis({ queueNumber: _queueNumber }: RekamMedisProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(12);
  const [tableFontSize, setTableFontSize] = useState(14);
  const [viewMode, setViewMode] = useState('Table View');
  const [searchQuery, setSearchQuery] = useState('');

  // Dummy data untuk tabel rekam medis
  const tableData = [
    {
      id: 1,
      namaLayanan: 'qweqwe',
      tanggalLayanan: '2026-02-11',
      peran: 'Dokter',
      namaKonsultan: 'Doctor Alexy, com',
      poliKategori: 'Umum 1 DEH',
      keluhan: 'SUBUBSUBUSB5UBSU',
      tempat: 'Building building 2',
    },
    {
      id: 2,
      namaLayanan: 'layanan selasa',
      tanggalLayanan: '2026-02-10',
      peran: 'Dokter',
      namaKonsultan: 'Doctor Alexy, com',
      poliKategori: 'Umum 1 DEH',
      keluhan: 'subjectiveii',
      tempat: 'Building building 2',
    },
    {
      id: 3,
      namaLayanan: 'layanan odonto hari ini',
      tanggalLayanan: '2026-02-10',
      peran: 'Dokter',
      namaKonsultan: 'Doctor Alexy, com',
      poliKategori: 'Gigi dan Mulut',
      keluhan: 'SUBEJCTIBEBRIEBF',
      tempat: 'Corridor 1',
    },
    {
      id: 4,
      namaLayanan: 'Operasi cabut gigi',
      tanggalLayanan: '2026-02-09',
      peran: 'Dokter',
      namaKonsultan: 'Doctor Alexy, com',
      poliKategori: 'Umum 1 DEH',
      keluhan: '-',
      tempat: 'Building building 2',
    },
    {
      id: 5,
      namaLayanan: '23 jan',
      tanggalLayanan: '2026-02-06',
      peran: 'Dokter',
      namaKonsultan: 'Doctor Alexy, com',
      poliKategori: 'CT Scan',
      keluhan: 'AssessmentAwalbagianssubjectiveíkeluhan )',
      tempat: 'Level ok',
    },
    {
      id: 6,
      namaLayanan: 'odontogram',
      tanggalLayanan: '2026-02-05',
      peran: 'Dokter',
      namaKonsultan: 'Doctor Alexy, com',
      poliKategori: 'Gigi dan Mulut',
      keluhan: 'subjectibejlakjkl',
      tempat: 'Building building 2',
    },
    {
      id: 7,
      namaLayanan: 'Datang Kaku',
      tanggalLayanan: '2026-02-05',
      peran: 'Dokter',
      namaKonsultan: 'Doctor Alexy, com',
      poliKategori: 'Umum 1 DEH',
      keluhan: 'subjekticdodoesoeooentual',
      tempat: 'Building building 2',
    },
    {
      id: 8,
      namaLayanan: 'hello',
      tanggalLayanan: '2026-02-02',
      peran: 'Dokter',
      namaKonsultan: 'Doctor Alexy, com',
      poliKategori: 'Jantung',
      keluhan: '-',
      tempat: 'Building building 2',
    },
    {
      id: 9,
      namaLayanan: 'Operasi cabut gigi',
      tanggalLayanan: '2026-01-27',
      peran: 'Dokter',
      namaKonsultan: 'Doctor Alexy, com',
      poliKategori: 'Umum 1 DEH',
      keluhan: '[SubnikjectiveKeluhanpasien]',
      tempat: 'Building Gedung Utama Quality Assuance 2',
    },
    {
      id: 10,
      namaLayanan: 'layanan hari selasa',
      tanggalLayanan: '2026-01-26',
      peran: 'Dokter',
      namaKonsultan: 'Doctor Alexy, com',
      poliKategori: 'Gigi dan Mulut',
      keluhan: 'keluhanhihi',
      tempat: 'Corridor 1',
    },
    {
      id: 11,
      namaLayanan: 'Layanan 31 des',
      tanggalLayanan: '2026-01-26',
      peran: 'Dokter',
      namaKonsultan: 'Doctor Alexy, com',
      poliKategori: 'Jantung',
      keluhan: 'tes simpan tanpa gambar soalnya kok di production error 404 :v',
      tempat: 'Building Lokasi ABC',
    },
    {
      id: 12,
      name: 'test layanan',
      tanggalLayanan: '2026-01-25',
      peran: 'Dokter',
      namaKonsultan: 'Doctor Alexy, com',
      poliKategori: 'Umum 1 DEH',
      keluhan: 'keluhan test',
      tempat: 'Building building 2',
    },
  ];

  const totalPages = Math.ceil(tableData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentData = tableData.slice(startIndex, endIndex);

  return (
    <Box>
      <Stack gap="md">
        {/* Filter and Controls */}
        <Group justify="space-between" align="flex-start" wrap="nowrap">
          <Select
            placeholder="Pilih"
            data={['Riwayat Konsultasi']}
            defaultValue="Riwayat Konsultasi"
            rightSection={<IconChevronDown size={14} />}
            size="sm"
            style={{ minWidth: 220 }}
          />
        </Group>

        {/* Info and View Controls */}
        <Group justify="space-between" align="center" wrap="nowrap">
          <Text size="sm" c="dimmed">
            Data tampil {tableData.length} dari {tableData.length} data
          </Text>
          <Group gap="xs" wrap="nowrap">
            <ActionIcon
              variant="subtle"
              size="lg"
              onClick={() => setTableFontSize(Math.max(10, tableFontSize - 2))}
            >
              <Text size="sm" fw={500}>
                A-
              </Text>
            </ActionIcon>
            <ActionIcon
              variant="subtle"
              size="lg"
              onClick={() => setTableFontSize(Math.min(20, tableFontSize + 2))}
            >
              <Text size="sm" fw={500}>
                A+
              </Text>
            </ActionIcon>
            <Select
              value={viewMode}
              onChange={(value) => setViewMode(value || 'Table View')}
              data={['Table View', 'Card View']}
              size="sm"
              rightSection={<IconChevronDown size={14} />}
              style={{ minWidth: 150 }}
            />
            <Select
              defaultValue="Atur Kolom"
              data={['Atur Kolom']}
              size="sm"
              rightSection={<IconChevronDown size={14} />}
              style={{ minWidth: 150 }}
            />
          </Group>
        </Group>

        {/* Search */}
        <TextInput
          placeholder="Cari..."
          leftSection={<IconSearch size={16} />}
          size="sm"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          rightSection={
            <ActionIcon variant="subtle" size="sm">
              <IconInfoCircle size={16} />
            </ActionIcon>
          }
        />

        {/* Table View */}
        {viewMode === 'Table View' ? (
          <Box style={{ overflowX: 'auto' }}>
            <table
              style={{
                width: '100%',
                borderCollapse: 'collapse',
                fontSize: `${tableFontSize}px`,
              }}
            >
              <thead>
                <tr
                  style={{
                    backgroundColor: '#f8f9fa',
                    borderBottom: '2px solid #dee2e6',
                  }}
                >
                  <th
                    style={{
                      padding: '12px 16px',
                      textAlign: 'left',
                      fontWeight: 600,
                      color: '#495057',
                    }}
                  >
                    Nama Layanan
                  </th>
                  <th
                    style={{
                      padding: '12px 16px',
                      textAlign: 'left',
                      fontWeight: 600,
                      color: '#495057',
                    }}
                  >
                    Tanggal Layanan
                  </th>
                  <th
                    style={{
                      padding: '12px 16px',
                      textAlign: 'left',
                      fontWeight: 600,
                      color: '#495057',
                    }}
                  >
                    Peran
                  </th>
                  <th
                    style={{
                      padding: '12px 16px',
                      textAlign: 'left',
                      fontWeight: 600,
                      color: '#495057',
                    }}
                  >
                    Nama Konsultan Medis
                  </th>
                  <th
                    style={{
                      padding: '12px 16px',
                      textAlign: 'left',
                      fontWeight: 600,
                      color: '#495057',
                    }}
                  >
                    Poli/Kategori
                  </th>
                  <th
                    style={{
                      padding: '12px 16px',
                      textAlign: 'left',
                      fontWeight: 600,
                      color: '#495057',
                    }}
                  >
                    Keluhan
                  </th>
                  <th
                    style={{
                      padding: '12px 16px',
                      textAlign: 'left',
                      fontWeight: 600,
                      color: '#495057',
                    }}
                  >
                    Tempat
                  </th>
                  <th
                    style={{
                      padding: '12px 16px',
                      textAlign: 'left',
                      fontWeight: 600,
                      color: '#495057',
                    }}
                  >
                    Rincian
                  </th>
                </tr>
              </thead>
              <tbody>
                {currentData.map((row, index) => (
                  <tr
                    key={row.id}
                    style={{
                      borderBottom: '1px solid #e9ecef',
                      backgroundColor: index % 2 === 0 ? 'white' : '#f8f9fa',
                    }}
                  >
                    <td style={{ padding: '12px 16px', color: '#495057' }}>
                      {row.namaLayanan}
                    </td>
                    <td style={{ padding: '12px 16px', color: '#495057' }}>
                      {row.tanggalLayanan}
                    </td>
                    <td style={{ padding: '12px 16px', color: '#495057' }}>
                      {row.peran}
                    </td>
                    <td style={{ padding: '12px 16px', color: '#495057' }}>
                      {row.namaKonsultan}
                    </td>
                    <td style={{ padding: '12px 16px', color: '#495057' }}>
                      {row.poliKategori}
                    </td>
                    <td style={{ padding: '12px 16px', color: '#495057' }}>
                      {row.keluhan}
                    </td>
                    <td style={{ padding: '12px 16px', color: '#495057' }}>
                      {row.tempat}
                    </td>
                    <td style={{ padding: '12px 16px' }}>
                      <Button
                        variant="outline"
                        color="#02626b"
                        size="xs"
                        radius="md"
                      >
                        Detail Konsultasi
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Box>
        ) : (
          /* Card View */
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
              gap: '16px',
            }}
          >
            {currentData.map((row) => (
              <Card key={row.id} withBorder radius="md" p="md">
                <Stack gap="xs">
                  <Group justify="space-between">
                    <Text size="xs" c="dimmed">
                      {row.tanggalLayanan}
                    </Text>
                  </Group>
                  <Text fw={600} size="sm" c="#02626b">
                    {row.namaLayanan}
                  </Text>
                  <div>
                    <Text size="xs" c="dimmed">
                      Nama Konsultan Medis
                    </Text>
                    <Text size="sm">{row.namaKonsultan}</Text>
                  </div>
                  <div>
                    <Text size="xs" c="dimmed">
                      Poli/Kategori
                    </Text>
                    <Text size="sm">{row.poliKategori}</Text>
                  </div>
                  <div>
                    <Text size="xs" c="dimmed">
                      Keluhan
                    </Text>
                    <Text size="sm">{row.keluhan}</Text>
                  </div>
                  <div>
                    <Text size="xs" c="dimmed">
                      Tempat
                    </Text>
                    <Text size="sm">{row.tempat}</Text>
                  </div>
                  <Button
                    variant="outline"
                    color="#02626b"
                    size="xs"
                    radius="md"
                    fullWidth
                    mt="xs"
                  >
                    Detail Konsultasi
                  </Button>
                </Stack>
              </Card>
            ))}
          </div>
        )}

        {/* Pagination */}
        <Group justify="space-between" align="center" mt="md">
          <Group gap="xs" align="center">
            <Text size="sm" c="dimmed">
              Hasil per halaman
            </Text>
            <Select
              value={itemsPerPage.toString()}
              onChange={(value) => {
                setItemsPerPage(Number(value));
                setCurrentPage(1);
              }}
              data={['12', '24', '50']}
              size="xs"
              style={{ width: 80 }}
            />
          </Group>

          <Group gap="md" align="center">
            <Text size="sm" c="dimmed">
              Data ditemukan {tableData.length}
            </Text>

            <Group gap="xs">
              <ActionIcon
                variant="subtle"
                color="gray"
                onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
                disabled={currentPage === 1}
              >
                <Text size="sm">‹</Text>
              </ActionIcon>

              {[1, 2, 3].map((page) => (
                <ActionIcon
                  key={page}
                  variant={currentPage === page ? 'filled' : 'subtle'}
                  color={currentPage === page ? '#02626b' : 'gray'}
                  onClick={() => setCurrentPage(page)}
                  style={{
                    backgroundColor:
                      currentPage === page ? '#02626b' : 'transparent',
                    color: currentPage === page ? 'white' : '#495057',
                  }}
                >
                  <Text size="sm" fw={currentPage === page ? 600 : 400}>
                    {page}
                  </Text>
                </ActionIcon>
              ))}

              <ActionIcon
                variant="subtle"
                color="gray"
                onClick={() =>
                  setCurrentPage((prev) => Math.min(totalPages, prev + 1))
                }
                disabled={currentPage === totalPages}
              >
                <Text size="sm">›</Text>
              </ActionIcon>
            </Group>
          </Group>
        </Group>
      </Stack>
    </Box>
  );
}