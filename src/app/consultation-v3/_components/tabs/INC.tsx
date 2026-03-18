'use client';

import { useState } from 'react';
import {
  // ActionIcon,
  Box,
  // Button,
  // Card,
  Collapse,
  Group,
  Paper,
  Select,
  Stack,
  Text,
  TextInput,
  Textarea,
  Title,
} from '@mantine/core';
import {
  IconChevronDown,
  IconChevronRight,
  IconClock,
  IconCalendar,
} from '@tabler/icons-react';

interface INCProps {
  queueNumber: string;
}

export default function INC({ queueNumber: _queueNumber }: INCProps) {
  // State untuk collapsible sections
  const [dataPersalinanExpanded, setDataPersalinanExpanded] = useState(true);
  const [pelayananPersalinanExpanded, setPelayananPersalinanExpanded] =
    useState(true);
  const [dataBayiExpanded, setDataBayiExpanded] = useState(true);

  return (
    <Box>
      <Stack gap="xl">
        {/* Data Persalinan */}
        <Box>
          <Box
            onClick={() => setDataPersalinanExpanded(!dataPersalinanExpanded)}
            style={{
              border: '1px solid #dee2e6',
              borderRadius: '8px',
              padding: '16px',
              cursor: 'pointer',
              backgroundColor: 'white',
              transition: 'all 0.2s',
            }}
          >
            <Group justify="space-between" align="center">
              <Text fw={600} size="sm">
                Data Persalinan
              </Text>
              {dataPersalinanExpanded ? (
                <IconChevronDown size={16} />
              ) : (
                <IconChevronRight size={16} />
              )}
            </Group>
          </Box>

          <Collapse in={dataPersalinanExpanded}>
            <Paper withBorder radius="md" p="lg" mt="md">
              <Stack gap="md">
                <Group grow>
                  <TextInput
                    label="Usia Kehamilan"
                    placeholder="Minggu"
                    size="sm"
                  />
                  <TextInput
                    label="Tanggal Persalinan"
                    placeholder="DD/MM/YYYY"
                    size="sm"
                    rightSection={<IconCalendar size={16} />}
                  />
                </Group>

                <Group grow>
                  <TextInput
                    label="Jam Persalinan"
                    placeholder="HH:MM"
                    size="sm"
                    rightSection={<IconClock size={16} />}
                  />
                  <Select
                    label="Gravida"
                    placeholder="Pilih"
                    data={['G1', 'G2', 'G3', 'G4', 'G5+']}
                    size="sm"
                  />
                </Group>

                <Group grow>
                  <Select
                    label="Partus"
                    placeholder="Pilih"
                    data={['P0', 'P1', 'P2', 'P3', 'P4+']}
                    size="sm"
                  />
                  <Select
                    label="Abortus"
                    placeholder="Pilih"
                    data={['A0', 'A1', 'A2', 'A3+']}
                    size="sm"
                  />
                </Group>

                <Group grow>
                  <Select
                    label="Cara Persalinan"
                    placeholder="Pilih cara persalinan"
                    data={[
                      'Normal',
                      'Sectio Caesarea',
                      'Vacuum',
                      'Forceps',
                      'Lainnya',
                    ]}
                    size="sm"
                  />
                  <Select
                    label="Pendamping Persalinan"
                    placeholder="Pilih pendamping"
                    data={['Suami', 'Keluarga', 'Doula', 'Tidak Ada']}
                    size="sm"
                  />
                </Group>

                <Textarea
                  label="Kondisi Ibu"
                  placeholder="Deskripsi kondisi ibu..."
                  minRows={3}
                  size="sm"
                />

                <Textarea
                  label="Komplikasi (jika ada)"
                  placeholder="Deskripsi komplikasi..."
                  minRows={3}
                  size="sm"
                />
              </Stack>
            </Paper>
          </Collapse>
        </Box>

        {/* Pelayanan Persalinan */}
        <Box>
          <Box
            onClick={() =>
              setPelayananPersalinanExpanded(!pelayananPersalinanExpanded)
            }
            style={{
              border: '1px solid #dee2e6',
              borderRadius: '8px',
              padding: '16px',
              cursor: 'pointer',
              backgroundColor: 'white',
              transition: 'all 0.2s',
            }}
          >
            <Group justify="space-between" align="center">
              <Text fw={600} size="sm">
                Pelayanan Persalinan
              </Text>
              {pelayananPersalinanExpanded ? (
                <IconChevronDown size={16} />
              ) : (
                <IconChevronRight size={16} />
              )}
            </Group>
          </Box>

          <Collapse in={pelayananPersalinanExpanded}>
            <Paper withBorder radius="md" p="lg" mt="md">
              <Stack gap="md">
                <Group grow>
                  <TextInput
                    label="Kala I"
                    placeholder="Tanggal"
                    size="sm"
                    rightSection={<IconCalendar size={16} />}
                  />
                  <Group grow>
                    <TextInput
                      label="Jam Dimulai"
                      placeholder="HH:MM"
                      size="sm"
                      rightSection={<IconClock size={16} />}
                    />
                    <TextInput
                      label="Jam Selesai"
                      placeholder="HH:MM"
                      size="sm"
                      rightSection={<IconClock size={16} />}
                    />
                  </Group>
                </Group>

                <Group grow>
                  <TextInput
                    label="Kala II"
                    placeholder="Tanggal"
                    size="sm"
                    rightSection={<IconCalendar size={16} />}
                  />
                  <Group grow>
                    <TextInput
                      label="Jam Dimulai"
                      placeholder="HH:MM"
                      size="sm"
                      rightSection={<IconClock size={16} />}
                    />
                    <TextInput
                      label="Jam Selesai"
                      placeholder="HH:MM"
                      size="sm"
                      rightSection={<IconClock size={16} />}
                    />
                  </Group>
                </Group>

                <Group grow>
                  <TextInput
                    label="Kala III"
                    placeholder="Tanggal"
                    size="sm"
                    rightSection={<IconCalendar size={16} />}
                  />
                  <Group grow>
                    <TextInput
                      label="Jam Dimulai"
                      placeholder="HH:MM"
                      size="sm"
                      rightSection={<IconClock size={16} />}
                    />
                    <TextInput
                      label="Jam Selesai"
                      placeholder="HH:MM"
                      size="sm"
                      rightSection={<IconClock size={16} />}
                    />
                  </Group>
                </Group>

                <Group grow>
                  <TextInput
                    label="Kala IV"
                    placeholder="Tanggal"
                    size="sm"
                    rightSection={<IconCalendar size={16} />}
                  />
                  <Group grow>
                    <TextInput
                      label="Jam Dimulai"
                      placeholder="HH:MM"
                      size="sm"
                      rightSection={<IconClock size={16} />}
                    />
                    <TextInput
                      label="Jam Selesai"
                      placeholder="HH:MM"
                      size="sm"
                      rightSection={<IconClock size={16} />}
                    />
                  </Group>
                </Group>

                <Textarea
                  label="Catatan Pelayanan"
                  placeholder="Catatan selama pelayanan persalinan..."
                  minRows={4}
                  size="sm"
                />
              </Stack>
            </Paper>
          </Collapse>
        </Box>

        {/* Data Bayi */}
        <Box>
          <Box
            onClick={() => setDataBayiExpanded(!dataBayiExpanded)}
            style={{
              border: '1px solid #dee2e6',
              borderRadius: '8px',
              padding: '16px',
              cursor: 'pointer',
              backgroundColor: 'white',
              transition: 'all 0.2s',
            }}
          >
            <Group justify="space-between" align="center">
              <Text fw={600} size="sm">
                Data Bayi
              </Text>
              {dataBayiExpanded ? (
                <IconChevronDown size={16} />
              ) : (
                <IconChevronRight size={16} />
              )}
            </Group>
          </Box>

          <Collapse in={dataBayiExpanded}>
            <Paper withBorder radius="md" p="lg" mt="md">
              <Stack gap="md">
                <Group grow>
                  <Select
                    label="Jenis Kelamin Bayi"
                    placeholder="Pilih jenis kelamin"
                    data={['Laki-laki', 'Perempuan']}
                    size="sm"
                  />
                  <TextInput
                    label="Berat Badan (gram)"
                    placeholder="0000"
                    size="sm"
                  />
                </Group>

                <Group grow>
                  <TextInput
                    label="Panjang Badan (cm)"
                    placeholder="00"
                    size="sm"
                  />
                  <TextInput
                    label="Lingkar Kepala (cm)"
                    placeholder="00"
                    size="sm"
                  />
                </Group>

                <Group grow>
                  <TextInput
                    label="APGAR Score 1 Menit"
                    placeholder="0-10"
                    size="sm"
                  />
                  <TextInput
                    label="APGAR Score 5 Menit"
                    placeholder="0-10"
                    size="sm"
                  />
                </Group>

                <Group grow>
                  <Select
                    label="Kondisi Bayi"
                    placeholder="Pilih kondisi"
                    data={[
                      'Sehat',
                      'Asfiksia Ringan',
                      'Asfiksia Sedang',
                      'Asfiksia Berat',
                    ]}
                    size="sm"
                  />
                  <Select
                    label="Kelainan Bawaan"
                    placeholder="Pilih"
                    data={['Tidak Ada', 'Ada (sebutkan di catatan)']}
                    size="sm"
                  />
                </Group>

                <Textarea
                  label="Catatan Kondisi Bayi"
                  placeholder="Deskripsi kondisi bayi..."
                  minRows={3}
                  size="sm"
                />

                <Group grow>
                  <Select
                    label="IMD (Inisiasi Menyusu Dini)"
                    placeholder="Pilih"
                    data={['Ya', 'Tidak']}
                    size="sm"
                  />
                  <TextInput
                    label="Waktu IMD (menit)"
                    placeholder="00"
                    size="sm"
                  />
                </Group>
              </Stack>
            </Paper>
          </Collapse>
        </Box>

        {/* Catatan Tambahan */}
        <Box>
          <Title order={5} mb="sm">
            Catatan Tambahan
          </Title>
          <Textarea
            placeholder="Masukkan catatan tambahan..."
            minRows={4}
            autosize
          />
          <Text size="xs" c="dimmed" ta="right" mt={4}>
            0/500
          </Text>
        </Box>
      </Stack>
    </Box>
  );
}