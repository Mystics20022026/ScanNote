import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, ScrollView, StatusBar, Text, TouchableOpacity, View } from 'react-native';
import { supabase } from '../lib/supabase';
import { styles } from './styles/index.styles';

export default function Home() {
  const router = useRouter();
  const [notes, setNotes] = useState([]);
  const [notebooks, setNotebooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedNote, setSelectedNote] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    const [notesRes, notebooksRes] = await Promise.all([
      supabase.from('notas').select('*').eq('user_id', user.id).order('created_at', { ascending: false }),
      supabase.from('notebooks').select('*').eq('user_id', user.id).order('created_at', { ascending: false }),
    ]);

    setNotes(notesRes.data || []);
    setNotebooks(notebooksRes.data || []);
    setLoading(false);
  };

  const handleDeleteNote = async (noteId) => {
    Alert.alert(
      'Delete Note',
      'Are you sure you want to delete this note? This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            const { error } = await supabase.from('notas').delete().eq('id', noteId);

            if (error) {
              Alert.alert('Error', 'Could not delete the note.');
            } else {
              setSelectedNote(null);
              fetchData();
            }
          },
        },
      ]
    );
  };

  const handleLogout = async () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: async () => {
            await supabase.auth.signOut();
            router.replace('/login');
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />

      <View style={styles.header}>
        <Text style={styles.headerTitle}>ScanNote</Text>

        <TouchableOpacity onPress={() => router.push("/profile")}>
          <Text style={styles.headerLink}>Profile</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={handleLogout}>
          <Text style={styles.headerLink}>Logout</Text>
        </TouchableOpacity>
      </View>

      {loading ? (
        <ActivityIndicator size="large" color="#2544AD" style={styles.loading} />
      ) : (
        <ScrollView contentContainerStyle={styles.scrollContent}>

          <Text style={styles.sectionTitle}>QUICK ACTIONS</Text>

          <View style={styles.quickActionsContainer}>
            <TouchableOpacity
              onPress={() => router.push('/new-note')}
              style={styles.quickActionCard}
            >
              <Text style={styles.quickActionEmoji}>✦</Text>
              <Text style={styles.quickActionText} numberOfLines={1}>New Note</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => router.push('/camera')}
              style={styles.quickActionCard}
            >
              <Text style={styles.quickActionEmoji}>⌖</Text>
              <Text style={styles.quickActionText} numberOfLines={1}>Scan</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => router.push('/new-notebook')}
              style={styles.quickActionCard}
            >
              <Text style={styles.quickActionEmoji}>⧉</Text>
              <Text style={styles.quickActionText} numberOfLines={1}>New Notebook</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>NOTEBOOKS</Text>
            <TouchableOpacity onPress={() => router.push('/notebooks')}>
              <Text style={styles.seeAllText}>See all</Text>
            </TouchableOpacity>
          </View>

          {notebooks.length === 0 ? (
            <Text style={styles.emptyText}>
              You don't have any notebooks yet.
            </Text>
          ) : (
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.notebooksScroll}>
              {notebooks.map((nb) => (
                <TouchableOpacity
                  key={nb.id}
                  onPress={() => router.push({ pathname: '/notes', params: { notebookId: nb.id, notebookName: nb.name } })}
                  style={styles.notebookCard}
                >
                  <Text style={styles.notebookEmoji}>⧉</Text>
                  <Text style={styles.notebookTitle} numberOfLines={1}>
                    {nb.name}
                  </Text>
                  <Text style={styles.notebookDescription} numberOfLines={2}>
                    {nb.description || 'No description'}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          )}

          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>RECENT NOTES</Text>
            {selectedNote && (
              <TouchableOpacity onPress={() => handleDeleteNote(selectedNote)}>
                <Text style={styles.deleteText}>Delete</Text>
              </TouchableOpacity>
            )}
          </View>

          {notes.length === 0 ? (
            <Text style={styles.emptyText}>
              You don't have any notes yet.
            </Text>
          ) : (
            notes.map((note) => (
              <TouchableOpacity
                key={note.id}
                onPress={() => router.push({ pathname: '/edit-note', params: { noteId: note.id } })}
                onLongPress={() => setSelectedNote(selectedNote === note.id ? null : note.id)}
                style={[
                  styles.noteCard,
                  selectedNote === note.id ? styles.noteCardSelected : styles.noteCardDefault
                ]}
              >
                <Text style={[
                  styles.noteTitle,
                  { color: selectedNote === note.id ? '#fff' : '#1E2937' }
                ]}>
                  {note.title}
                </Text>
                <Text style={[
                  styles.noteContent,
                  { color: selectedNote === note.id ? '#CBD5E1' : '#555' }
                ]} numberOfLines={2}>
                  {note.content}
                </Text>
              </TouchableOpacity>
            ))
          )}

        </ScrollView>
      )}

      <View style={styles.fixedButtonContainer}>
        <TouchableOpacity
          onPress={() => router.push('/camera')}
          style={styles.fixedButton}
        >
          <Text style={styles.fixedButtonText}>
             Detect Text
          </Text>
        </TouchableOpacity>
      </View>

    </View>
  );
}