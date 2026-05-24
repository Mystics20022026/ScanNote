import { useLocalSearchParams, useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import { useFocusEffect } from 'expo-router';
import { Alert, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { supabase } from '../lib/supabase';
import { styles } from "./styles/notes.styles";

export default function Notes() {
  const router = useRouter();
  const { notebookId, notebookName } = useLocalSearchParams();

  const [notes, setNotes] = useState([]);
  // FIX 3: selectedIds é agora um Set para suportar múltipla seleção
  const [selectedIds, setSelectedIds] = useState(new Set());

  useFocusEffect(
  useCallback(() => {
    fetchNotes();
  }, [notebookId])
  );

  const fetchNotes = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    const { data, error } = await supabase
      .from('notas')
      .select('*')
      .eq('user_id', user.id)
      .eq('notebook_id', notebookId)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error loading notes:', error.message);
    } else {
      setNotes(data || []);
    }
  };

  // FIX 3: Toggle de seleção múltipla
  const handleSelect = (id) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  // FIX 2: Ver nota clicando nela (toque simples abre, toque longo seleciona)
  const handlePress = (item) => {
    if (selectedIds.size > 0) {
      // Se já há seleção ativa, toque normal alterna seleção
      handleSelect(item.id);
    } else {
      // Toque simples abre a nota para ver
      router.push({ pathname: '/see-note', params: { noteId: item.id } });
    }
  };

  const handleLongPress = (id) => {
    handleSelect(id);
  };

  // FIX 3: Apagar múltiplas notas selecionadas
  const handleDelete = async () => {
    if (selectedIds.size === 0) {
      Alert.alert('Warning', 'Select at least one note first.');
      return;
    }

    Alert.alert(
      'Delete',
      `Are you sure you want to delete ${selectedIds.size} note(s)?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            const ids = Array.from(selectedIds);
            const { error } = await supabase
              .from('notas')
              .delete()
              .in('id', ids);

            if (error) {
              Alert.alert('Error', 'Could not delete the note(s).');
            } else {
              fetchNotes();
              setSelectedIds(new Set());
            }
          },
        },
      ]
    );
  };

  // FIX 1: Edit agora navega corretamente para edit-note com o noteId
  const handleEdit = () => {
    if (selectedIds.size === 0) {
      Alert.alert('Warning', 'Select a note first.');
      return;
    }
    if (selectedIds.size > 1) {
      Alert.alert('Warning', 'Select only one note to edit.');
      return;
    }
    const noteId = Array.from(selectedIds)[0];
    router.push({ pathname: '/edit-note', params: { noteId } });
  };

  const rows = [];
  for (let i = 0; i < notes.length; i += 2) {
    rows.push(notes.slice(i, i + 2));
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>ScanNote</Text>
      </View>

      <Text style={styles.subTitle}>{notebookName || 'Notebook'}</Text>
      {/* FIX 3: Indicador de seleção múltipla */}
      <Text style={styles.resumeText}>
        {selectedIds.size > 0 ? `${selectedIds.size} selected` : 'Notes'}
      </Text>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.gridContainer}>
          <View style={styles.grid}>
            {rows.map((row, rowIndex) => (
              <View key={rowIndex} style={styles.gridRow}>
                {row.map((item) => (
                  <TouchableOpacity
                    key={item.id}
                    style={[
                      styles.noteBox,
                      selectedIds.has(item.id) && styles.noteBoxSelected
                    ]}
                    // FIX 2: Toque simples abre a nota (ou alterna seleção se já houver seleção ativa)
                    onPress={() => handlePress(item)}
                    // FIX 3: Toque longo inicia seleção múltipla
                    onLongPress={() => handleLongPress(item.id)}
                  >
                    <Text style={styles.noteText}>{item.title}</Text>
                  </TouchableOpacity>
                ))}
                {row.length === 1 && <View style={[styles.noteBox, styles.emptyBox]} />}
              </View>
            ))}
          </View>

          <View style={styles.actionButtonsInline}>
            {/* FIX 1: Botão Edit agora funciona */}

            <TouchableOpacity style={styles.inlineActionButton} onPress={handleDelete}>
              <Text style={styles.actionTextInline}>Delete</Text>
            </TouchableOpacity>
          </View>

          {selectedIds.size > 0 && (
            <TouchableOpacity
              style={{ alignSelf: 'center', marginTop: 8, padding: 8 }}
              onPress={() => setSelectedIds(new Set())}
            >
              <Text style={{ color: '#94A3B8', fontSize: 13 }}>Clear selection</Text>
            </TouchableOpacity>
          )}
        </View>
      </ScrollView>

      <View style={styles.footerSticky}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Text style={styles.backButtonText}>Back</Text>
        </TouchableOpacity>
        {/* FIX 4: New Note passa o notebookId automaticamente */}
        <TouchableOpacity
          style={styles.newNoteButton}
          onPress={() => router.push({
            pathname: '/new-note',
            params: { notebookId, notebookName }
          })}
        >
          <Text style={styles.newNoteButtonText}>New Note</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
