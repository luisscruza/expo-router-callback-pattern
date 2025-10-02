import { useEffect, useState } from 'react';
import { View, Button, Pressable, Text } from 'react-native';
import { useRouter, useLocalSearchParams, useNavigation, Stack } from 'expo-router';
import { callbackRegistry } from '@/lib/callbacks';

const LANGS = ['English', 'Español', 'Français', 'Deutsch', 'Italiano'];

export default function SelectLanguage() {
    const router = useRouter();
    const { callbackId } = useLocalSearchParams<{ callbackId?: string }>();
    const [selected, setSelected] = useState<string | null>(null);

    return (
        <View style={{ padding: 16, gap: 8 }}>
            <Stack.Screen
                options={{
                    title: 'Language',
                    headerBackButtonDisplayMode: 'minimal',
                    headerRight: () => (
                        <Button
                            title="Apply"
                            onPress={() => {
                                if (callbackId && selected) {
                                    callbackRegistry.invoke(callbackId, selected);
                                }
                                router.back();
                            }}
                            disabled={!selected}
                        />
                    )
                }} />
            {LANGS.map((lang) => (
                <Pressable
                    key={lang}
                    onPress={() => setSelected(lang)}
                    style={{
                        padding: 12,
                        borderWidth: 1,
                        borderRadius: 8,
                        borderColor: selected === lang ? '#333' : '#ccc',
                    }}
                >
                    <Text>{lang}</Text>
                </Pressable>
            ))}
        </View>
    );
}
