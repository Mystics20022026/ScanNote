import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import {
  Alert,
  Modal,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity, View
} from 'react-native';
import { supabase } from '../lib/supabase';
import { styles } from "./styles/notebooks.styles";

export default function Notebooks() {
  const router = useRouter();

  const [notebooks, setNotebooks] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [newNotebookModal, setNewNotebookModal] = useState(false);
  const [renameModal, setRenameModal] = useState(false);
  const [inputName, setInputName] = useState('');

  const selectedNotebook = notebooks.find((nb) => nb.id === selectedId);

  useEffect(() => {
    fetchNotebooks();
  }, []);

  const fetchNotebooks = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    const { data, error } = await supabase
      .from('notebooks')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error loading notebooks:', error.message);
    } else {
      setNotebooks(data || []);
    }
  };

  // FIX 2: Toque simples abre o caderno, toque longo seleciona
  const handlePress = (item) => {
    if (selectedId) {
      // Se já há seleção, toque alterna seleção
      setSelectedId((prev) => (prev === item.id ? null : item.id));
    } else {
      // Abre o caderno e mostra as notas dentro dele
      router.push({
        pathname: '/notes',
        params: { notebookId: item.id, notebookName: item.name }
      });
    }
  };

  const handleLongPress = (id) => {
    setSelectedId((prev) => (prev === id ? null : id));
  };

  const handleDelete = () => {
    if (!selectedId) {
      Alert.alert('Warning', 'Long-press a notebook to select it first.');
      return;
    }

    Alert.alert(
      'Delete',
      `Are you sure you want to delete "${selectedNotebook?.name}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            const { error } = await supabase
              .from('notebooks')
              .delete()
              .eq('id', selectedId);

            if (error) {
              Alert.alert('Error', 'Could not delete the notebook.');
            } else {
              fetchNotebooks();
              setSelectedId(null);
            }
          },
        },
      ]
    );
  };

  const handleEdit = () => {
    if (!selectedId) {
      Alert.alert('Warning', 'Long-press a notebook to select it first.');
      return;
    }

    setInputName(selectedNotebook?.name || '');
    setRenameModal(true);
  };

  const handleRenameConfirm = async () => {
    if (inputName.trim() === '') return;

    const { error } = await supabase
      .from('notebooks')
      .update({ name: inputName.trim() })
      .eq('id', selectedId);

    if (error) {
      Alert.alert('Error', 'Could not rename the notebook.');
    } else {
      fetchNotebooks();
      setRenameModal(false);
      setInputName('');
      setSelectedId(null);
    }
  };

  const handleNewNotebook = async () => {
    if (inputName.trim() === '') return;

    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    const { error } = await supabase
      .from('notebooks')
      .insert([{ name: inputName.trim(), user_id: user.id }]);

    if (error) {
      Alert.alert('Error', 'Could not create the notebook.');
    } else {
      fetchNotebooks();
      setNewNotebookModal(false);
      setInputName('');
    }
  };

  const rows = [];
  for (let i = 0; i < notebooks.length; i += 2) {
    rows.push(notebooks.slice(i, i + 2));
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>ScanNote</Text>
      </View>

      <Text style={styles.subTitle}>My Notebooks</Text>
      <Text style={styles.resumeText}>
        {selectedId ? 'Long-press to select • Tap to open' : 'Tap to open • Long-press to select'}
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
                      styles.notebookBox,
                      selectedId === item.id && styles.notebookBoxSelected
                    ]}
                    // FIX 2: Toque abre o caderno (ou alterna seleção se já houver seleção)
                    onPress={() => handlePress(item)}
                    // Toque longo seleciona para editar/apagar
                    onLongPress={() => handleLongPress(item.id)}
                  >
                    <Text style={styles.notebookText}>{item.name}</Text>
                  </TouchableOpacity>
                ))}
                {row.length === 1 && (
                  <View style={[styles.notebookBox, { backgroundColor: 'transparent', elevation: 0, shadowOpacity: 0 }]} />
                )}
              </View>
            ))}
          </View>

          <View style={styles.actionButtonsInline}>
            <TouchableOpacity style={styles.inlineActionButton} onPress={handleDelete}>
              <Text style={styles.actionTextInline}>Delete</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.inlineActionButton} onPress={handleEdit}>
              <Text style={styles.actionTextInline}>Edit</Text>
            </TouchableOpacity>
          </View>

          {selectedId && (
            <TouchableOpacity
              style={{ alignSelf: 'center', marginTop: 8, padding: 8 }}
              onPress={() => setSelectedId(null)}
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
        <TouchableOpacity
          style={styles.newFolderButton}
          onPress={() => { setInputName(''); setNewNotebookModal(true); }}
        >
          <Text style={styles.newFolderButtonText}>New Notebook</Text>
        </TouchableOpacity>
      </View>

      <Modal
        visible={newNotebookModal}
        transparent
        animationType="fade"
        onRequestClose={() => setNewNotebookModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalSheet}>
            <Text style={styles.modalTitle}>New Notebook</Text>
            <TextInput
              style={styles.modalInput}
              placeholder="Notebook name"
              placeholderTextColor="#94A3B8"
              value={inputName}
              onChangeText={setInputName}
              autoFocus
            />
            <TouchableOpacity style={styles.modalConfirmButton} onPress={handleNewNotebook}>
              <Text style={styles.modalConfirmText}>Create</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.modalCancelButton} onPress={() => setNewNotebookModal(false)}>
              <Text style={styles.modalCancelText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      <Modal
        visible={renameModal}
        transparent
        animationType="fade"
        onRequestClose={() => setRenameModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalSheet}>
            <Text style={styles.modalTitle}>Rename Notebook</Text>
            <TextInput
              style={styles.modalInput}
              placeholder="New name"
              placeholderTextColor="#94A3B8"
              value={inputName}
              onChangeText={setInputName}
              autoFocus
            />
            <TouchableOpacity style={styles.modalConfirmButton} onPress={handleRenameConfirm}>
              <Text style={styles.modalConfirmText}>Save</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.modalCancelButton} onPress={() => setRenameModal(false)}>
              <Text style={styles.modalCancelText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}
