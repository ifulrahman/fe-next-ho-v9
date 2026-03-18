'use client';

import { useState } from 'react';
import {
  ActionIcon,
  Alert,
  Box,
  Button,
  Card,
  Group,
  NumberInput,
  Paper,
  Select,
  Stack,
  Text,
  TextInput,
  Title,
} from '@mantine/core';
import {
  IconInfoCircle,
  IconPercentage,
  // IconCash,
  // IconCreditCard,
  IconEdit,
} from '@tabler/icons-react';

interface PembayaranProps {
  queueNumber: string;
}

export default function Pembayaran({ queueNumber: _queueNumber }: PembayaranProps) {
  const [diskonType, setDiskonType] = useState('percentage');
  const [diskonValue, setDiskonValue] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState('');

  // Dummy data pembayaran
  const items = [
    { name: 'Layanan Konsultasi Dokter', price: 150000 },
    { name: 'Tindakan USG', price: 55000 },
    { name: 'Obat Paracetamol 500mg', price: 25000 },
  ];

  const subtotal = items.reduce((sum, item) => sum + item.price, 0);
  const diskonAmount =
    diskonType === 'percentage'
      ? (subtotal * diskonValue) / 100
      : diskonValue;
  const total = subtotal - diskonAmount;

  return (
    <Box>
      <Stack gap="xl">
        {/* Alert Info */}
        <Alert
          color="blue"
          icon={<IconInfoCircle />}
          title="Informasi"
          radius="md"
        >
          Simpan terlebih dahulu untuk mengetahui total pembayaran terbaru
        </Alert>

        {/* Rincian Pembayaran */}
        <div>
          <Title order={5} mb="lg" fw={700}>
            Rincian Pembayaran
          </Title>

          <Card withBorder radius="md" p="lg">
            <Stack gap="md">
              {/* Items List */}
              {items.map((item, index) => (
                <Group key={index} justify="space-between" align="center">
                  <div style={{ flex: 1 }}>
                    <Text size="sm" fw={500}>
                      {item.name}
                    </Text>
                  </div>
                  <Text size="sm" fw={600}>
                    Rp{item.price.toLocaleString('id-ID')},00
                  </Text>
                </Group>
              ))}

              {/* Divider */}
              <Box
                style={{
                  borderTop: '1px solid #dee2e6',
                  margin: '8px 0',
                }}
              />

              {/* Subtotal */}
              <Group justify="space-between" align="center">
                <Text size="sm" fw={600}>
                  Subtotal
                </Text>
                <Text size="sm" fw={600}>
                  Rp{subtotal.toLocaleString('id-ID')},00
                </Text>
              </Group>

              {/* Diskon */}
              <Group justify="space-between" align="center">
                <Group gap="xs">
                  <Text size="sm" fw={500}>
                    Diskon Dokter
                  </Text>
                  <ActionIcon
                    variant="subtle"
                    color="#02626b"
                    size="sm"
                    onClick={() => {
                      // Open diskon modal or edit
                    }}
                  >
                    <IconEdit size={14} />
                  </ActionIcon>
                </Group>
                <Text size="sm" c="green" fw={600}>
                  - Rp{diskonAmount.toLocaleString('id-ID')},00
                </Text>
              </Group>

              {/* Divider */}
              <Box
                style={{
                  borderTop: '2px solid #dee2e6',
                  margin: '8px 0',
                }}
              />

              {/* Total */}
              <Group justify="space-between" align="center">
                <Text size="lg" fw={700} c="#02626b">
                  Total
                </Text>
                <Text size="lg" fw={700} c="#02626b">
                  Rp{total.toLocaleString('id-ID')},00
                </Text>
              </Group>
            </Stack>
          </Card>
        </div>

        {/* Diskon Section */}
        <div>
          <Title order={5} mb="lg" fw={700}>
            Pengaturan Diskon
          </Title>

          <Card withBorder radius="md" p="lg">
            <Stack gap="md">
              <Select
                label="Jenis Diskon"
                placeholder="Pilih jenis diskon"
                data={[
                  { value: 'percentage', label: 'Persentase (%)' },
                  { value: 'nominal', label: 'Nominal (Rp)' },
                ]}
                value={diskonType}
                onChange={(value) => setDiskonType(value || 'percentage')}
                size="sm"
              />

              <NumberInput
                label="Nilai Diskon"
                placeholder={
                  diskonType === 'percentage'
                    ? 'Masukkan persentase (0-100)'
                    : 'Masukkan nominal'
                }
                value={diskonValue}
                onChange={(value) => setDiskonValue(Number(value))}
                min={0}
                max={diskonType === 'percentage' ? 100 : subtotal}
                leftSection={
                  diskonType === 'percentage' ? (
                    <IconPercentage size={16} />
                  ) : (
                    <Text size="xs">Rp</Text>
                  )
                }
                size="sm"
              />

              <TextInput
                label="Alasan Diskon (Opsional)"
                placeholder="Masukkan alasan pemberian diskon..."
                size="sm"
              />
            </Stack>
          </Card>
        </div>

        {/* Metode Pembayaran */}
        <div>
          <Title order={5} mb="lg" fw={700}>
            Metode Pembayaran
          </Title>

          <Card withBorder radius="md" p="lg">
            <Stack gap="md">
              <Select
                label="Pilih Metode Pembayaran"
                placeholder="Pilih metode pembayaran"
                data={[
                  { value: 'cash', label: 'Tunai (Cash)' },
                  { value: 'debit', label: 'Kartu Debit' },
                  { value: 'credit', label: 'Kartu Kredit' },
                  { value: 'transfer', label: 'Transfer Bank' },
                  { value: 'ewallet', label: 'E-Wallet (OVO, GoPay, Dana)' },
                  { value: 'insurance', label: 'Asuransi / BPJS' },
                ]}
                value={paymentMethod}
                onChange={(value) => setPaymentMethod(value || '')}
                size="sm"
              />

              {paymentMethod === 'insurance' && (
                <Stack gap="sm">
                  <Select
                    label="Jenis Asuransi"
                    placeholder="Pilih jenis asuransi"
                    data={[
                      'BPJS Kesehatan',
                      'Asuransi Swasta',
                      'Asuransi Perusahaan',
                      'Lainnya',
                    ]}
                    size="sm"
                  />
                  <TextInput
                    label="Nomor Kartu Asuransi"
                    placeholder="Masukkan nomor kartu..."
                    size="sm"
                  />
                </Stack>
              )}

              {paymentMethod === 'cash' && (
                <Stack gap="sm">
                  <NumberInput
                    label="Uang Diterima"
                    placeholder="Masukkan jumlah uang diterima"
                    min={total}
                    leftSection={<Text size="xs">Rp</Text>}
                    size="sm"
                  />
                  <Paper withBorder p="md" bg="#f8f9fa">
                    <Group justify="space-between">
                      <Text size="sm" fw={600}>
                        Kembalian
                      </Text>
                      <Text size="sm" fw={700} c="#02626b">
                        Rp0,00
                      </Text>
                    </Group>
                  </Paper>
                </Stack>
              )}
            </Stack>
          </Card>
        </div>

        {/* Status Pembayaran */}
        <div>
          <Title order={5} mb="lg" fw={700}>
            Status Pembayaran
          </Title>

          <Card withBorder radius="md" p="lg">
            <Stack gap="md">
              <Select
                label="Status"
                placeholder="Pilih status pembayaran"
                data={[
                  { value: 'paid', label: 'Lunas' },
                  { value: 'partial', label: 'Dibayar Sebagian' },
                  { value: 'unpaid', label: 'Belum Dibayar' },
                  { value: 'pending', label: 'Menunggu Konfirmasi' },
                ]}
                size="sm"
              />

              <TextInput
                label="Nomor Kwitansi / Invoice"
                placeholder="Auto-generate atau manual"
                size="sm"
                defaultValue={`INV-${Date.now()}`}
              />

              <TextInput
                label="Kasir / Petugas"
                placeholder="Nama kasir"
                size="sm"
                defaultValue="dr. Eka Ananda"
              />
            </Stack>
          </Card>
        </div>

        {/* Catatan Pembayaran */}
        <div>
          <Title order={5} mb="lg" fw={700}>
            Catatan Pembayaran
          </Title>

          <Card withBorder radius="md" p="lg">
            <TextInput
              placeholder="Catatan tambahan untuk pembayaran (opsional)..."
              size="sm"
            />
          </Card>
        </div>

        {/* Action Buttons */}
        <Group justify="flex-end" gap="md">
          <Button variant="outline" color="gray" size="md" radius="md">
            Cetak Kwitansi
          </Button>
          <Button variant="outline" color="#02626b" size="md" radius="md">
            Simpan Draft
          </Button>
          <Button variant="filled" color="#02626b" size="md" radius="md">
            Konfirmasi Pembayaran
          </Button>
        </Group>
      </Stack>
    </Box>
  );
}