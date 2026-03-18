'use client';

import { useState } from 'react';
import {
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
  IconPlus,
  IconTrash,
} from '@tabler/icons-react';

interface RujukanProps {
  queueNumber: string;
}

export default function Rujukan({ queueNumber: _queueNumber }: RujukanProps) {
  const [rujukanType, setRujukanType] = useState<'internal' | 'external'>('internal');
  const [konsultasiList, setKonsultasiList] = useState<any[]>([]);

  const addKonsultasi = () => {
    setKonsultasiList([
      ...konsultasiList,
      {
        id: Date.now(),
        tujuan: '',
        dokter: '',
        alasan: '',
        tanggal: '',
      },
    ]);
  };

  const removeKonsultasi = (id: number) => {
    setKonsultasiList(konsultasiList.filter((item) => item.id !== id));
  };

  return (
    <Box>
      <Stack gap="xl">
        {/* Tipe Rujukan Tabs */}
        <Group grow>
          <Button
            variant={rujukanType === 'internal' ? 'filled' : 'outline'}
            color="teal"
            onClick={() => setRujukanType('internal')}
            styles={{
              root: {
                backgroundColor: rujukanType === 'internal' ? '#02626b' : 'transparent',
                borderColor: '#02626b',
                color: rujukanType === 'internal' ? 'white' : '#02626b',
              },
            }}
          >
            Rujukan Internal
          </Button>
          <Button
            variant={rujukanType === 'external' ? 'filled' : 'outline'}
            color="teal"
            onClick={() => setRujukanType('external')}
            styles={{
              root: {
                backgroundColor: rujukanType === 'external' ? '#02626b' : 'transparent',
                borderColor: '#02626b',
                color: rujukanType === 'external' ? 'white' : '#02626b',
              },
            }}
          >
            Rujukan Eksternal
          </Button>
        </Group>

        {/* Rujukan Internal */}
        {rujukanType === 'internal' && (
          <Box>
            <Stack gap="md">
              {/* Form Rujukan Internal */}
              <Card withBorder radius="md" p="lg">
                <Stack gap="md">
                  <Title order={5} fw={700} mb="sm">
                    Informasi Rujukan Internal
                  </Title>

                  <Select
                    label="Poli/Spesialis Tujuan"
                    placeholder="Pilih poli/spesialis"
                    data={[
                      'Poli Jantung',
                      'Poli Paru',
                      'Poli Mata',
                      'Poli THT',
                      'Poli Kulit dan Kelamin',
                      'Poli Saraf',
                      'Poli Bedah',
                      'Poli Anak',
                      'Poli Kandungan',
                      'Poli Gigi',
                      'Radiologi',
                      'Laboratorium',
                    ]}
                    size="sm"
                  />

                  <Select
                    label="Dokter Tujuan"
                    placeholder="Pilih dokter"
                    data={[
                      'dr. Eka Ananda, Sp.JP',
                      'dr. Nurrul Izzah Riani, Sp.PD',
                      'dr. Rowena, Sp.M',
                      'dr. Ahmad Fauzi, Sp.THT',
                    ]}
                    size="sm"
                  />

                  <TextInput
                    label="Tanggal Rujukan"
                    placeholder="DD/MM/YYYY"
                    size="sm"
                    rightSection={<IconCalendar size={16} />}
                  />

                  <Select
                    label="Prioritas"
                    placeholder="Pilih prioritas"
                    data={[
                      'Segera',
                      'Dalam 1-3 Hari',
                      'Dalam 1 Minggu',
                      'Tidak Mendesak',
                    ]}
                    size="sm"
                  />

                  <Textarea
                    label="Alasan Rujukan"
                    placeholder="Jelaskan alasan rujukan ke spesialis..."
                    minRows={3}
                    size="sm"
                  />

                  <Textarea
                    label="Riwayat Pemeriksaan & Diagnosis"
                    placeholder="Ringkasan pemeriksaan dan diagnosis sementara..."
                    minRows={4}
                    size="sm"
                  />

                  <Textarea
                    label="Tindakan yang Sudah Dilakukan"
                    placeholder="Tindakan atau terapi yang sudah diberikan..."
                    minRows={3}
                    size="sm"
                  />

                  <Textarea
                    label="Catatan Tambahan"
                    placeholder="Catatan penting untuk dokter tujuan..."
                    minRows={2}
                    size="sm"
                  />
                </Stack>
              </Card>

              {/* Konsultasi Rujukan */}
              <div>
                <Title order={5} mb="md" fw={700}>
                  Konsultasi Rujukan
                </Title>

                {konsultasiList.length === 0 ? (
                  <Card withBorder radius="md" p="lg">
                    <Text size="sm" c="dimmed" ta="center">
                      Belum ada konsultasi rujukan ditambahkan
                    </Text>
                  </Card>
                ) : (
                  <Stack gap="md">
                    {konsultasiList.map((item) => (
                      <Card key={item.id} withBorder radius="md" p="md">
                        <Stack gap="md">
                          <Group justify="space-between">
                            <Title order={6} c="#02626b">
                              Konsultasi Rujukan
                            </Title>
                            <Button
                              variant="subtle"
                              color="red"
                              size="xs"
                              leftSection={<IconTrash size={14} />}
                              onClick={() => removeKonsultasi(item.id)}
                            >
                              Hapus
                            </Button>
                          </Group>

                          <Textarea
                            placeholder="Konsultasi"
                            minRows={3}
                            size="sm"
                          />
                        </Stack>
                      </Card>
                    ))}
                  </Stack>
                )}

                <Button
                  variant="outline"
                  color="teal"
                  fullWidth
                  mt="md"
                  leftSection={<IconPlus size={16} />}
                  onClick={addKonsultasi}
                >
                  Tambah Konsultasi Rujukan
                </Button>
              </div>
            </Stack>
          </Box>
        )}

        {/* Rujukan Eksternal */}
        {rujukanType === 'external' && (
          <Box>
            <Stack gap="md">
              <Card withBorder radius="md" p="lg">
                <Stack gap="md">
                  <Title order={5} fw={700} mb="sm">
                    Informasi Rujukan Eksternal
                  </Title>

                  <Select
                    label="Jenis Fasilitas Kesehatan"
                    placeholder="Pilih jenis faskes"
                    data={[
                      'Rumah Sakit',
                      'Klinik Spesialis',
                      'Laboratorium',
                      'Pusat Diagnostik',
                      'Rumah Sakit Khusus',
                    ]}
                    size="sm"
                  />

                  <TextInput
                    label="Nama Fasilitas Kesehatan"
                    placeholder="Contoh: RS Cipto Mangunkusumo"
                    size="sm"
                  />

                  <Textarea
                    label="Alamat Fasilitas Kesehatan"
                    placeholder="Alamat lengkap faskes tujuan..."
                    minRows={2}
                    size="sm"
                  />

                  <Select
                    label="Poli/Bagian Tujuan"
                    placeholder="Pilih poli/bagian"
                    data={[
                      'Jantung',
                      'Paru',
                      'Bedah',
                      'Onkologi',
                      'Neurologi',
                      'Urologi',
                      'Ortopedi',
                      'Lainnya',
                    ]}
                    size="sm"
                  />

                  <TextInput
                    label="Nama Dokter Spesialis (jika ada)"
                    placeholder="Nama dokter tujuan"
                    size="sm"
                  />

                  <TextInput
                    label="Tanggal Rujukan"
                    placeholder="DD/MM/YYYY"
                    size="sm"
                    rightSection={<IconCalendar size={16} />}
                  />

                  <Select
                    label="Prioritas"
                    placeholder="Pilih prioritas"
                    data={[
                      'Cito / Emergency',
                      'Segera',
                      'Dalam 1-3 Hari',
                      'Dalam 1 Minggu',
                      'Elektif',
                    ]}
                    size="sm"
                  />

                  <Select
                    label="Jenis Pembiayaan"
                    placeholder="Pilih jenis pembiayaan"
                    data={[
                      'BPJS',
                      'Asuransi Swasta',
                      'Tunai',
                      'Jaminan Perusahaan',
                      'Lainnya',
                    ]}
                    size="sm"
                  />

                  <Textarea
                    label="Alasan Rujukan"
                    placeholder="Jelaskan mengapa pasien dirujuk ke faskes eksternal..."
                    minRows={3}
                    size="sm"
                  />

                  <Textarea
                    label="Anamnesis & Riwayat Penyakit"
                    placeholder="Keluhan utama, riwayat penyakit sekarang, riwayat penyakit dahulu..."
                    minRows={4}
                    size="sm"
                  />

                  <Textarea
                    label="Hasil Pemeriksaan Fisik"
                    placeholder="Temuan pemeriksaan fisik yang relevan..."
                    minRows={3}
                    size="sm"
                  />

                  <Textarea
                    label="Hasil Pemeriksaan Penunjang"
                    placeholder="Hasil laboratorium, radiologi, atau pemeriksaan lain yang sudah dilakukan..."
                    minRows={3}
                    size="sm"
                  />

                  <Textarea
                    label="Diagnosis Sementara"
                    placeholder="Diagnosis kerja atau diagnosis banding..."
                    minRows={2}
                    size="sm"
                  />

                  <Textarea
                    label="Terapi yang Sudah Diberikan"
                    placeholder="Obat-obatan atau tindakan yang sudah diberikan..."
                    minRows={3}
                    size="sm"
                  />

                  <Textarea
                    label="Pemeriksaan/Tindakan yang Diharapkan"
                    placeholder="Pemeriksaan atau tindakan yang diminta dari faskes tujuan..."
                    minRows={3}
                    size="sm"
                  />

                  <Textarea
                    label="Catatan Tambahan"
                    placeholder="Informasi penting lainnya untuk faskes tujuan..."
                    minRows={2}
                    size="sm"
                  />
                </Stack>
              </Card>

              {/* Konsultasi Rujukan */}
              <div>
                <Title order={5} mb="md" fw={700}>
                  Konsultasi Rujukan
                </Title>

                {konsultasiList.length === 0 ? (
                  <Card withBorder radius="md" p="lg">
                    <Text size="sm" c="dimmed" ta="center">
                      Belum ada konsultasi rujukan ditambahkan
                    </Text>
                  </Card>
                ) : (
                  <Stack gap="md">
                    {konsultasiList.map((item) => (
                      <Card key={item.id} withBorder radius="md" p="md">
                        <Stack gap="md">
                          <Group justify="space-between">
                            <Title order={6} c="#02626b">
                              Konsultasi Rujukan
                            </Title>
                            <Button
                              variant="subtle"
                              color="red"
                              size="xs"
                              leftSection={<IconTrash size={14} />}
                              onClick={() => removeKonsultasi(item.id)}
                            >
                              Hapus
                            </Button>
                          </Group>

                          <Textarea
                            placeholder="Konsultasi"
                            minRows={3}
                            size="sm"
                          />
                        </Stack>
                      </Card>
                    ))}
                  </Stack>
                )}

                <Button
                  variant="outline"
                  color="teal"
                  fullWidth
                  mt="md"
                  leftSection={<IconPlus size={16} />}
                  onClick={addKonsultasi}
                >
                  Tambah Konsultasi Rujukan
                </Button>
              </div>
            </Stack>
          </Box>
        )}
      </Stack>
    </Box>
  );
}