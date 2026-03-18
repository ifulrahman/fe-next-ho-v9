// tabs/AssessmentAwal.tsx
'use client';

import { useState } from 'react';
import {
  Box,
  // Button,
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
} from '@tabler/icons-react';

interface AssessmentAwalProps {
  queueNumber: string;
}

export default function AssessmentAwal({ queueNumber: _queueNumber }: AssessmentAwalProps) {
  // State untuk collapsible sections
  const [alergiExpanded, setAlergiExpanded] = useState(false);
  const [riwayatPribadiExpanded, setRiwayatPribadiExpanded] = useState(false);
  const [riwayatKeluargaExpanded, setRiwayatKeluargaExpanded] = useState(false);

  return (
    <Box>
      <Stack gap="xl">
        {/* Anamnesis Section */}
        <div>
          <Title order={5} mb="lg" fw={700}>
            Anamnesis
          </Title>
          <Stack gap="md">
            {/* Alergi Pasien - Collapsible */}
            <Box>
              <Box
                onClick={() => setAlergiExpanded(!alergiExpanded)}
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
                    Alergi Pasien
                  </Text>
                  {alergiExpanded ? (
                    <IconChevronDown size={16} />
                  ) : (
                    <IconChevronRight size={16} />
                  )}
                </Group>
              </Box>

              <Collapse in={alergiExpanded}>
                <Paper withBorder radius="md" p="lg" mt="md">
                  <Textarea
                    placeholder="Masukkan informasi alergi pasien..."
                    minRows={3}
                    autosize
                  />
                  <Text size="xs" c="dimmed" ta="right" mt={4}>
                    0/500
                  </Text>
                </Paper>
              </Collapse>
            </Box>

            {/* Riwayat Penyakit Pribadi - Collapsible */}
            <Box>
              <Box
                onClick={() => setRiwayatPribadiExpanded(!riwayatPribadiExpanded)}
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
                    Riwayat Penyakit Pribadi
                  </Text>
                  {riwayatPribadiExpanded ? (
                    <IconChevronDown size={16} />
                  ) : (
                    <IconChevronRight size={16} />
                  )}
                </Group>
              </Box>

              <Collapse in={riwayatPribadiExpanded}>
                <Paper withBorder radius="md" p="lg" mt="md">
                  <Textarea
                    placeholder="Masukkan riwayat penyakit pribadi..."
                    minRows={3}
                    autosize
                  />
                  <Text size="xs" c="dimmed" ta="right" mt={4}>
                    0/500
                  </Text>
                </Paper>
              </Collapse>
            </Box>

            {/* Riwayat Penyakit Keluarga - Collapsible */}
            <Box>
              <Box
                onClick={() =>
                  setRiwayatKeluargaExpanded(!riwayatKeluargaExpanded)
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
                    Riwayat Penyakit Keluarga
                  </Text>
                  {riwayatKeluargaExpanded ? (
                    <IconChevronDown size={16} />
                  ) : (
                    <IconChevronRight size={16} />
                  )}
                </Group>
              </Box>

              <Collapse in={riwayatKeluargaExpanded}>
                <Paper withBorder radius="md" p="lg" mt="md">
                  <Textarea
                    placeholder="Masukkan riwayat penyakit keluarga..."
                    minRows={3}
                    autosize
                  />
                  <Text size="xs" c="dimmed" ta="right" mt={4}>
                    0/500
                  </Text>
                </Paper>
              </Collapse>
            </Box>

            {/* Questions in 4 columns Grid */}
            <Box mt="lg">
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(4, 1fr)',
                  gap: '24px',
                  marginBottom: '24px',
                }}
              >
                {/* Column 1 */}
                <Stack gap="lg">
                  <div>
                    <Text size="sm" c="dimmed" mb="xs">
                      Pasien pernah mengonsumsi alkohol 1 minggu terakhir
                    </Text>
                    <Group gap="md">
                      <Group gap="xs">
                        <input type="radio" name="alkohol" id="alkohol-ya" />
                        <label
                          htmlFor="alkohol-ya"
                          style={{ fontSize: '14px', cursor: 'pointer' }}
                        >
                          Ya
                        </label>
                      </Group>
                      <Group gap="xs">
                        <input
                          type="radio"
                          name="alkohol"
                          id="alkohol-tidak"
                          defaultChecked
                        />
                        <label
                          htmlFor="alkohol-tidak"
                          style={{ fontSize: '14px', cursor: 'pointer' }}
                        >
                          Tidak
                        </label>
                      </Group>
                    </Group>
                  </div>

                  <div>
                    <Text size="sm" c="dimmed" mb="xs">
                      Pasien pernah dioperasi dalam 6 bulan terakhir
                    </Text>
                    <Group gap="md">
                      <Group gap="xs">
                        <input type="radio" name="operasi" id="operasi-ya" />
                        <label
                          htmlFor="operasi-ya"
                          style={{ fontSize: '14px', cursor: 'pointer' }}
                        >
                          Ya
                        </label>
                      </Group>
                      <Group gap="xs">
                        <input
                          type="radio"
                          name="operasi"
                          id="operasi-tidak"
                          defaultChecked
                        />
                        <label
                          htmlFor="operasi-tidak"
                          style={{ fontSize: '14px', cursor: 'pointer' }}
                        >
                          Tidak
                        </label>
                      </Group>
                    </Group>
                  </div>
                </Stack>

                {/* Column 2 */}
                <Stack gap="lg">
                  <div>
                    <Text size="sm" c="dimmed" mb="xs">
                      Pasien sedang batuk
                    </Text>
                    <Group gap="md">
                      <Group gap="xs">
                        <input type="radio" name="batuk" id="batuk-ya" />
                        <label
                          htmlFor="batuk-ya"
                          style={{ fontSize: '14px', cursor: 'pointer' }}
                        >
                          Ya
                        </label>
                      </Group>
                      <Group gap="xs">
                        <input
                          type="radio"
                          name="batuk"
                          id="batuk-tidak"
                          defaultChecked
                        />
                        <label
                          htmlFor="batuk-tidak"
                          style={{ fontSize: '14px', cursor: 'pointer' }}
                        >
                          Tidak
                        </label>
                      </Group>
                    </Group>
                  </div>

                  <div>
                    <Text size="sm" c="dimmed" mb="xs">
                      Pasien sedang pilek
                    </Text>
                    <Group gap="md">
                      <Group gap="xs">
                        <input type="radio" name="pilek" id="pilek-ya" />
                        <label
                          htmlFor="pilek-ya"
                          style={{ fontSize: '14px', cursor: 'pointer' }}
                        >
                          Ya
                        </label>
                      </Group>
                      <Group gap="xs">
                        <input
                          type="radio"
                          name="pilek"
                          id="pilek-tidak"
                          defaultChecked
                        />
                        <label
                          htmlFor="pilek-tidak"
                          style={{ fontSize: '14px', cursor: 'pointer' }}
                        >
                          Tidak
                        </label>
                      </Group>
                    </Group>
                  </div>
                </Stack>

                {/* Column 3 */}
                <Stack gap="lg">
                  <div>
                    <Text size="sm" c="dimmed" mb="xs">
                      Pasien muntah-muntah
                    </Text>
                    <Group gap="md">
                      <Group gap="xs">
                        <input type="radio" name="muntah" id="muntah-ya" />
                        <label
                          htmlFor="muntah-ya"
                          style={{ fontSize: '14px', cursor: 'pointer' }}
                        >
                          Ya
                        </label>
                      </Group>
                      <Group gap="xs">
                        <input
                          type="radio"
                          name="muntah"
                          id="muntah-tidak"
                          defaultChecked
                        />
                        <label
                          htmlFor="muntah-tidak"
                          style={{ fontSize: '14px', cursor: 'pointer' }}
                        >
                          Tidak
                        </label>
                      </Group>
                    </Group>
                  </div>

                  <div>
                    <Text size="sm" c="dimmed" mb="xs">
                      Pasien buta warna
                    </Text>
                    <Group gap="md">
                      <Group gap="xs">
                        <input
                          type="radio"
                          name="butawarna"
                          id="butawarna-ya"
                        />
                        <label
                          htmlFor="butawarna-ya"
                          style={{ fontSize: '14px', cursor: 'pointer' }}
                        >
                          Ya
                        </label>
                      </Group>
                      <Group gap="xs">
                        <input
                          type="radio"
                          name="butawarna"
                          id="butawarna-tidak"
                          defaultChecked
                        />
                        <label
                          htmlFor="butawarna-tidak"
                          style={{ fontSize: '14px', cursor: 'pointer' }}
                        >
                          Tidak
                        </label>
                      </Group>
                    </Group>
                  </div>
                </Stack>

                {/* Column 4 */}
                <Stack gap="lg">
                  <div>
                    <Text size="sm" c="dimmed" mb="xs">
                      Pasien menderita rabun
                    </Text>
                    <Group gap="md">
                      <Group gap="xs">
                        <input type="radio" name="rabun" id="rabun-ya" />
                        <label
                          htmlFor="rabun-ya"
                          style={{ fontSize: '14px', cursor: 'pointer' }}
                        >
                          Ya
                        </label>
                      </Group>
                      <Group gap="xs">
                        <input
                          type="radio"
                          name="rabun"
                          id="rabun-tidak"
                          defaultChecked
                        />
                        <label
                          htmlFor="rabun-tidak"
                          style={{ fontSize: '14px', cursor: 'pointer' }}
                        >
                          Tidak
                        </label>
                      </Group>
                    </Group>
                  </div>
                </Stack>
              </div>
            </Box>
          </Stack>
        </div>

        {/* Cek Vital Section */}
        <div>
          <Title order={5} mb="lg" fw={700}>
            Cek Vital
          </Title>

          {/* Grid 4 columns untuk form inputs */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: '20px',
              marginBottom: '24px',
            }}
          >
            {/* Kesadaran */}
            <Card withBorder radius="md" p="md">
              <Stack gap="sm">
                <Text fw={600} size="sm">
                  Kesadaran
                </Text>
                <Select
                  placeholder="Tingkat Kesadaran Pasien"
                  data={[
                    'Composmentis',
                    'Apatis',
                    'Somnolen',
                    'Sopor',
                    'Koma',
                  ]}
                  size="sm"
                />
              </Stack>
            </Card>

            {/* Indeks Massa Tubuh (IMT) */}
            <Card withBorder radius="md" p="md">
              <Stack gap="sm">
                <Text fw={600} size="sm">
                  Indeks Massa Tubuh (IMT)
                </Text>
                <TextInput placeholder="Height (cm)" size="sm" />
                <TextInput placeholder="Weight (kg)" size="sm" />
              </Stack>
            </Card>

            {/* Suhu Tubuh */}
            <Card withBorder radius="md" p="md">
              <Stack gap="sm">
                <Text fw={600} size="sm">
                  Suhu Tubuh
                </Text>
                <Select
                  placeholder="Jenis"
                  data={[
                    'Suhu Oral',
                    'Suhu Rektal',
                    'Suhu Axilla',
                    'Suhu Timpani',
                  ]}
                  size="sm"
                />
                <Group gap="xs" grow>
                  <TextInput placeholder="Satuan" defaultValue="°C" size="sm" />
                </Group>
              </Stack>
            </Card>

            {/* Tekanan Darah Systolic */}
            <Card withBorder radius="md" p="md">
              <Stack gap="sm">
                <Text fw={600} size="sm">
                  Tekanan Darah Systolic
                </Text>
                <TextInput placeholder="Nilai Uji" size="sm" />
                <Text size="xs" c="dimmed">
                  Satuan
                  <br />
                  millimeter of mercury
                </Text>
              </Stack>
            </Card>

            {/* Tekanan Darah Diastolic */}
            <Card withBorder radius="md" p="md">
              <Stack gap="sm">
                <Text fw={600} size="sm">
                  Tekanan Darah Diastolic
                </Text>
                <TextInput placeholder="Nilai Uji" size="sm" />
                <Text size="xs" c="dimmed">
                  Satuan
                  <br />
                  millimeter of mercury
                </Text>
              </Stack>
            </Card>

            {/* SpO2 */}
            <Card withBorder radius="md" p="md">
              <Stack gap="sm">
                <Text fw={600} size="sm">
                  SpO2
                </Text>
                <TextInput placeholder="Nilai Uji" size="sm" />
                <Text size="xs" c="dimmed">
                  Satuan
                  <br />
                  percent
                </Text>
              </Stack>
            </Card>

            {/* Laju Pernapasan */}
            <Card withBorder radius="md" p="md">
              <Stack gap="sm">
                <Text fw={600} size="sm">
                  Laju Pernapasan
                </Text>
                <TextInput placeholder="Nilai Uji" size="sm" />
                <Text size="xs" c="dimmed">
                  Satuan
                  <br />
                  breaths per minute
                </Text>
              </Stack>
            </Card>

            {/* Denyut Nadi */}
            <Card withBorder radius="md" p="md">
              <Stack gap="sm">
                <Text fw={600} size="sm">
                  Denyut Nadi
                </Text>
                <TextInput placeholder="Nilai Uji" size="sm" />
                <Text size="xs" c="dimmed">
                  Satuan
                  <br />
                  heart beats per minute
                </Text>
              </Stack>
            </Card>
          </div>

          {/* Lingkar Perut */}
          <Card
            withBorder
            radius="md"
            p="md"
            mb="md"
            style={{ maxWidth: '25%' }}
          >
            <Stack gap="sm">
              <Text fw={600} size="sm">
                Lingkar Perut
              </Text>
              <TextInput placeholder="Nilai Uji" size="sm" />
              <Text size="xs" c="dimmed">
                Satuan
                <br />
                centimeter
              </Text>
            </Stack>
          </Card>

          {/* Catatan Keluhan dan Observasi */}
          <Textarea
            label="Catatan Keluhan dan Observasi"
            placeholder=""
            minRows={4}
            autosize
            styles={{
              input: { fontSize: '14px' },
            }}
          />
          <Text size="xs" c="dimmed" ta="right" mt={4}>
            0/150
          </Text>
        </div>

        {/* Lainnya Section */}
        <div>
          <Title order={5} mb="lg" fw={700}>
            Lainnya
          </Title>
          <Stack gap="md">
            <Select
              placeholder="Status Psikologi"
              data={['Normal', 'Cemas', 'Depresi', 'Stress']}
              size="sm"
            />

            <Textarea
              placeholder="Status Ekonomi"
              minRows={2}
              autosize
              styles={{
                input: { fontSize: '14px' },
              }}
            />
            <Text size="xs" c="dimmed" ta="right" mt={-8}>
              0/150
            </Text>

            <Textarea
              placeholder="Status Spiritual"
              minRows={2}
              autosize
              styles={{
                input: { fontSize: '14px' },
              }}
            />
            <Text size="xs" c="dimmed" ta="right" mt={-8}>
              0/150
            </Text>
          </Stack>
        </div>
      </Stack>
    </Box>
  );
}