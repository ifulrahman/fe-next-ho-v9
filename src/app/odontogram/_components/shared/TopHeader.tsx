'use client';

import { useState } from 'react';
import {
  Button,
  Group,
  Menu,
  Modal,
  Paper,
  Stack,
  Text,
  Title,
  Box,
} from '@mantine/core';
import {
  IconChevronDown,
  IconUser,
  IconSettings,
  IconSwitchHorizontal,
  IconLogout,
  IconInfoCircle,
} from '@tabler/icons-react';

interface TopHeaderProps {
  userRole?: string;
  hospitalName?: string;
  branchName?: string;
}

export default function TopHeader({
  userRole = 'Admin Super',
  branchName = 'Quality Assurance',
}: TopHeaderProps) {
  const [menuOpened, setMenuOpened] = useState(false);
  const [actionModal, setActionModal] = useState({
    opened: false,
    title: '',
    message: '',
  });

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
            Anda login sebagai Doctor Alexy di cabang {branchName} sebagai {userRole}
          </Text>

          <Menu shadow="md" width={200} opened={menuOpened} onChange={setMenuOpened}>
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
                onClick={() => {
                  setMenuOpened(false);
                  setActionModal({
                    opened: true,
                    title: 'Profil Saya',
                    message: 'Fitur profil akan segera hadir',
                  });
                }}
              >
                Profil Saya
              </Menu.Item>
              <Menu.Item
                leftSection={<IconSettings size={14} />}
                onClick={() => {
                  setMenuOpened(false);
                  setActionModal({
                    opened: true,
                    title: 'Pengaturan',
                    message: 'Fitur pengaturan akan segera hadir',
                  });
                }}
              >
                Pengaturan
              </Menu.Item>

              <Menu.Divider />

              <Menu.Label>Aksi</Menu.Label>
              <Menu.Item
                leftSection={<IconSwitchHorizontal size={14} />}
                onClick={() => {
                  setMenuOpened(false);
                  setActionModal({
                    opened: true,
                    title: 'Ganti Role',
                    message: 'Fitur ganti role akan segera hadir',
                  });
                }}
              >
                Ganti Role
              </Menu.Item>

              <Menu.Divider />

              <Menu.Item
                color="red"
                leftSection={<IconLogout size={14} />}
                onClick={() => {
                  setMenuOpened(false);
                  setActionModal({
                    opened: true,
                    title: 'Keluar',
                    message: 'Fitur logout akan segera hadir',
                  });
                }}
              >
                Keluar
              </Menu.Item>
            </Menu.Dropdown>
          </Menu>
        </Group>
      </Paper>

      {/* Modal Popup untuk semua aksi */}
      <Modal
        opened={actionModal.opened}
        onClose={() => setActionModal({ opened: false, title: '', message: '' })}
        centered
        withCloseButton={false}
        size="md"
        padding="xl"
        radius="lg"
      >
        <Stack align="center" gap="xl">
          <Box
            style={{
              width: 80,
              height: 80,
              borderRadius: '50%',
              backgroundColor: '#e0f2fe',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <IconInfoCircle size={48} stroke={2.5} color="#0284c7" />
          </Box>

          <Title order={3} c="#0284c7" fw={700} ta="center">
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
            onClick={() => setActionModal({ opened: false, title: '', message: '' })}
          >
            OK
          </Button>
        </Stack>
      </Modal>
    </>
  );
}
