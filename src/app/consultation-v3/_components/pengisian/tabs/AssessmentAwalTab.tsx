'use client';

import { useState } from 'react';
import { Box, Button, Select, Stack, Text, Title } from '@mantine/core';

interface AssessmentAwalTabProps {
  queueNumber: string;
}

export default function AssessmentAwalTab({ queueNumber: _queueNumber }: AssessmentAwalTabProps) {
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const questions = [
    { 
      id: 'q1', 
      text: 'Apakah Anda sakit hari ini?' 
    },
    { 
      id: 'q2', 
      text: 'Apakah Anda alergi terhadap obat, makanan, komponen vaksin, atau lateks?' 
    },
    { 
      id: 'q3', 
      text: 'Pernahkah Anda mengalami reaksi yang serius setelah mendapatkan vaksinasi?' 
    },
    { 
      id: 'q4', 
      text: 'Apakah Anda menderita penyakit jantung, paru-paru, asma, ginjal, diabetes melitus, anemia, atau gangguan darah?' 
    },
    { 
      id: 'q5', 
      text: 'Apakah Anda menderita penyakit kanker, leukimia, HIV / AIDS, atau masalah sistem kekebalan tubuh lainnya?' 
    },
    { 
      id: 'q6', 
      text: 'Dalam 3 bulan terakhir, apakah Anda mengonsumsi obat yang melemahkan sistem kekebalan tubuh, seperti kortison, prednison, steroid lainnya, atau obat-obatan antikanker atau Anda mendapatkan perawatan radiasi?' 
    },
    { 
      id: 'q7', 
      text: 'Apakah Anda pernah kejang, masalah pada otak, atau masalah sistem saraf lainnya?' 
    },
    { 
      id: 'q8', 
      text: 'Dalam satu tahun terakhir, apakah Anda mendapat transfusi darah atau produk darah atau diberi kekebalan tubuh (Gamma), globulin, atau obat antivirus?' 
    },
    { 
      id: 'q9', 
      text: 'Untuk wanita: Apakah Anda sedang hamil atau mungkin Anda dapat hamil bulan depan?' 
    },
    { 
      id: 'q10', 
      text: 'Apakah Anda mendapatkan vaksinasi dalam 4 minggu terakhir?' 
    },
  ];

  const handleAnswerChange = (questionId: string, value: string) => {
    setAnswers({
      ...answers,
      [questionId]: value,
    });
  };

  return (
    <Stack gap="lg">
      {/* Header */}
      <Box>
        <Title order={5} mb="md" fw={700}>
          Skrining Kontra Indikasi terhadap Vaksin
        </Title>
        <Text size="sm" c="dimmed" mb="xl">
          Mohon dijawab semua pertanyaan berikut dengan lengkap
        </Text>
      </Box>

      {/* Questions List */}
      <Stack gap="md">
        {questions.map((question, index) => (
          <Box key={question.id}>
            <Text size="sm" fw={500} mb="xs" c="#495057">
              {index + 1}. {question.text}
            </Text>
            <Select
              placeholder="Pilih jawaban..."
              data={[
                { value: 'ya', label: 'Ya' },
                { value: 'tidak', label: 'Tidak' },
                { value: 'tidak-tahu', label: 'Tidak Tahu' },
              ]}
              value={answers[question.id] || null}
              onChange={(value) => handleAnswerChange(question.id, value || '')}
              size="sm"
              clearable
              styles={{
                input: {
                  backgroundColor: 'white',
                  border: '1px solid #dee2e6',
                  '&:focus': {
                    borderColor: '#02626b',
                  },
                },
              }}
            />
          </Box>
        ))}
      </Stack>

      {/* Submit Button */}
      <Button 
        variant="filled" 
        color="#02626b" 
        size="md" 
        fullWidth 
        mt="md"
        disabled={Object.keys(answers).length < questions.length}
      >
        Tambahkan Pertanyaan
      </Button>

      {/* Progress Indicator */}
      <Text size="xs" c="dimmed" ta="center">
        {Object.keys(answers).length} dari {questions.length} pertanyaan terjawab
      </Text>
    </Stack>
  );
}