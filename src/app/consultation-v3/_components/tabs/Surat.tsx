'use client';

import { useState } from 'react';
import {
  // ActionIcon,
  Box,
  Button,
  Card,
  Group,
  Select,
  Stack,
  Text,
  Textarea,
  TextInput,
  Title,
} from '@mantine/core';
import {
  IconCalendar,
  IconDownload,
  IconFileText,
  IconPrinter,
  IconEye,
} from '@tabler/icons-react';

interface SuratProps {
  queueNumber: string;
}

export default function Surat({ queueNumber: _queueNumber }: SuratProps) {
  const [jenisSurat, setJenisSurat] = useState('');
  const [previewMode, setPreviewMode] = useState(false);

  // Daftar jenis surat medis
  const jenisSuratOptions = [
    'Surat Keterangan Sakit',
    'Surat Keterangan Sehat',
    'Surat Rujukan',
    'Surat Keterangan Istirahat',
    'Surat Keterangan Rawat Inap',
    'Surat Keterangan Berbadan Sehat',
    'Surat Keterangan Bebas Narkoba',
    'Surat Keterangan Hamil',
    'Surat Keterangan Kelahiran',
    'Surat Keterangan Kematian',
    'Surat Pengantar MCU',
    'Surat Keterangan Operasi',
    'Surat Izin Kontrol',
    'Resume Medis',
    'Surat Keterangan Buta Warna',
    'Surat Keterangan Sehat Jasmani & Rohani',
  ];

  const renderFormContent = () => {
    switch (jenisSurat) {
      case 'Surat Keterangan Sakit':
        return (
          <Stack gap="md">
            <Group grow>
              <TextInput
                label="Nama Pasien"
                placeholder="Nama lengkap pasien"
                size="sm"
                defaultValue="Cahyadi"
              />
              <TextInput
                label="Tanggal Lahir"
                placeholder="DD/MM/YYYY"
                size="sm"
                defaultValue="10-10-2004"
              />
            </Group>

            <Group grow>
              <TextInput
                label="Pekerjaan"
                placeholder="Pekerjaan pasien"
                size="sm"
              />
              <TextInput
                label="Alamat"
                placeholder="Alamat lengkap"
                size="sm"
              />
            </Group>

            <Group grow>
              <TextInput
                label="Tanggal Mulai Sakit"
                placeholder="DD/MM/YYYY"
                size="sm"
                rightSection={<IconCalendar size={16} />}
              />
              <TextInput
                label="Tanggal Selesai Sakit"
                placeholder="DD/MM/YYYY"
                size="sm"
                rightSection={<IconCalendar size={16} />}
              />
            </Group>

            <TextInput
              label="Lama Istirahat"
              placeholder="Contoh: 3 hari"
              size="sm"
            />

            <Textarea
              label="Diagnosis / Keterangan Sakit"
              placeholder="Diagnosis penyakit..."
              minRows={3}
              size="sm"
            />

            <Textarea
              label="Catatan Tambahan"
              placeholder="Catatan tambahan (opsional)..."
              minRows={2}
              size="sm"
            />
          </Stack>
        );

      case 'Surat Keterangan Sehat':
        return (
          <Stack gap="md">
            <Group grow>
              <TextInput
                label="Nama Pasien"
                placeholder="Nama lengkap pasien"
                size="sm"
                defaultValue="Cahyadi"
              />
              <TextInput
                label="Tanggal Lahir"
                placeholder="DD/MM/YYYY"
                size="sm"
                defaultValue="10-10-2004"
              />
            </Group>

            <Group grow>
              <Select
                label="Jenis Kelamin"
                placeholder="Pilih jenis kelamin"
                data={['Laki-laki', 'Perempuan']}
                size="sm"
                defaultValue="Laki-laki"
              />
              <TextInput
                label="Pekerjaan"
                placeholder="Pekerjaan pasien"
                size="sm"
              />
            </Group>

            <TextInput
              label="Alamat"
              placeholder="Alamat lengkap"
              size="sm"
            />

            <Select
              label="Keperluan"
              placeholder="Pilih keperluan"
              data={[
                'Melamar Pekerjaan',
                'Keperluan Sekolah/Kuliah',
                'Keperluan Pernikahan',
                'Olahraga',
                'Lainnya',
              ]}
              size="sm"
            />

            <Textarea
              label="Hasil Pemeriksaan"
              placeholder="Ringkasan hasil pemeriksaan kesehatan..."
              minRows={3}
              size="sm"
            />

            <Textarea
              label="Kesimpulan"
              placeholder="Kesimpulan kondisi kesehatan..."
              minRows={2}
              size="sm"
              defaultValue="Dalam keadaan sehat dan tidak ada halangan untuk bekerja/beraktivitas"
            />
          </Stack>
        );

      case 'Surat Keterangan Hamil':
        return (
          <Stack gap="md">
            <Group grow>
              <TextInput
                label="Nama Pasien"
                placeholder="Nama lengkap pasien"
                size="sm"
              />
              <TextInput
                label="Tanggal Lahir"
                placeholder="DD/MM/YYYY"
                size="sm"
              />
            </Group>

            <TextInput label="Alamat" placeholder="Alamat lengkap" size="sm" />

            <Group grow>
              <TextInput
                label="Usia Kehamilan"
                placeholder="Contoh: 12 minggu"
                size="sm"
              />
              <TextInput
                label="HPHT (Hari Pertama Haid Terakhir)"
                placeholder="DD/MM/YYYY"
                size="sm"
                rightSection={<IconCalendar size={16} />}
              />
            </Group>

            <TextInput
              label="Taksiran Persalinan (HPL)"
              placeholder="DD/MM/YYYY"
              size="sm"
              rightSection={<IconCalendar size={16} />}
            />

            <Textarea
              label="Kondisi Kehamilan"
              placeholder="Kondisi kehamilan saat ini..."
              minRows={3}
              size="sm"
            />

            <Select
              label="Keperluan"
              placeholder="Pilih keperluan"
              data={[
                'Cuti Hamil/Melahirkan',
                'Keperluan Administrasi',
                'Pemeriksaan Rutin',
                'Lainnya',
              ]}
              size="sm"
            />
          </Stack>
        );

      case 'Resume Medis':
        return (
          <Stack gap="md">
            <Group grow>
              <TextInput
                label="Nama Pasien"
                placeholder="Nama lengkap pasien"
                size="sm"
                defaultValue="Cahyadi"
              />
              <TextInput
                label="No. Rekam Medis"
                placeholder="No. RM"
                size="sm"
                defaultValue="1234567890"
              />
            </Group>

            <Group grow>
              <TextInput
                label="Tanggal Masuk"
                placeholder="DD/MM/YYYY"
                size="sm"
                rightSection={<IconCalendar size={16} />}
              />
              <TextInput
                label="Tanggal Keluar"
                placeholder="DD/MM/YYYY"
                size="sm"
                rightSection={<IconCalendar size={16} />}
              />
            </Group>

            <Textarea
              label="Keluhan Utama"
              placeholder="Keluhan utama pasien saat masuk..."
              minRows={2}
              size="sm"
            />

            <Textarea
              label="Riwayat Penyakit Sekarang"
              placeholder="Anamnesis lengkap..."
              minRows={3}
              size="sm"
            />

            <Textarea
              label="Pemeriksaan Fisik"
              placeholder="Hasil pemeriksaan fisik..."
              minRows={3}
              size="sm"
            />

            <Textarea
              label="Pemeriksaan Penunjang"
              placeholder="Hasil laboratorium, radiologi, dll..."
              minRows={3}
              size="sm"
            />

            <Textarea
              label="Diagnosis"
              placeholder="Diagnosis utama dan diagnosis sekunder..."
              minRows={2}
              size="sm"
            />

            <Textarea
              label="Tindakan/Terapi yang Diberikan"
              placeholder="Tindakan dan terapi selama perawatan..."
              minRows={3}
              size="sm"
            />

            <Textarea
              label="Kondisi Saat Keluar"
              placeholder="Kondisi pasien saat keluar RS..."
              minRows={2}
              size="sm"
            />

            <Textarea
              label="Anjuran/Follow Up"
              placeholder="Anjuran dan rencana tindak lanjut..."
              minRows={3}
              size="sm"
            />
          </Stack>
        );

      default:
        return (
          <Card withBorder radius="md" p="xl" bg="#f8f9fa">
            <Stack align="center" gap="md">
              <IconFileText size={48} color="#02626b" opacity={0.3} />
              <Text size="sm" c="dimmed" ta="center">
                Pilih jenis surat medis dari dropdown di atas untuk memulai
              </Text>
            </Stack>
          </Card>
        );
    }
  };

  return (
    <Box>
      <Stack gap="xl">
        {/* Header - Pilih Jenis Surat */}
        <div>
          <Title order={5} mb="md" fw={700}>
            Pilih Jenis Surat
          </Title>
          <Select
            placeholder="Pilih jenis surat medis"
            data={jenisSuratOptions}
            value={jenisSurat}
            onChange={(value) => setJenisSurat(value || '')}
            size="md"
            searchable
            leftSection={<IconFileText size={16} />}
          />
        </div>

        {/* Form Content */}
        {jenisSurat && (
          <div>
            <Group justify="space-between" align="center" mb="md">
              <Title order={5} fw={700}>
                {jenisSurat}
              </Title>
              <Group gap="xs">
                <Button
                  variant="outline"
                  color="#02626b"
                  size="sm"
                  leftSection={<IconEye size={16} />}
                  onClick={() => setPreviewMode(!previewMode)}
                >
                  Preview
                </Button>
              </Group>
            </Group>

            <Card withBorder radius="md" p="lg">
              {renderFormContent()}
            </Card>
          </div>
        )}

        {/* Informasi Dokter Pembuat */}
        {jenisSurat && (
          <div>
            <Title order={5} mb="md" fw={700}>
              Informasi Dokter Pembuat
            </Title>
            <Card withBorder radius="md" p="lg">
              <Stack gap="md">
                <Group grow>
                  <TextInput
                    label="Nama Dokter"
                    placeholder="Nama dokter"
                    size="sm"
                    defaultValue="dr. Eka Ananda"
                  />
                  <TextInput
                    label="SIP (Surat Izin Praktik)"
                    placeholder="Nomor SIP"
                    size="sm"
                  />
                </Group>

                <TextInput
                  label="Tanggal Pembuatan Surat"
                  placeholder="DD/MM/YYYY"
                  size="sm"
                  defaultValue={new Date().toLocaleDateString('id-ID')}
                  rightSection={<IconCalendar size={16} />}
                />

                <TextInput
                  label="Tempat Praktik"
                  placeholder="Nama faskes"
                  size="sm"
                  defaultValue="RS Melati"
                />
              </Stack>
            </Card>
          </div>
        )}

        {/* Action Buttons */}
        {jenisSurat && (
          <Group justify="flex-end" gap="md">
            <Button
              variant="outline"
              color="gray"
              size="md"
              leftSection={<IconEye size={16} />}
            >
              Preview Surat
            </Button>
            <Button
              variant="outline"
              color="#02626b"
              size="md"
              leftSection={<IconPrinter size={16} />}
            >
              Cetak Surat
            </Button>
            <Button
              variant="outline"
              color="#02626b"
              size="md"
              leftSection={<IconDownload size={16} />}
            >
              Download PDF
            </Button>
            <Button variant="filled" color="#02626b" size="md">
              Simpan Surat
            </Button>
          </Group>
        )}
      </Stack>
    </Box>
  );
}