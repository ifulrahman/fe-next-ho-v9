// tabs/Konsultasi.tsx
'use client';

// import { useState } from 'react';
import {
  Box,
  Button,
  Card,
  Group,
  Stack,
  Text,
  Textarea,
  Title,
} from '@mantine/core';
import {
  // IconPhoto,
  // IconMicrophone,
} from '@tabler/icons-react';

interface KonsultasiProps {
  queueNumber: string;
}

export default function Konsultasi({ queueNumber: _queueNumber }: KonsultasiProps) {
  return (
    <Box>
      <Stack gap="xl">
        {/* Anamnesa Section */}
        <div>
          <Title order={5} mb="lg" fw={700}>
            Anamnesa
          </Title>
          
          <Stack gap="md">
            {/* Keluhan Pasien / Mata merah */}
            <Card withBorder radius="md" p="lg">
              <Stack gap="sm">
                <Group justify="space-between" align="center">
                  <Title order={6} fw={700} size="sm">
                    Keluhan Pasien
                  </Title>
                  <Text size="xs" c="dimmed">
                    Mata merah
                  </Text>
                </Group>
                
                <div>
                  <Text size="sm" fw={600} mb="xs">
                    Catatan
                  </Text>
                  <Text size="sm" c="dimmed">
                    Rasa
                  </Text>
                  <Group gap="xs" mt={4}>
                    <Text size="xs" c="dimmed">• Gatal</Text>
                    <Text size="xs" c="dimmed">• Panas</Text>
                    <Text size="xs" c="dimmed">• Perih</Text>
                  </Group>
                  
                  <Text size="sm" c="dimmed" mt="md">
                    Warna
                  </Text>
                  <Group gap="xs" mt={4}>
                    <Text size="xs" c="dimmed">• Merah</Text>
                  </Group>
                </div>

                <div>
                  <Text size="sm" fw={600} mb="xs">
                    Subjective (Keluhan)
                  </Text>
                  <Textarea
                    placeholder="Isi dengan keluhan pasien"
                    minRows={3}
                    size="sm"
                  />
                </div>
              </Stack>
            </Card>

            {/* Alergi Pasien */}
            <Card withBorder radius="md" p="lg">
              <Stack gap="sm">
                <Title order={6} fw={700} size="sm">
                  Alergi Pasien
                </Title>
                <Textarea
                  placeholder="Daftar alergi pasien..."
                  minRows={2}
                  size="sm"
                  defaultValue="135,90 p. Asma tidak spesifik. "
                />
              </Stack>
            </Card>

            {/* Riwayat Penyakit Pribadi */}
            <Card withBorder radius="md" p="lg">
              <Stack gap="sm">
                <Title order={6} fw={700} size="sm">
                  Riwayat Penyakit Pribadi
                </Title>
                <Textarea
                  placeholder="Daftar riwayat penyakit..."
                  minRows={2}
                  size="sm"
                />
              </Stack>
            </Card>

            {/* Riwayat Pengobatan */}
            <Card withBorder radius="md" p="lg">
              <Stack gap="sm">
                <Title order={6} fw={700} size="sm">
                  Riwayat Pengobatan
                </Title>
                <Textarea
                  placeholder="Daftar riwayat pengobatan..."
                  minRows={2}
                  size="sm"
                />
              </Stack>
            </Card>

            {/* Status Kehamilan */}
            <Card withBorder radius="md" p="lg">
              <Stack gap="sm">
                <Title order={6} fw={700} size="sm">
                  Status Kehamilan
                </Title>
                <Group gap="md">
                  <Button
                    variant="outline"
                    color="#02626b"
                    size="sm"
                    radius="md"
                  >
                    Sedang Hamil
                  </Button>
                  <Button
                    variant="outline"
                    color="gray"
                    size="sm"
                    radius="md"
                  >
                    Tidak Hamil
                  </Button>
                </Group>
              </Stack>
            </Card>
          </Stack>
        </div>

        {/* Skrining Kontra Indikasi terhadap Vaksin */}
        <div>
          <Title order={5} mb="lg" fw={700}>
            Skrining Kontra Indikasi terhadap Vaksin
          </Title>
          
          <Card withBorder radius="md" p="lg">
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
                    Tidak
                  </Button>
                </Group>
              </Box>

              {/* Pertanyaan 2 */}
              <Box>
                <Text size="sm" mb="sm">
                  Apakah Anda alergi terhadap obat, makanan, komponen vaksin, atau lateks?
                </Text>
                <Group gap="md">
                  <Button
                    variant="outline"
                    color="#02626b"
                    size="sm"
                    radius="md"
                  >
                    Tidak
                  </Button>
                </Group>
              </Box>

              {/* Pertanyaan 3 */}
              <Box>
                <Text size="sm" mb="sm">
                  Pernahkah Anda mengalami reaksi yang serius setelah mendapatkan vaksinasi?
                </Text>
                <Group gap="md">
                  <Button
                    variant="outline"
                    color="#02626b"
                    size="sm"
                    radius="md"
                  >
                    Tidak
                  </Button>
                </Group>
              </Box>

              {/* Pertanyaan 4 */}
              <Box>
                <Text size="sm" mb="sm">
                  Apakah Anda menderita penyakit jantung, paru-paru, asma, ginjal, diabetes mellitus, anemia, atau gangguan darah?
                </Text>
                <Group gap="md">
                  <Button
                    variant="outline"
                    color="#02626b"
                    size="sm"
                    radius="md"
                  >
                    Tidak
                  </Button>
                </Group>
              </Box>

              {/* Pertanyaan 5 */}
              <Box>
                <Text size="sm" mb="sm">
                  Apakah Anda menderita penyakit kanker, leukemia, HIV / AIDS, atau masalah sistem kekebalan tubuh lainnya?
                </Text>
                <Group gap="md">
                  <Button
                    variant="outline"
                    color="#02626b"
                    size="sm"
                    radius="md"
                  >
                    Tidak
                  </Button>
                </Group>
              </Box>

              {/* Pertanyaan 6 */}
              <Box>
                <Text size="sm" mb="sm">
                  Dalam 3 bulan terakhir, apakah Anda mengonsumsi obat yang melemahkan sistem kekebalan tubuh, seperti kortison, prednison, steroid lainnya, atau obat-obatan antikanker atau Anda menjalani perawatan radiasi?
                </Text>
                <Group gap="md">
                  <Button
                    variant="outline"
                    color="#02626b"
                    size="sm"
                    radius="md"
                  >
                    Tidak
                  </Button>
                </Group>
              </Box>

              {/* Pertanyaan 7 */}
              <Box>
                <Text size="sm" mb="sm">
                  Apakah Anda pernah kejang, masalah pada otak, atau masalah sistem saraf lainnya?
                </Text>
                <Group gap="md">
                  <Button
                    variant="outline"
                    color="#02626b"
                    size="sm"
                    radius="md"
                  >
                    Tidak
                  </Button>
                </Group>
              </Box>

              {/* Pertanyaan 8 */}
              <Box>
                <Text size="sm" mb="sm">
                  Dalam satu tahun terakhir, apakah Anda mendapat transfusi darah atau produk darah atau diberi obat kekebalan tubuh (Gammaglobulin, atau obat anti virus)?
                </Text>
                <Group gap="md">
                  <Button
                    variant="outline"
                    color="#02626b"
                    size="sm"
                    radius="md"
                  >
                    Tidak
                  </Button>
                </Group>
              </Box>

              {/* Pertanyaan 9 */}
              <Box>
                <Text size="sm" mb="sm">
                  Untuk wanita: Apakah Anda sedang hamil atau mungkin Anda dapat hamil bulan depan?
                </Text>
                <Group gap="md">
                  <Button
                    variant="outline"
                    color="#02626b"
                    size="sm"
                    radius="md"
                  >
                    Tidak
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
                    Tidak
                  </Button>
                </Group>
              </Box>
            </Stack>
          </Card>
        </div>

        {/* Objective */}
        <div>
          <Title order={5} mb="lg" fw={700}>
            Objective
          </Title>
          <Textarea
            placeholder="Hasil pemeriksaan fisik dan pemeriksaan penunjang..."
            minRows={5}
            autosize
          />
          <Text size="xs" c="dimmed" ta="right" mt={4}>
            0/1000
          </Text>
        </div>

        {/* Assessment */}
        <div>
          <Title order={5} mb="lg" fw={700}>
            Assessment
          </Title>
          <Textarea
            placeholder="Diagnosis dan interpretasi dari data subjektif dan objektif..."
            minRows={5}
            autosize
          />
          <Text size="xs" c="dimmed" ta="right" mt={4}>
            0/1000
          </Text>
        </div>

        {/* Plan */}
        <div>
          <Title order={5} mb="lg" fw={700}>
            Plan
          </Title>
          <Textarea
            placeholder="Rencana tindakan, terapi, edukasi, dan follow-up..."
            minRows={5}
            autosize
          />
          <Text size="xs" c="dimmed" ta="right" mt={4}>
            0/1000
          </Text>
        </div>

        {/* Catatan Tambahan */}
        <div>
          <Title order={5} mb="lg" fw={700}>
            Catatan Tambahan
          </Title>
          <Textarea
            placeholder="Catatan lain yang diperlukan..."
            minRows={3}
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