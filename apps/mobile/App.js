import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image, TouchableOpacity, ScrollView, Alert, Modal } from 'react-native';
import { useState, useEffect } from 'react';
import { dbService } from './services/database';
import { SyncService } from './services/sync';
import { MediaService } from './services/media';
import { NuclearCard } from './components/NuclearCard';

export default function App() {
  const [targets, setTargets] = useState([]);
  const [lastSync, setLastSync] = useState('Never');
  const [editingTarget, setEditingTarget] = useState(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    // Safety timeout to ensure layout
    setTimeout(() => setIsReady(true), 100);
    refreshTargets();
  }, []);

  const refreshTargets = async () => {
    try {
      const data = await dbService.getTargets();
      setTargets(data || []);
    } catch (e) {
      console.error("Failed to load targets", e);
    }
  };

  if (!isReady) {
    return (
      <View style={{ flex: 1, backgroundColor: '#020617', alignItems: 'center', justifyContent: 'center' }}>
        <Text style={{ color: 'white' }}>Loading App...</Text>
      </View>
    );
  }

  const handleCreateProfile = () => {
    // Open Nuclear Card with default new profile
    setEditingTarget({});
  };

  const handleEditTarget = (target) => {
    // Ideally map target data to Nuclear Card format
    // For now, passing raw
    setEditingTarget(target.athlete || target);
  };

  const handleSaveProfile = async () => {
    setEditingTarget(null);
    await refreshTargets();
  };

  const handleSync = async () => {
    const result = await SyncService.syncUp();
    if (result.success) {
      setLastSync(new Date().toLocaleTimeString());
      await refreshTargets();
      Alert.alert("Sync Complete", `Pushed ${result.count || 0} records.`);
    } else {
      Alert.alert("Sync Failed", "Could not reach server.");
    }
  };

  return (
    <View style={styles.container}>
      <Modal visible={!!editingTarget} animationType="slide" presentationStyle="pageSheet">
        {editingTarget && (
          <NuclearCard
            athlete={editingTarget.id ? editingTarget : null}
            onClose={() => setEditingTarget(null)}
            onSave={handleSaveProfile}
          />
        )}
      </Modal>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <View style={styles.iconContainer}>
            <Text style={styles.icon}>🏆</Text>
          </View>
          <Text style={styles.title}>Athlete Forge</Text>
          <Text style={styles.subtitle}>Mobile Field App</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Dashboard</Text>
          <View style={styles.statsRow}>
            <View style={styles.stat}>
              <Text style={styles.statValue}>{targets.length}</Text>
              <Text style={styles.statLabel}>Profiles</Text>
            </View>
            <View style={styles.stat}>
              <Text style={styles.statValue}>{targets.filter(t => !t._local_synced).length}</Text>
              <Text style={styles.statLabel}>Unsynced</Text>
            </View>
          </View>
          <Text style={styles.miniText}>Last Sync: {lastSync}</Text>
        </View>

        <View style={styles.actions}>
          <TouchableOpacity style={styles.button} onPress={handleCreateProfile}>
            <Text style={styles.buttonText}>+ New Nuclear Card</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.button, styles.syncButton]} onPress={handleSync}>
            <Text style={styles.buttonText}>🔄 Sync with Cloud</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.list}>
          <Text style={styles.sectionTitle}>Local Database</Text>
          {targets.slice(0, 5).map((t) => (
            <TouchableOpacity key={t.id} style={styles.card} onPress={() => handleEditTarget(t)}>
              <View style={styles.row}>
                {t.athlete?.avatar && <Image source={{ uri: t.athlete.avatar }} style={styles.miniAvatar} />}
                <View>
                  <Text style={styles.cardTitle}>{t.athlete?.name || t.athlete?.full_name || 'Unknown'}</Text>
                  <Text style={styles.cardSubtitle}>{t.athlete?.sport || 'Unspecified'}</Text>
                </View>
              </View>
              <View style={[styles.statusBadge, t._local_synced ? styles.synced : styles.pending]}>
                <Text style={styles.statusText}>{t._local_synced ? 'SYNCED' : 'LOCAL'}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

      </ScrollView>
      <StatusBar style="light" />
    </View>
  );
}
// Original code commented out for debugging...

const styles = StyleSheet.create({
  // ... existing styles ...
  container: { flex: 1, backgroundColor: '#020617' },
  content: { paddingTop: 80, paddingHorizontal: 20, paddingBottom: 40, alignItems: 'center' },
  header: { alignItems: 'center', marginBottom: 30 },
  iconContainer: { width: 64, height: 64, backgroundColor: '#3b82f6', borderRadius: 16, alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
  icon: { fontSize: 32 },
  title: { color: 'white', fontSize: 28, fontWeight: 'bold' },
  subtitle: { color: '#94a3b8', fontSize: 16 },
  section: { width: '100%', backgroundColor: 'rgba(30, 41, 59, 0.5)', padding: 20, borderRadius: 12, marginBottom: 20, borderWidth: 1, borderColor: '#334155' },
  sectionTitle: { color: '#e2e8f0', fontSize: 14, fontWeight: '600', marginBottom: 10, textTransform: 'uppercase', letterSpacing: 1 },
  statsRow: { flexDirection: 'row', justifyContent: 'space-around', marginBottom: 10 },
  stat: { alignItems: 'center' },
  statValue: { color: 'white', fontSize: 24, fontWeight: 'bold' },
  statLabel: { color: '#94a3b8', fontSize: 12 },
  miniText: { color: '#64748b', fontSize: 12, textAlign: 'center' },
  actions: { width: '100%', gap: 12, marginBottom: 20 },
  button: { backgroundColor: '#3b82f6', padding: 16, borderRadius: 8, alignItems: 'center' },
  syncButton: { backgroundColor: '#10b981' },
  buttonText: { color: 'white', fontWeight: 'bold', fontSize: 16 },
  list: { width: '100%' },
  card: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#1e293b', padding: 12, borderRadius: 8, marginBottom: 8 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  miniAvatar: { width: 40, height: 40, borderRadius: 20 },
  cardTitle: { color: 'white', fontWeight: '500' },
  cardSubtitle: { color: '#64748b', fontSize: 10 },
  statusBadge: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 4 },
  synced: { backgroundColor: 'rgba(16, 185, 129, 0.2)' },
  pending: { backgroundColor: 'rgba(245, 158, 11, 0.2)' },
  statusText: { color: 'white', fontSize: 10, fontWeight: 'bold' },
});
