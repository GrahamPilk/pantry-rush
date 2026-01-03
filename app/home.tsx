// app/home.tsx
// Home screen with Play button (bottom left)

import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    Alert,
    Modal,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';
import { useAuth } from '../context/AuthContext';

export default function HomeScreen() {
  const { user, signOut } = useAuth();
  const router = useRouter();
  const [showPlayMenu, setShowPlayMenu] = useState(false);
  const [showJoinModal, setShowJoinModal] = useState(false);
  const [roomCode, setRoomCode] = useState('');

  const handleSignOut = async () => {
    try {
      await signOut();
      router.replace('/');
    } catch (error: any) {
      Alert.alert('Error', error.message);
    }
  };

  const handleQuickMatch = () => {
    setShowPlayMenu(false);
    // TODO: Implement quick match (Phase 4)
    Alert.alert('Quick Match', 'Finding opponents... (Coming soon!)');
  };

  const handlePlayWithFriends = () => {
    setShowPlayMenu(false);
    // TODO: Navigate to friends list (Phase 5)
    Alert.alert('Play with Friends', 'Friends list coming soon!');
  };

  const handleCreateRoom = () => {
    setShowPlayMenu(false);
    // TODO: Create private room (Phase 4)
    Alert.alert('Create Room', 'Creating private room... (Coming soon!)');
  };

  const handleJoinRoom = () => {
    setShowPlayMenu(false);
    setShowJoinModal(true);
  };

  const joinRoomWithCode = () => {
    if (!roomCode.trim()) {
      Alert.alert('Error', 'Please enter a room code');
      return;
    }
    // TODO: Join room by code (Phase 4)
    Alert.alert('Join Room', `Joining room ${roomCode}... (Coming soon!)`);
    setShowJoinModal(false);
    setRoomCode('');
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.welcomeText}>Welcome back,</Text>
          <Text style={styles.username}>{user?.displayName || 'Chef'}</Text>
        </View>
        <TouchableOpacity style={styles.signOutButton} onPress={handleSignOut}>
          <Text style={styles.signOutText}>Sign Out</Text>
        </TouchableOpacity>
      </View>

      {/* Main Content */}
      <View style={styles.mainContent}>
        <Text style={styles.title}>Pantry Rush</Text>
        <Text style={styles.description}>
          Complete recipes, collect ingredients, and become the ultimate chef!
        </Text>
      </View>

      {/* Navigation Buttons (Top Right Area) */}
      <View style={styles.navButtons}>
        <TouchableOpacity 
          style={styles.navButton}
          onPress={() => Alert.alert('Friends', 'Coming in Phase 5!')}
        >
          <Text style={styles.navButtonText}>👥 Friends</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.navButton}
          onPress={() => Alert.alert('Profile', 'Coming in Phase 11!')}
        >
          <Text style={styles.navButtonText}>👤 Profile</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.navButton}
          onPress={() => Alert.alert('Settings', 'Coming in Phase 12!')}
        >
          <Text style={styles.navButtonText}>⚙️ Settings</Text>
        </TouchableOpacity>
      </View>

      {/* Play Button (Bottom Left) */}
      <TouchableOpacity
        style={styles.playButton}
        onPress={() => setShowPlayMenu(true)}
      >
        <Text style={styles.playButtonText}>▶ PLAY</Text>
      </TouchableOpacity>

      {/* Play Menu Modal */}
      <Modal
        visible={showPlayMenu}
        transparent
        animationType="fade"
        onRequestClose={() => setShowPlayMenu(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setShowPlayMenu(false)}
        >
          <View style={styles.playMenu}>
            <Text style={styles.menuTitle}>Choose Game Mode</Text>

            <TouchableOpacity style={styles.menuOption} onPress={handleQuickMatch}>
              <Text style={styles.menuOptionText}>⚡ Quick Match</Text>
              <Text style={styles.menuOptionDesc}>Find random opponents</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.menuOption} onPress={handlePlayWithFriends}>
              <Text style={styles.menuOptionText}>👥 Play with Friends</Text>
              <Text style={styles.menuOptionDesc}>Invite your friends</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.menuOption} onPress={handleCreateRoom}>
              <Text style={styles.menuOptionText}>🏠 Create Private Room</Text>
              <Text style={styles.menuOptionDesc}>Get a room code to share</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.menuOption} onPress={handleJoinRoom}>
              <Text style={styles.menuOptionText}>🔑 Join Room Code</Text>
              <Text style={styles.menuOptionDesc}>Enter a friend's code</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.cancelButton}
              onPress={() => setShowPlayMenu(false)}
            >
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>

      {/* Join Room Modal */}
      <Modal
        visible={showJoinModal}
        transparent
        animationType="slide"
        onRequestClose={() => setShowJoinModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.joinModal}>
            <Text style={styles.joinTitle}>Enter Room Code</Text>
            
            <TextInput
              style={styles.roomCodeInput}
              placeholder="ABC123"
              placeholderTextColor="#999"
              value={roomCode}
              onChangeText={setRoomCode}
              autoCapitalize="characters"
              maxLength={6}
            />

            <TouchableOpacity style={styles.joinButton} onPress={joinRoomWithCode}>
              <Text style={styles.joinButtonText}>Join Room</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.cancelButton}
              onPress={() => {
                setShowJoinModal(false);
                setRoomCode('');
              }}
            >
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a1a',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    paddingTop: 60,
  },
  welcomeText: {
    fontSize: 16,
    color: '#888',
  },
  username: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  signOutButton: {
    paddingHorizontal: 15,
    paddingVertical: 8,
    backgroundColor: '#2a2a2a',
    borderRadius: 8,
  },
  signOutText: {
    color: '#ff6b35',
    fontSize: 14,
  },
  mainContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 10,
  },
  description: {
    fontSize: 16,
    color: '#888',
    textAlign: 'center',
    maxWidth: 300,
  },
  navButtons: {
    position: 'absolute',
    top: 120,
    right: 20,
    gap: 10,
  },
  navButton: {
    backgroundColor: '#2a2a2a',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#333',
  },
  navButtonText: {
    color: '#fff',
    fontSize: 16,
  },
  playButton: {
    position: 'absolute',
    bottom: 40,
    left: 20,
    backgroundColor: '#ff6b35',
    paddingHorizontal: 40,
    paddingVertical: 20,
    borderRadius: 15,
    shadowColor: '#ff6b35',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  playButtonText: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  playMenu: {
    backgroundColor: '#2a2a2a',
    borderRadius: 20,
    padding: 20,
    width: '85%',
    maxWidth: 400,
  },
  menuTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 20,
    textAlign: 'center',
  },
  menuOption: {
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#333',
  },
  menuOptionText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  menuOptionDesc: {
    fontSize: 14,
    color: '#888',
  },
  cancelButton: {
    marginTop: 10,
    padding: 15,
    alignItems: 'center',
  },
  cancelButtonText: {
    color: '#888',
    fontSize: 16,
  },
  joinModal: {
    backgroundColor: '#2a2a2a',
    borderRadius: 20,
    padding: 30,
    width: '85%',
    maxWidth: 400,
  },
  joinTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 20,
    textAlign: 'center',
  },
  roomCodeInput: {
    backgroundColor: '#1a1a1a',
    borderRadius: 10,
    padding: 15,
    fontSize: 24,
    color: '#fff',
    textAlign: 'center',
    borderWidth: 1,
    borderColor: '#333',
    marginBottom: 20,
    letterSpacing: 4,
  },
  joinButton: {
    backgroundColor: '#ff6b35',
    borderRadius: 10,
    padding: 15,
    alignItems: 'center',
  },
  joinButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});