'use client';

// import { useState } from 'react';
import {
  Box,
  Button,
  Card,
  Group,
  Select,
  Stack,
  Text,
  Textarea,
  Title,
} from '@mantine/core';

interface LainnyaProps {
  queueNumber: string;
}

export default function Lainnya({ queueNumber: _queueNumber }: LainnyaProps) {
  return (
    <Box>
      <Stack gap="xl">
        {/* Status Psikologi */}
        <div>
          <Title order={5} mb="sm" fw={700}>
            Status Psikologi
          </Title>
          <Select
            placeholder="Pilih status psikologi"
            data={['Normal', 'Cemas', 'Depresi', 'Stress', 'Lainnya']}
            size="md"
          />
        </div>

        {/* Status Ekonomi */}
        <div>
          <Title order={5} mb="sm" fw={700}>
            Status Ekonomi
          </Title>
          <Textarea
            placeholder="Deskripsi status ekonomi pasien..."
            minRows={3}
            autosize
          />
          <Text size="xs" c="dimmed" ta="right" mt={4}>
            0/300
          </Text>
        </div>

        {/* Status Spiritual */}
        <div>
          <Title order={5} mb="sm" fw={700}>
            Status Spiritual
          </Title>
          <Textarea
            placeholder="Deskripsi status spiritual pasien..."
            minRows={3}
            autosize
          />
          <Text size="xs" c="dimmed" ta="right" mt={4}>
            0/300
          </Text>
        </div>

        {/* Status Sosial */}
        <div>
          <Title order={5} mb="sm" fw={700}>
            Status Sosial
          </Title>
          <Textarea
            placeholder="Deskripsi status sosial pasien (hubungan keluarga, pekerjaan, dll)..."
            minRows={3}
            autosize
          />
          <Text size="xs" c="dimmed" ta="right" mt={4}>
            0/300
          </Text>
        </div>

        {/* Kebiasaan Pasien */}
        <div>
          <Title order={5} mb="lg" fw={700}>
            Kebiasaan Pasien
          </Title>
          
          <Stack gap="md">
            {/* Merokok */}
            <Card withBorder radius="md" p="md">
              <Stack gap="sm">
                <Text fw={600} size="sm">
                  Merokok
                </Text>
                <Group gap="md">
                  <Button variant="outline" color="#02626b" size="sm" radius="md">
                    Ya
                  </Button>
                  <Button variant="outline" color="gray" size="sm" radius="md">
                    Tidak
                  </Button>
                </Group>
                <Textarea
                  placeholder="Jika ya, sebutkan frekuensi (batang/hari)..."
                  minRows={2}
                  size="sm"
                />
              </Stack>
            </Card>

            {/* Alkohol */}
            <Card withBorder radius="md" p="md">
              <Stack gap="sm">
                <Text fw={600} size="sm">
                  Konsumsi Alkohol
                </Text>
                <Group gap="md">
                  <Button variant="outline" color="#02626b" size="sm" radius="md">
                    Ya
                  </Button>
                  <Button variant="outline" color="gray" size="sm" radius="md">
                    Tidak
                  </Button>
                </Group>
                <Textarea
                  placeholder="Jika ya, sebutkan frekuensi..."
                  minRows={2}
                  size="sm"
                />
              </Stack>
            </Card>

            {/* Olahraga */}
            <Card withBorder radius="md" p="md">
              <Stack gap="sm">
                <Text fw={600} size="sm">
                  Aktivitas Olahraga
                </Text>
                <Group gap="md">
                  <Button variant="outline" color="#02626b" size="sm" radius="md">
                    Rutin
                  </Button>
                  <Button variant="outline" color="gray" size="sm" radius="md">
                    Kadang-kadang
                  </Button>
                  <Button variant="outline" color="gray" size="sm" radius="md">
                    Tidak Pernah
                  </Button>
                </Group>
                <Textarea
                  placeholder="Jenis olahraga dan frekuensi..."
                  minRows={2}
                  size="sm"
                />
              </Stack>
            </Card>

            {/* Pola Makan */}
            <Card withBorder radius="md" p="md">
              <Stack gap="sm">
                <Text fw={600} size="sm">
                  Pola Makan
                </Text>
                <Select
                  placeholder="Pilih pola makan"
                  data={[
                    'Teratur (3x sehari)',
                    'Tidak teratur',
                    'Diet khusus',
                    'Vegetarian',
                    'Lainnya',
                  ]}
                  size="sm"
                />
                <Textarea
                  placeholder="Keterangan tambahan mengenai pola makan..."
                  minRows={2}
                  size="sm"
                />
              </Stack>
            </Card>

            {/* Pola Tidur */}
            <Card withBorder radius="md" p="md">
              <Stack gap="sm">
                <Text fw={600} size="sm">
                  Pola Tidur
                </Text>
                <Select
                  placeholder="Pilih kualitas tidur"
                  data={[
                    'Baik (7-8 jam/hari)',
                    'Kurang (< 6 jam/hari)',
                    'Insomnia',
                    'Gangguan tidur lainnya',
                  ]}
                  size="sm"
                />
                <Textarea
                  placeholder="Keterangan tambahan mengenai pola tidur..."
                  minRows={2}
                  size="sm"
                />
              </Stack>
            </Card>
          </Stack>
        </div>

        {/* Riwayat Keluarga */}
        <div>
          <Title order={5} mb="sm" fw={700}>
            Riwayat Penyakit Keluarga
          </Title>
          <Textarea
            placeholder="Deskripsi riwayat penyakit dalam keluarga (diabetes, hipertensi, kanker, dll)..."
            minRows={4}
            autosize
          />
          <Text size="xs" c="dimmed" ta="right" mt={4}>
            0/500
          </Text>
        </div>

        {/* Catatan Tambahan */}
        <div>
          <Title order={5} mb="sm" fw={700}>
            Catatan Tambahan
          </Title>
          <Textarea
            placeholder="Catatan lain yang diperlukan..."
            minRows={4}
            autosize
          />
          <Text size="xs" c="dimmed" ta="right" mt={4}>
            0/500
          </Text>
        </div>
      </Stack>
    </Box>
  );
}