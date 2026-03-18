'use client';

import { useState } from 'react';
import {
  // ActionIcon,
  Group,
  Menu,
  Modal,
  Paper,
  Stack,
  Text,
  Title,
  Box,
  Button,
} from '@mantine/core';
import {
  IconChevronDown,
  IconUser,
  IconSettings,
  IconSwitchHorizontal,
  IconLogout,
  IconCheck,
} from '@tabler/icons-react';
import { useRouter } from 'next/navigation';

interface TopHeaderProps {
  userRole?: string;
  hospitalName?: string;
  branchName?: string;
}

export default function TopHeader({
  userRole = 'Admin Super',
  hospitalName = 'RS Melati',
  // branchName = 'Quality Assurance',
}: TopHeaderProps) {
  const router = useRouter();
  const [menuOpened, setMenuOpened] = useState(false);
  const [actionModal, setActionModal] = useState({
    opened: false,
    title: '',
    message: '',
  });
  const [confirmLogoutModal, setConfirmLogoutModal] = useState(false);

  return (
    <>
      <Paper
        radius={0}
        p="sm"
        style={{ backgroundColor: '#02626b', color: 'white' }}
        withBorder={false}
      >
        <Group justify="space-between" align="center">
          <Text size="sm" fw={500}>
            Anda sedang login sebagai dokter di {hospitalName}
          </Text>

          <Menu
            shadow="md"
            width={200}
            opened={menuOpened}
            onChange={setMenuOpened}
          >
            <Menu.Target>
              <Button
                variant="subtle"
                color="white"
                rightSection={<IconChevronDown size={14} />}
                size="xs"
                styles={{
                  root: {
                    color: 'white',
                    '&:hover': {
                      backgroundColor: 'rgba(255, 255, 255, 0.1)',
                    },
                  },
                }}
              >
                {userRole}
              </Button>
            </Menu.Target>

            <Menu.Dropdown>
              <Menu.Label>Akun</Menu.Label>
              <Menu.Item
                leftSection={<IconUser size={14} />}
                onClick={() =>
                  setActionModal({
                    opened: true,
                    title: 'Profil Saya',
                    message: 'Fitur profil akan segera hadir',
                  })
                }
              >
                Profil Saya
              </Menu.Item>
              <Menu.Item
                leftSection={<IconSettings size={14} />}
                onClick={() =>
                  setActionModal({
                    opened: true,
                    title: 'Pengaturan',
                    message: 'Fitur pengaturan akan segera hadir',
                  })
                }
              >
                Pengaturan
              </Menu.Item>

              <Menu.Divider />

              <Menu.Label>Aksi</Menu.Label>
              <Menu.Item
                leftSection={<IconSwitchHorizontal size={14} />}
                onClick={() =>
                  setActionModal({
                    opened: true,
                    title: 'Ganti Role',
                    message: 'Fitur ganti role akan segera hadir',
                  })
                }
              >
                Ganti Role
              </Menu.Item>

              <Menu.Divider />

              <Menu.Item
                color="red"
                leftSection={<IconLogout size={14} />}
                onClick={() => setConfirmLogoutModal(true)}
              >
                Keluar
              </Menu.Item>
            </Menu.Dropdown>
          </Menu>
        </Group>
      </Paper>

      {/* Modal Action Generic */}
      <Modal
        opened={actionModal.opened}
        onClose={() => setActionModal({ opened: false, title: '', message: '' })}
        centered
        withCloseButton={false}
        size="md"
        padding="xl"
        radius="lg"
        styles={{
          body: {
            padding: '40px',
          },
        }}
      >
        <Stack align="center" gap="xl">
          <Box
            style={{
              width: 80,
              height: 80,
              borderRadius: '50%',
              backgroundColor: '#e6f7f5',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <IconCheck size={48} stroke={2.5} color="#02626b" />
          </Box>

          <Title order={3} c="#02626b" fw={700} ta="center">
            {actionModal.title}
          </Title>

          <Text size="md" c="dimmed" ta="center" fw={500}>
            {actionModal.message}
          </Text>

          <Button
            variant="filled"
            color="#02626b"
            size="md"
            radius="md"
            fullWidth
            onClick={() =>
              setActionModal({ opened: false, title: '', message: '' })
            }
          >
            OK
          </Button>
        </Stack>
      </Modal>

      {/* Modal Konfirmasi Logout */}
      <Modal
        opened={confirmLogoutModal}
        onClose={() => setConfirmLogoutModal(false)}
        centered
        withCloseButton={false}
        size="md"
        padding="xl"
        radius="lg"
        styles={{
          body: {
            padding: '40px',
          },
        }}
      >
        <Stack align="center" gap="xl">
          <Box
            style={{
              width: 80,
              height: 80,
              borderRadius: '50%',
              backgroundColor: '#fee2e2',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <IconLogout size={48} stroke={2.5} color="#dc2626" />
          </Box>

          <Title order={3} c="#dc2626" fw={700} ta="center">
            Konfirmasi Keluar
          </Title>

          <Text size="md" c="dimmed" ta="center" fw={500}>
            Apakah Anda yakin ingin keluar dari sistem?
          </Text>

          <Group grow style={{ width: '100%' }} gap="md">
            <Button
              variant="outline"
              color="gray"
              size="md"
              radius="md"
              onClick={() => setConfirmLogoutModal(false)}
            >
              Batal
            </Button>
            <Button
              variant="filled"
              color="red"
              size="md"
              radius="md"
              onClick={() => {
                setConfirmLogoutModal(false);
                router.push('/login');
              }}
            >
              Ya, Keluar
            </Button>
          </Group>
        </Stack>
      </Modal>
    </>
  );
}