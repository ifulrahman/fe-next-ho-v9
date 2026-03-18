'use client';

import { useState } from 'react';
import {
  Box,
  Button,
  Card,
  Collapse,
  Group,
  Paper,
  Stack,
  Text,
  TextInput,
  Textarea,
  Title,
  Select,
  ActionIcon,
} from '@mantine/core';
import {
  IconChevronDown,
  IconChevronRight,
  IconPlus,
  IconTrash,
  IconCalendar,
  IconClock,
} from '@tabler/icons-react';

interface ANCProps {
  queueNumber: string;
}

export default function ANC({ queueNumber: _queueNumber }: ANCProps) {
  // State untuk collapsible sections
  const [skriningExpanded, setSkriningExpanded] = useState(true);
  const [dataKehamilanExpanded, setDataKehamilanExpanded] = useState(true);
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
        {/* Skrining Kontra Indikasi terhadap Vaksin */}
        <Box>
          <Box
            onClick={() => setSkriningExpanded(!skriningExpanded)}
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
                Skrining Kontra Indikasi terhadap Vaksin
              </Text>
              {skriningExpanded ? (
                <IconChevronDown size={16} />
              ) : (
                <IconChevronRight size={16} />
              )}
            </Group>
          </Box>

          <Collapse in={skriningExpanded}>
            <Paper withBorder radius="md" p="lg" mt="md">
              <Stack gap="lg">
                {/* Pertanyaan 1 */}
                <Box>
                  <Text size="sm" mb="sm">
                    Apakah Anda sakit hari ini?
                  </Text>
                  <Group gap="md">
                    <Button
                      variant="outline"
                      color="#02626b"
                      size="sm"
                      radius="md"
                    >
                      Ya / Tidak / Tidak Tahu
                    </Button>
                  </Group>
                </Box>

                {/* Pertanyaan 2 */}
                <Box>
                  <Text size="sm" mb="sm">
                    Apakah Anda alergi terhadap obat, makanan, komponen vaksin,
                    atau lateks?
                  </Text>
                  <Group gap="md">
                    <Button
                      variant="outline"
                      color="#02626b"
                      size="sm"
                      radius="md"
                    >
                      Ya / Tidak / Tidak Tahu
                    </Button>
                  </Group>
                </Box>

                {/* Pertanyaan 3 */}
                <Box>
                  <Text size="sm" mb="sm">
                    Pernahkah Anda mengalami reaksi yang serius setelah mendapatkan
                    vaksinasi?
                  </Text>
                  <Group gap="md">
                    <Button
                      variant="outline"
                      color="#02626b"
                      size="sm"
                      radius="md"
                    >
                      Ya / Tidak / Tidak Tahu
                    </Button>
                  </Group>
                </Box>

                {/* Pertanyaan 4 */}
                <Box>
                  <Text size="sm" mb="sm">
                    Apakah Anda menderita penyakit jantung, paru-paru, asma, ginjal,
                    diabetes mellitus, anemia, atau gangguan darah?
                  </Text>
                  <Group gap="md">
                    <Button
                      variant="outline"
                      color="#02626b"
                      size="sm"
                      radius="md"
                    >
                      Ya / Tidak / Tidak Tahu
                    </Button>
                  </Group>
                </Box>

                {/* Pertanyaan 5 */}
                <Box>
                  <Text size="sm" mb="sm">
                    Apakah Anda menderita penyakit kanker, leukemia, HIV / AIDS,
                    atau masalah sistem kekebalan tubuh lainnya?
                  </Text>
                  <Group gap="md">
                    <Button
                      variant="outline"
                      color="#02626b"
                      size="sm"
                      radius="md"
                    >
                      Ya / Tidak / Tidak Tahu
                    </Button>
                  </Group>
                </Box>

                {/* Pertanyaan 6 */}
                <Box>
                  <Text size="sm" mb="sm">
                    Dalam 3 bulan terakhir, apakah Anda mengonsumsi obat yang
                    melemahkan sistem kekebalan tubuh, seperti kortison, prednison,
                    steroid lainnya, atau obat-obatan antikanker atau Anda
                    menjalani perawatan radiasi?
                  </Text>
                  <Group gap="md">
                    <Button
                      variant="outline"
                      color="#02626b"
                      size="sm"
                      radius="md"
                    >
                      Ya / Tidak / Tidak Tahu
                    </Button>
                  </Group>
                </Box>

                {/* Pertanyaan 7 */}
                <Box>
                  <Text size="sm" mb="sm">
                    Apakah Anda pernah kejang, masalah pada otak, atau masalah sistem
                    saraf lainnya?
                  </Text>
                  <Group gap="md">
                    <Button
                      variant="outline"
                      color="#02626b"
                      size="sm"
                      radius="md"
                    >
                      Ya / Tidak / Tidak Tahu
                    </Button>
                  </Group>
                </Box>

                {/* Pertanyaan 8 */}
                <Box>
                  <Text size="sm" mb="sm">
                    Dalam satu tahun terakhir, apakah Anda mendapat transfusi darah
                    atau produk darah atau diberi obat kekebalan tubuh (Gammaglobulin,
                    atau obat anti virus)?
                  </Text>
                  <Group gap="md">
                    <Button
                      variant="outline"
                      color="#02626b"
                      size="sm"
                      radius="md"
                    >
                      Ya / Tidak / Tidak Tahu
                    </Button>
                  </Group>
                </Box>

                {/* Pertanyaan 9 */}
                <Box>
                  <Text size="sm" mb="sm">
                    Untuk wanita: Apakah Anda sedang hamil atau mungkin Anda dapat
                    hamil bulan depan?
                  </Text>
                  <Group gap="md">
                    <Button
                      variant="outline"
                      color="#02626b"
                      size="sm"
                      radius="md"
                    >
                      Ya / Tidak / Tidak Tahu
                    </Button>
                  </Group>
                </Box>

                {/* Pertanyaan 10 */}
                <Box>
                  <Text size="sm" mb="sm">
                    Apakah Anda mendapatkan vaksinasi dalam 4 minggu terakhir?
                  </Text>
                  <Group gap="md">
                    <Button
                      variant="outline"
                      color="#02626b"
                      size="sm"
                      radius="md"
                    >
                      Ya / Tidak / Tidak Tahu
                    </Button>
                  </Group>
                </Box>
              </Stack>
            </Paper>
          </Collapse>
        </Box>

        {/* Data Kehamilan */}
        <Box>
          <Box
            onClick={() => setDataKehamilanExpanded(!dataKehamilanExpanded)}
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
                Data Kehamilan
              </Text>
              {dataKehamilanExpanded ? (
                <IconChevronDown size={16} />
              ) : (
                <IconChevronRight size={16} />
              )}
            </Group>
          </Box>

          <Collapse in={dataKehamilanExpanded}>
            <Paper withBorder radius="md" p="lg" mt="md">
              <Stack gap="md">
                <Group grow>
                  <TextInput
                    label="Usia Kehamilan"
                    placeholder="Usia kehamilan"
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
              </Stack>
            </Paper>
          </Collapse>
        </Box>

        {/* Episode Kehamilan */}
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
                Episode Kehamilan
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
                          label="Jenis Episode Kehamilan"
                          placeholder="Nama episode"
                          size="sm"
                        />

                        <TextInput
                          label="Tanggal Pemeriksaan"
                          placeholder="DD/MM/YYYY"
                          size="sm"
                          rightSection={<IconCalendar size={16} />}
                        />

                        <Textarea
                          label="Hasil Pemeriksaan"
                          placeholder="Masukkan hasil pemeriksaan..."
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