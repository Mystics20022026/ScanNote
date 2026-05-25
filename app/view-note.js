import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { supabase } from '../lib/supabase';
import { styles } from "./styles/see-note.styles";

export default function ViewNote() {
  const router = useRouter();
  const { noteId } = useLocalSearchParams();

  const [note, setNote] = useState({ title: '', content: '' });

  useEffect(() => {
    if (noteId) {
      fetchNote();
    }
  }, [noteId]);

  const fetchNote = async () => {
    const { data, error } = await supabase
      .from('notas')
      .select('*')
      .eq('id', noteId)
      .single();

    if (error) {
      console.error('Error loading note:', error.message);
    } else {
      setNote(data);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>ScanNote</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.noteTitleDisplay}>
          {note.title || 'Note Name'}
        </Text>

        <View style={styles.contentCard}>
          <Text style={styles.contentText}>
            {note.content || 'This is the detected text'}
          </Text>
        </View>
      </ScrollView>

      <View style={styles.footerSticky}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Text style={styles.backButtonText}>Back</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.seeNotesButton} onPress={() => router.back()}>
          <Text style={styles.seeNotesButtonText}>See Notes</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

