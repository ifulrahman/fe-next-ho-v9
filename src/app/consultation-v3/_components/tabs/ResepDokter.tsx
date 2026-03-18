'use client';

import { useState } from 'react';
import {
  ActionIcon,
  Alert,
  Box,
  Button,
  Collapse,
  Group,
  // Paper,
  Select,
  Stack,
  Text,
  Textarea,
  // TextInput,
  Title,
} from '@mantine/core';
import {
  IconChevronDown,
  IconChevronRight,
  IconInfoCircle,
  // IconX,
} from '@tabler/icons-react';

interface ResepDokterProps {
  queueNumber: string;
}

export default function ResepDokter({ queueNumber: _queueNumber }: ResepDokterProps) {
  // State untuk collapsible sections
  const [obatNonRacikExpanded, setObatNonRacikExpanded] = useState(false);
  const [produkLainnyaExpanded, setProdukLainnyaExpanded] = useState(false);
  const [obatRacikExpanded, setObatRacikExpanded] = useState(false);
  const [paketExpanded, setPaketExpanded] = useState(false);
  const [bmhpExpanded, setBmhpExpanded] = useState(false);

  // State untuk data lists
  const [obatNonRacikList, setObatNonRacikList] = useState<any[]>([]);
  const [produkLainnyaList, setProdukLainnyaList] = useState<any[]>([]);
  const [obatRacikList, setObatRacikList] = useState<any[]>([]);
  const [paketList, setPaketList] = useState<any[]>([]);
  const [bmhpList, setBmhpList] = useState<any[]>([]);

  // const [tableFontSize, setTableFontSize] = useState(14);

  return (
    <Box>
      <Stack gap="md">
        {/* Alert Info */}
        <Alert
          color="cyan"
          icon={<IconInfoCircle size={18} />}
          radius="md"
          styles={{
            root: {
              backgroundColor: '#e0f2fe',
              borderColor: '#0ea5e9',
            },
          }}
        >
          Tidak terdapat rekomendasi obat berdasarkan diagnosis dokter
        </Alert>

        {/* Obat Non-Racik */}
        <Box>
          <Box
            onClick={() => setObatNonRacikExpanded(!obatNonRacikExpanded)}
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
                Obat Non-Racik
              </Text>
              {obatNonRacikExpanded ? (
                <IconChevronDown size={16} />
              ) : (
                <IconChevronRight size={16} />
              )}
            </Group>
          </Box>

          <Collapse in={obatNonRacikExpanded}>
            <Box mt="md">
              <Group justify="flex-end" mb="md" gap="xs">
                <ActionIcon variant="subtle" size="lg">
                  <Text size="sm" fw={500}>
                    A-
                  </Text>
                </ActionIcon>
                <ActionIcon variant="subtle" size="lg">
                  <Text size="sm" fw={500}>
                    A+
                  </Text>
                </ActionIcon>
                <Select
                  defaultValue="Table View"
                  data={['Table View', 'Card View']}
                  size="sm"
                  rightSection={<IconChevronDown size={14} />}
                  style={{ minWidth: 150 }}
                />
              </Group>

              {obatNonRacikList.length === 0 ? (
                <Box ta="center" py="lg" c="dimmed">
                  <Text size="sm">Tidak ada data</Text>
                </Box>
              ) : (
                <Box style={{ overflowX: 'auto' }}>
                  <table
                    style={{
                      width: '100%',
                      borderCollapse: 'collapse',
                      fontSize: '14px',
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
                          Nama Obat *
                        </th>
                        <th
                          style={{
                            padding: '12px 16px',
                            textAlign: 'left',
                            fontWeight: 600,
                            color: '#495057',
                          }}
                        >
                          Stok
                        </th>
                        <th
                          style={{
                            padding: '12px 16px',
                            textAlign: 'left',
                            fontWeight: 600,
                            color: '#495057',
                          }}
                        >
                          Produk Faskes
                        </th>
                        <th
                          style={{
                            padding: '12px 16px',
                            textAlign: 'left',
                            fontWeight: 600,
                            color: '#495057',
                          }}
                        >
                          Manufacture
                        </th>
                        <th
                          style={{
                            padding: '12px 16px',
                            textAlign: 'left',
                            fontWeight: 600,
                            color: '#495057',
                          }}
                        >
                          Jumlah *
                        </th>
                        <th
                          style={{
                            padding: '12px 16px',
                            textAlign: 'left',
                            fontWeight: 600,
                            color: '#495057',
                          }}
                        >
                          Sediaan *
                        </th>
                        <th
                          style={{
                            padding: '12px 16px',
                            textAlign: 'left',
                            fontWeight: 600,
                            color: '#495057',
                          }}
                        >
                          Frekuensi *
                        </th>
                        <th
                          style={{
                            padding: '12px 16px',
                            textAlign: 'left',
                            fontWeight: 600,
                            color: '#495057',
                          }}
                        >
                          Frekuensi Waktu *
                        </th>
                        <th
                          style={{
                            padding: '12px 16px',
                            textAlign: 'left',
                            fontWeight: 600,
                            color: '#495057',
                          }}
                        >
                          Sekali Minum *
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {obatNonRacikList.map((index) => (
                        <tr
                          key={index}
                          style={{
                            borderBottom: '1px solid #e9ecef',
                            backgroundColor: index % 2 === 0 ? 'white' : '#f8f9fa',
                          }}
                        >
                          <td style={{ padding: '12px 16px' }}>
                            <Select
                              placeholder="-"
                              data={['-']}
                              size="xs"
                              style={{ minWidth: 150 }}
                            />
                          </td>
                          <td style={{ padding: '12px 16px', color: '#495057' }}>-</td>
                          <td style={{ padding: '12px 16px', color: '#495057' }}>-</td>
                          <td style={{ padding: '12px 16px', color: '#495057' }}>-</td>
                          <td style={{ padding: '12px 16px' }}>
                            <Group gap="xs" wrap="nowrap">
                              <ActionIcon size="sm" variant="default">
                                −
                              </ActionIcon>
                              <Text size="sm" style={{ minWidth: 30, textAlign: 'center' }}>
                                0
                              </Text>
                              <ActionIcon size="sm" variant="default">
                                +
                              </ActionIcon>
                            </Group>
                          </td>
                          <td style={{ padding: '12px 16px' }}>
                            <Select
                              placeholder=""
                              data={[]}
                              size="xs"
                              style={{ minWidth: 120 }}
                            />
                          </td>
                          <td style={{ padding: '12px 16px' }}>
                            <Group gap="xs" wrap="nowrap">
                              <ActionIcon size="sm" variant="default">
                                −
                              </ActionIcon>
                              <Text size="sm" style={{ minWidth: 30, textAlign: 'center' }}>
                                0
                              </Text>
                              <ActionIcon size="sm" variant="default">
                                +
                              </ActionIcon>
                            </Group>
                          </td>
                          <td style={{ padding: '12px 16px' }}>
                            <Select
                              placeholder=""
                              data={[]}
                              size="xs"
                              style={{ minWidth: 120 }}
                            />
                          </td>
                          <td style={{ padding: '12px 16px' }}>
                            <Group gap="xs" wrap="nowrap">
                              <ActionIcon size="sm" variant="default">
                                −
                              </ActionIcon>
                              <Text size="sm" style={{ minWidth: 30, textAlign: 'center' }}>
                                0
                              </Text>
                              <ActionIcon size="sm" variant="default">
                                +
                              </ActionIcon>
                            </Group>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </Box>
              )}

              <Group gap="md" mt="md">
                <Button
                  variant="filled"
                  color="#02626b"
                  size="sm"
                  onClick={() => setObatNonRacikList([...obatNonRacikList, {}])}
                >
                  Tambah
                </Button>
                <Button
                  variant="filled"
                  color="red"
                  size="sm"
                  onClick={() => setObatNonRacikList([])}
                >
                  Batal
                </Button>
              </Group>
            </Box>
          </Collapse>
        </Box>

        {/* Produk Lainnya */}
        <Box>
          <Box
            onClick={() => setProdukLainnyaExpanded(!produkLainnyaExpanded)}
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
                Produk Lainnya
              </Text>
              {produkLainnyaExpanded ? (
                <IconChevronDown size={16} />
              ) : (
                <IconChevronRight size={16} />
              )}
            </Group>
          </Box>

          <Collapse in={produkLainnyaExpanded}>
            <Box mt="md">
              <Group justify="flex-end" mb="md" gap="xs">
                <ActionIcon variant="subtle" size="lg">
                  <Text size="sm" fw={500}>
                    A-
                  </Text>
                </ActionIcon>
                <ActionIcon variant="subtle" size="lg">
                  <Text size="sm" fw={500}>
                    A+
                  </Text>
                </ActionIcon>
                <Select
                  defaultValue="Table View"
                  data={['Table View', 'Card View']}
                  size="sm"
                  rightSection={<IconChevronDown size={14} />}
                  style={{ minWidth: 150 }}
                />
              </Group>

              {produkLainnyaList.length === 0 ? (
                <Box ta="center" py="lg" c="dimmed">
                  <Text size="sm">Tidak ada data</Text>
                </Box>
              ) : (
                <Box style={{ overflowX: 'auto' }}>
                  <table
                    style={{
                      width: '100%',
                      borderCollapse: 'collapse',
                      fontSize: '14px',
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
                          Nama Produk *
                        </th>
                        <th
                          style={{
                            padding: '12px 16px',
                            textAlign: 'left',
                            fontWeight: 600,
                            color: '#495057',
                          }}
                        >
                          Stok
                        </th>
                        <th
                          style={{
                            padding: '12px 16px',
                            textAlign: 'left',
                            fontWeight: 600,
                            color: '#495057',
                          }}
                        >
                          Jumlah *
                        </th>
                        <th
                          style={{
                            padding: '12px 16px',
                            textAlign: 'left',
                            fontWeight: 600,
                            color: '#495057',
                          }}
                        >
                          Harga
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {produkLainnyaList.map((index) => (
                        <tr
                          key={index}
                          style={{
                            borderBottom: '1px solid #e9ecef',
                            backgroundColor: index % 2 === 0 ? 'white' : '#f8f9fa',
                          }}
                        >
                          <td style={{ padding: '12px 16px' }}>
                            <Select
                              placeholder="-"
                              data={['-']}
                              size="xs"
                              style={{ minWidth: 150 }}
                            />
                          </td>
                          <td style={{ padding: '12px 16px', color: '#495057' }}>-</td>
                          <td style={{ padding: '12px 16px' }}>
                            <Group gap="xs" wrap="nowrap">
                              <ActionIcon size="sm" variant="default">
                                −
                              </ActionIcon>
                              <Text size="sm" style={{ minWidth: 30, textAlign: 'center' }}>
                                0
                              </Text>
                              <ActionIcon size="sm" variant="default">
                                +
                              </ActionIcon>
                            </Group>
                          </td>
                          <td style={{ padding: '12px 16px', color: '#495057' }}>Rp0</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </Box>
              )}

              <Group gap="md" mt="md">
                <Button
                  variant="filled"
                  color="#02626b"
                  size="sm"
                  onClick={() => setProdukLainnyaList([...produkLainnyaList, {}])}
                >
                  Tambah
                </Button>
                <Button
                  variant="filled"
                  color="red"
                  size="sm"
                  onClick={() => setProdukLainnyaList([])}
                >
                  Batal
                </Button>
              </Group>
            </Box>
          </Collapse>
        </Box>

        {/* Obat Racik */}
        <Box>
          <Box
            onClick={() => setObatRacikExpanded(!obatRacikExpanded)}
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
                Obat Racik
              </Text>
              {obatRacikExpanded ? (
                <IconChevronDown size={16} />
              ) : (
                <IconChevronRight size={16} />
              )}
            </Group>
          </Box>

          <Collapse in={obatRacikExpanded}>
            <Box mt="md">
              {obatRacikList.length === 0 ? (
                <Box ta="center" py="lg" c="dimmed">
                  <Text size="sm">Tidak ada data</Text>
                </Box>
              ) : null}

              <Group gap="md" mt="md">
                <Button
                  variant="filled"
                  color="#02626b"
                  size="sm"
                  onClick={() => setObatRacikList([...obatRacikList, {}])}
                >
                  Tambah
                </Button>
                <Button
                  variant="filled"
                  color="red"
                  size="sm"
                  onClick={() => setObatRacikList([])}
                >
                  Batal
                </Button>
              </Group>
            </Box>
          </Collapse>
        </Box>

        {/* Paket */}
        <Box>
          <Box
            onClick={() => setPaketExpanded(!paketExpanded)}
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
                Paket
              </Text>
              {paketExpanded ? (
                <IconChevronDown size={16} />
              ) : (
                <IconChevronRight size={16} />
              )}
            </Group>
          </Box>

          <Collapse in={paketExpanded}>
            <Box mt="md">
              {paketList.length === 0 ? (
                <Box ta="center" py="lg" c="dimmed">
                  <Text size="sm">Tidak ada data</Text>
                </Box>
              ) : null}

              <Group gap="md" mt="md">
                <Button
                  variant="filled"
                  color="#02626b"
                  size="sm"
                  onClick={() => setPaketList([...paketList, {}])}
                >
                  Tambah
                </Button>
                <Button
                  variant="filled"
                  color="red"
                  size="sm"
                  onClick={() => setPaketList([])}
                >
                  Batal
                </Button>
              </Group>
            </Box>
          </Collapse>
        </Box>

        {/* Barang Medis Habis Pakai (BMHP) */}
        <Box>
          <Box
            onClick={() => setBmhpExpanded(!bmhpExpanded)}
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
                Barang Medis Habis Pakai (BMHP)
              </Text>
              {bmhpExpanded ? (
                <IconChevronDown size={16} />
              ) : (
                <IconChevronRight size={16} />
              )}
            </Group>
          </Box>

          <Collapse in={bmhpExpanded}>
            <Box mt="md">
              {bmhpList.length === 0 ? (
                <Box ta="center" py="lg" c="dimmed">
                  <Text size="sm">Tidak ada data</Text>
                </Box>
              ) : null}

              <Group gap="md" mt="md">
                <Button
                  variant="filled"
                  color="#02626b"
                  size="sm"
                  onClick={() => setBmhpList([...bmhpList, {}])}
                >
                  Tambah
                </Button>
                <Button
                  variant="filled"
                  color="red"
                  size="sm"
                  onClick={() => setBmhpList([])}
                >
                  Batal
                </Button>
              </Group>
            </Box>
          </Collapse>
        </Box>

        {/* Catatan Dokter */}
        <div>
          <Title order={5} mb="sm">
            Catatan Dokter
          </Title>
          <Textarea placeholder="" minRows={3} autosize />
        </div>
      </Stack>
    </Box>
  );
}