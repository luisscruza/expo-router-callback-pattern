import 'react-native-get-random-values';
import { View, Text, Button } from 'react-native';
import { useRouter } from 'expo-router';
import { useForm, Controller } from 'react-hook-form';
import { useReturnCallback } from '@/lib/useReturnCallback';

type FormValues = {
  name: string;
  language: string;
};

export default function EditProfile() {
  const router = useRouter();
  const { control, setValue } = useForm<FormValues>({
    defaultValues: { name: '', language: '' },
  });

  // Create a callback slot for this screen instance
  const { register } = useReturnCallback<string>();

  const openLanguageSelector = () => {
  const callbackId = register((selectedLang) => {
    console.log("👉 Callback fired with:", selectedLang); // debug
    setValue('language', selectedLang, { shouldDirty: true });
  });


    router.push({
      pathname: '/language',
      params: { callbackId },
    });
  };

  return (
    <View style={{ padding: 16 }}>
      <Controller
        name="language"
        control={control}
        render={({ field: { value } }) => (
          <View style={{ gap: 8 }}>
            <Text>Language: {value || '—'}</Text>
            <Button title="Select Language" onPress={openLanguageSelector} />
          </View>
        )}
      />
      <View style={{ height: 16 }} />
    </View>
  );
}
