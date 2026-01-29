import React, { useState } from 'react';
import {
    StyleSheet,
    Text,
    View,
    Image,
    TouchableOpacity,
    TextInput,
    ScrollView,
    Alert
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { MediaService } from '../services/media';
import { dbService } from '../services/database';

export function NuclearCard({ athlete, onClose, onSave }) {
    const [editedAthlete, setEditedAthlete] = useState(athlete || {
        id: `new-${Date.now()}`,
        name: 'New Recruit',
        handle: '@',
        sport: 'Football',
        position: 'Athlete',
        avatar: 'https://i.pravatar.cc/150',
        coverImage: 'https://images.unsplash.com/photo-1579952363873-27f3bde9be2e',
        stats: { speed: 85, strength: 70, iq: 60 }
    });

    const [hasChanges, setHasChanges] = useState(false);

    const updateField = (field, value) => {
        setEditedAthlete({ ...editedAthlete, [field]: value });
        setHasChanges(true);
    };

    const handleAvatarChange = async () => {
        const uri = await MediaService.pickImage();
        if (uri) {
            updateField('avatar', uri);
        }
    };

    const handleCoverChange = async () => {
        const uri = await MediaService.pickImage();
        if (uri) {
            updateField('coverImage', uri);
        }
    }

    const handleSave = async () => {
        try {
            // Save to Local DB via DatabaseService
            const target = {
                id: editedAthlete.id,
                athlete_id: editedAthlete.id, // Using same ID for simplicity in offline mode
                athlete: editedAthlete,
                notes: "Updated via Nuclear Card",
                status: "scouted"
            };

            await dbService.saveTarget(target, false);
            Alert.alert("Profile Saved", "Changes stored locally.");
            if (onSave) onSave();
        } catch (e) {
            Alert.alert("Error", "Failed to save profile.");
            console.error(e);
        }
    };

    return (
        <View style={styles.container}>
            <ScrollView showsVerticalScrollIndicator={false}>
                {/* Cover Image */}
                <TouchableOpacity onPress={handleCoverChange} style={styles.coverContainer}>
                    <Image source={{ uri: editedAthlete.coverImage }} style={styles.coverImage} />
                    <LinearGradient
                        colors={['transparent', 'rgba(2, 6, 23, 1)']}
                        style={styles.gradientOverlay}
                    />
                    <View style={styles.editBadge}>
                        <Text style={styles.editIcon}>📷 Edit Cover</Text>
                    </View>
                </TouchableOpacity>

                {/* Avatar & Header */}
                <View style={styles.headerContent}>
                    <TouchableOpacity onPress={handleAvatarChange}>
                        <Image source={{ uri: editedAthlete.avatar }} style={styles.avatar} />
                        <View style={styles.avatarEditBadge}>
                            <Text style={styles.editIcon}>✏️</Text>
                        </View>
                    </TouchableOpacity>

                    <TextInput
                        style={styles.nameInput}
                        value={editedAthlete.name}
                        onChangeText={(t) => updateField('name', t)}
                        placeholder="Full Name"
                        placeholderTextColor="#64748b"
                    />
                    <TextInput
                        style={styles.handleInput}
                        value={editedAthlete.handle}
                        onChangeText={(t) => updateField('handle', t)}
                        placeholder="@handle"
                        placeholderTextColor="#475569"
                    />

                    <View style={styles.tagsRow}>
                        <View style={styles.tag}><Text style={styles.tagText}>{editedAthlete.sport}</Text></View>
                        <View style={styles.tag}><Text style={styles.tagText}>{editedAthlete.position}</Text></View>
                    </View>
                </View>

                {/* Stats Section (Nuclear Stats) */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Nuclear Stats</Text>
                    <View style={styles.statRow}>
                        <Text style={styles.statLabel}>Speed</Text>
                        <View style={styles.statBarBg}>
                            <View style={[styles.statBarFill, { width: `${editedAthlete.stats?.speed || 50}%`, backgroundColor: '#3b82f6' }]} />
                        </View>
                        <Text style={styles.statValue}>{editedAthlete.stats?.speed}</Text>
                    </View>
                    <View style={styles.statRow}>
                        <Text style={styles.statLabel}>Strength</Text>
                        <View style={styles.statBarBg}>
                            <View style={[styles.statBarFill, { width: `${editedAthlete.stats?.strength || 50}%`, backgroundColor: '#ef4444' }]} />
                        </View>
                        <Text style={styles.statValue}>{editedAthlete.stats?.strength}</Text>
                    </View>
                    <View style={styles.statRow}>
                        <Text style={styles.statLabel}>Sport IQ</Text>
                        <View style={styles.statBarBg}>
                            <View style={[styles.statBarFill, { width: `${editedAthlete.stats?.iq || 50}%`, backgroundColor: '#10b981' }]} />
                        </View>
                        <Text style={styles.statValue}>{editedAthlete.stats?.iq}</Text>
                    </View>
                </View>

                {/* Bio / Scout Notes */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Scout Notes</Text>
                    <TextInput
                        style={styles.bioInput}
                        multiline
                        numberOfLines={4}
                        placeholder="Add notes about playing style, potential, and character..."
                        placeholderTextColor="#64748b"
                        value={editedAthlete.notes}
                        onChangeText={(t) => updateField('notes', t)}
                    />
                </View>

                <View style={{ height: 100 }} />
            </ScrollView>

            {/* Floating Action Buttons */}
            <View style={styles.fabContainer}>
                <TouchableOpacity style={styles.cancelButton} onPress={onClose}>
                    <Text style={styles.cancelText}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.saveButton, !hasChanges && styles.disabledButton]} onPress={handleSave} disabled={!hasChanges}>
                    <Text style={styles.saveText}>Save Offline</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#020617' },
    coverContainer: { height: 250, width: '100%', position: 'relative' },
    coverImage: { width: '100%', height: '100%' },
    gradientOverlay: { position: 'absolute', bottom: 0, left: 0, right: 0, height: 100 },
    editBadge: { position: 'absolute', top: 40, right: 20, backgroundColor: 'rgba(0,0,0,0.6)', padding: 8, borderRadius: 20 },
    editIcon: { color: 'white', fontSize: 12, fontWeight: 'bold' },

    headerContent: { alignItems: 'center', marginTop: -60, marginBottom: 20 },
    avatar: { width: 120, height: 120, borderRadius: 60, borderWidth: 4, borderColor: '#020617' },
    avatarEditBadge: { position: 'absolute', bottom: 0, right: 0, backgroundColor: '#3b82f6', width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: '#020617' },

    nameInput: { fontSize: 24, fontWeight: 'bold', color: 'white', marginTop: 12, textAlign: 'center', minWidth: 200 },
    handleInput: { fontSize: 16, color: '#94a3b8', marginTop: 4, textAlign: 'center' },

    tagsRow: { flexDirection: 'row', gap: 8, marginTop: 16 },
    tag: { backgroundColor: '#1e293b', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 100, borderWidth: 1, borderColor: '#334155' },
    tagText: { color: '#e2e8f0', fontSize: 12, fontWeight: '600' },

    section: { padding: 20 },
    sectionTitle: { color: '#94a3b8', fontSize: 12, fontWeight: 'bold', textTransform: 'uppercase', marginBottom: 16, letterSpacing: 1 },
    statRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
    statLabel: { width: 70, color: '#e2e8f0', fontWeight: '500' },
    statBarBg: { flex: 1, height: 8, backgroundColor: '#1e293b', borderRadius: 4, marginHorizontal: 12 },
    statBarFill: { height: '100%', borderRadius: 4 },
    statValue: { width: 30, color: 'white', fontWeight: 'bold', textAlign: 'right' },

    bioInput: { backgroundColor: '#1e293b', borderRadius: 12, padding: 16, color: 'white', textAlignVertical: 'top', minHeight: 120 },

    fabContainer: { position: 'absolute', bottom: 40, left: 20, right: 20, flexDirection: 'row', gap: 12 },
    cancelButton: { flex: 1, backgroundColor: '#1e293b', padding: 16, borderRadius: 12, alignItems: 'center', borderWidth: 1, borderColor: '#334155' },
    cancelText: { color: 'white', fontWeight: '600' },
    saveButton: { flex: 2, backgroundColor: '#3b82f6', padding: 16, borderRadius: 12, alignItems: 'center' },
    disabledButton: { opacity: 0.5 },
    saveText: { color: 'white', fontWeight: 'bold', fontSize: 16 }
});
