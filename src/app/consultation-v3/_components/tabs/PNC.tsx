'use client';

import { useState } from 'react';
import {
  ActionIcon,
  Box,
  Button,
  Card,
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
  IconPlus,
  IconTrash,
  IconCalendar,
  IconClock,
} from '@tabler/icons-react';

interface PNCProps {
  queueNumber: string;
}

export default function PNC({ queueNumber: _queueNumber }: PNCProps) {
  // State untuk collapsible sections
  const [pendaftaranExpanded, setPendaftaranExpanded] = useState(true);
  const [episodeExpanded, setEpisodeExpanded] = useState(true);

  // State untuk data
  const [episodes, setEpisodes] = useState<any[]>([]);

  const addEpisode = () => {
    setEpisodes([
      ...episodes,
      {
        id: Date.now(),
        episodeNumber: episodes.length + 1,
        episodeName: '',
        serviceDate: '',
        examination: '',
        startTime: '',
        endTime: '',
      },
    ]);
  };

  const removeEpisode = (id: number) => {
    setEpisodes(episodes.filter((ep) => ep.id !== id));
  };

  return (
    <Box>
      <Stack gap="xl">
        {/* Pendaftaran Kunjungan */}
        <Box>
          <Box
            onClick={() => setPendaftaranExpanded(!pendaftaranExpanded)}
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
                Pendaftaran Kunjungan
              </Text>
              {pendaftaranExpanded ? (
                <IconChevronDown size={16} />
              ) : (
                <IconChevronRight size={16} />
              )}
            </Group>
          </Box>

          <Collapse in={pendaftaranExpanded}>
            <Paper withBorder radius="md" p="lg" mt="md">
              <Stack gap="md">
                <Group grow>
                  <TextInput
                    label="Kunjungan Ke-"
                    placeholder="Nomor kunjungan"
                    size="sm"
                  />
                  <TextInput
                    label="Tanggal Kunjungan"
                    placeholder="DD/MM/YYYY"
                    size="sm"
                    rightSection={<IconCalendar size={16} />}
                  />
                </Group>

                <Group grow>
                  <TextInput
                    label="Jam Kunjungan"
                    placeholder="HH:MM"
                    size="sm"
                    rightSection={<IconClock size={16} />}
                  />
                  <Select
                    label="Jenis Kunjungan"
                    placeholder="Pilih jenis kunjungan"
                    data={[
                      'Kunjungan Nifas 1 (6-8 jam post partum)',
                      'Kunjungan Nifas 2 (6 hari post partum)',
                      'Kunjungan Nifas 3 (2 minggu post partum)',
                      'Kunjungan Nifas 4 (6 minggu post partum)',
                      'Kontrol Rutin',
                    ]}
                    size="sm"
                  />
                </Group>

                <Textarea
                  label="Keluhan Ibu"
                  placeholder="Keluhan yang dirasakan ibu..."
                  minRows={3}
                  size="sm"
                />

                <Textarea
                  label="Keluhan Bayi"
                  placeholder="Keluhan pada bayi (jika ada)..."
                  minRows={3}
                  size="sm"
                />
              </Stack>
            </Paper>
          </Collapse>
        </Box>

        {/* Pemeriksaan Ibu */}
        <Box>
          <Title order={5} mb="md" fw={700}>
            Pemeriksaan Ibu
          </Title>

          <Card withBorder radius="md" p="lg">
            <Stack gap="md">
              <Group grow>
                <TextInput
                  label="Tekanan Darah (mmHg)"
                  placeholder="120/80"
                  size="sm"
                />
                <TextInput
                  label="Suhu Tubuh (°C)"
                  placeholder="36.5"
                  size="sm"
                />
              </Group>

              <Group grow>
                <TextInput
                  label="Nadi (x/menit)"
                  placeholder="80"
                  size="sm"
                />
                <TextInput
                  label="Pernapasan (x/menit)"
                  placeholder="20"
                  size="sm"
                />
              </Group>

              <Select
                label="Kondisi Payudara"
                placeholder="Pilih kondisi"
                data={[
                  'Normal',
                  'Bengkak',
                  'Mastitis',
                  'Puting Lecet',
                  'Lainnya',
                ]}
                size="sm"
              />

              <Select
                label="Produksi ASI"
                placeholder="Pilih kondisi"
                data={[
                  'Lancar',
                  'Kurang Lancar',
                  'Tidak Keluar',
                  'Lainnya',
                ]}
                size="sm"
              />

              <Select
                label="Involusi Uterus"
                placeholder="Pilih kondisi"
                data={[
                  'Normal (sesuai hari nifas)',
                  'Subinvolusi',
                  'Lainnya',
                ]}
                size="sm"
              />

              <Select
                label="Lochea"
                placeholder="Pilih jenis lochea"
                data={[
                  'Lochea Rubra (merah, 1-3 hari)',
                  'Lochea Sanguinolenta (merah kecoklatan, 3-7 hari)',
                  'Lochea Serosa (kuning kecoklatan, 7-14 hari)',
                  'Lochea Alba (putih, > 14 hari)',
                  'Berbau / Abnormal',
                ]}
                size="sm"
              />

              <Select
                label="Kondisi Perineum"
                placeholder="Pilih kondisi"
                data={[
                  'Baik / Sembuh',
                  'Jahitan Utuh',
                  'Tanda Infeksi',
                  'Jahitan Terbuka',
                  'Lainnya',
                ]}
                size="sm"
              />

              <Textarea
                label="Catatan Pemeriksaan Ibu"
                placeholder="Catatan tambahan pemeriksaan ibu..."
                minRows={3}
                size="sm"
              />
            </Stack>
          </Card>
        </Box>

        {/* Pemeriksaan Bayi */}
        <Box>
          <Title order={5} mb="md" fw={700}>
            Pemeriksaan Bayi
          </Title>

          <Card withBorder radius="md" p="lg">
            <Stack gap="md">
              <Group grow>
                <TextInput
                  label="Berat Badan (gram)"
                  placeholder="0000"
                  size="sm"
                />
                <TextInput
                  label="Panjang Badan (cm)"
                  placeholder="00"
                  size="sm"
                />
              </Group>

              <Group grow>
                <TextInput
                  label="Lingkar Kepala (cm)"
                  placeholder="00"
                  size="sm"
                />
                <TextInput
                  label="Suhu Tubuh (°C)"
                  placeholder="36.5"
                  size="sm"
                />
              </Group>

              <Select
                label="Kondisi Tali Pusat"
                placeholder="Pilih kondisi"
                data={[
                  'Kering',
                  'Basah',
                  'Puput',
                  'Tanda Infeksi',
                  'Berdarah',
                ]}
                size="sm"
              />

              <Select
                label="Warna Kulit"
                placeholder="Pilih kondisi"
                data={[
                  'Normal / Pink',
                  'Kuning (Ikterus)',
                  'Pucat',
                  'Kebiruan (Sianosis)',
                ]}
                size="sm"
              />

              <Select
                label="Pola Menyusu"
                placeholder="Pilih kondisi"
                data={[
                  'Baik (On demand)',
                  'Kurang Aktif',
                  'Tidak Mau Menyusu',
                  'Kesulitan Menyusu',
                ]}
                size="sm"
              />

              <Select
                label="Eliminasi (BAK)"
                placeholder="Pilih frekuensi"
                data={[
                  'Normal (> 6x/hari)',
                  'Kurang (< 6x/hari)',
                  'Jarang',
                ]}
                size="sm"
              />

              <Select
                label="Eliminasi (BAB)"
                placeholder="Pilih kondisi"
                data={[
                  'Normal',
                  'Diare',
                  'Konstipasi',
                  'Belum BAB',
                ]}
                size="sm"
              />

              <Textarea
                label="Catatan Pemeriksaan Bayi"
                placeholder="Catatan tambahan pemeriksaan bayi..."
                minRows={3}
                size="sm"
              />
            </Stack>
          </Card>
        </Box>

        {/* Episode Perawatan */}
        <Box>
          <Box
            onClick={() => setEpisodeExpanded(!episodeExpanded)}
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
                Episode Perawatan
              </Text>
              {episodeExpanded ? (
                <IconChevronDown size={16} />
              ) : (
                <IconChevronRight size={16} />
              )}
            </Group>
          </Box>

          <Collapse in={episodeExpanded}>
            <Paper withBorder radius="md" p="lg" mt="md">
              <Stack gap="md">
                {episodes.length === 0 ? (
                  <Box ta="center" py="xl">
                    <Text c="dimmed" size="sm">
                      Belum ada episode. Klik tombol "Tambah Episode" untuk menambah.
                    </Text>
                  </Box>
                ) : (
                  episodes.map((episode) => (
                    <Card key={episode.id} withBorder radius="md" p="md">
                      <Stack gap="md">
                        <Group justify="space-between">
                          <Title order={6} c="#02626b">
                            Episode {episode.episodeNumber}
                          </Title>
                          <ActionIcon
                            color="red"
                            variant="subtle"
                            onClick={() => removeEpisode(episode.id)}
                          >
                            <IconTrash size={18} />
                          </ActionIcon>
                        </Group>

                        <TextInput
                          label="Jenis Episode Perawatan"
                          placeholder="Nama episode"
                          size="sm"
                        />

                        <TextInput
                          label="Tanggal Perawatan"
                          placeholder="DD/MM/YYYY"
                          size="sm"
                          rightSection={<IconCalendar size={16} />}
                        />

                        <Textarea
                          label="Tindakan / Intervensi"
                          placeholder="Deskripsi tindakan yang diberikan..."
                          minRows={3}
                          size="sm"
                        />

                        <Group grow>
                          <TextInput
                            label="Waktu Mulai"
                            placeholder="HH:MM"
                            size="sm"
                            rightSection={<IconClock size={16} />}
                          />
                          <TextInput
                            label="Waktu Selesai"
                            placeholder="HH:MM"
                            size="sm"
                            rightSection={<IconClock size={16} />}
                          />
                        </Group>

                        <Textarea
                          label="Hasil / Respon"
                          placeholder="Hasil dari tindakan yang diberikan..."
                          minRows={2}
                          size="sm"
                        />
                      </Stack>
                    </Card>
                  ))
                )}

                <Button
                  variant="outline"
                  color="#02626b"
                  size="sm"
                  radius="md"
                  leftSection={<IconPlus size={16} />}
                  onClick={addEpisode}
                >
                  Tambah Episode
                </Button>
              </Stack>
            </Paper>
          </Collapse>
        </Box>

        {/* Edukasi dan Konseling */}
        <Box>
          <Title order={5} mb="md" fw={700}>
            Edukasi dan Konseling
          </Title>

          <Card withBorder radius="md" p="lg">
            <Stack gap="md">
              <Textarea
                label="Topik Edukasi"
                placeholder="Topik edukasi yang diberikan (KB, Perawatan Bayi, ASI Eksklusif, dll)..."
                minRows={3}
                size="sm"
              />

              <Textarea
                label="Rencana Kunjungan Berikutnya"
                placeholder="Rencana untuk kunjungan selanjutnya..."
                minRows={2}
                size="sm"
              />
            </Stack>
          </Card>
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