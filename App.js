// App.js - Versión completa
import React, { useState } from 'react';
import { View, StyleSheet, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Ionicons } from '@expo/vector-icons';

import CameraScreen from './components/CameraScreen';
import GalleryScreen from './components/GalleryScreen';

const STORAGE_KEY = '@gallery_photos';

export default function App() {
  const [activeTab, setActiveTab] = useState('gallery');
  const [photos, setPhotos] = useState([]);

  // Cargar fotos al iniciar
  React.useEffect(() => {
    loadPhotos();
  }, []);

  const loadPhotos = async () => {
    try {
      const storedPhotos = await AsyncStorage.getItem(STORAGE_KEY);
      if (storedPhotos) {
        setPhotos(JSON.parse(storedPhotos));
      }
    } catch (error) {
      console.error('Error loading photos:', error);
    }
  };

  const savePhotos = async (newPhotos) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newPhotos));
      setPhotos(newPhotos);
    } catch (error) {
      console.error('Error saving photos:', error);
      Alert.alert('Error', 'No se pudieron guardar las fotos');
    }
  };

  const handlePhotoTaken = (photoUri) => {
    savePhotos([...photos, photoUri]);
    setActiveTab('gallery'); // Cambiar a galería después de tomar foto
  };

  const TabButton = ({ icon, title, isActive, onPress }) => (
    <TouchableOpacity 
      style={styles.tab}
      onPress={onPress}
    >
      <Ionicons 
        name={icon} 
        size={24} 
        color={isActive ? '#007AFF' : '#666'} 
      />
      <Text style={[
        styles.tabText, 
        isActive && styles.activeTabText
      ]}>
        {title}
      </Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* Contenido principal */}
      <View style={styles.content}>
        {activeTab === 'gallery' && (
          <GalleryScreen 
            photos={photos} 
            onPhotosUpdate={savePhotos} 
          />
        )}
        {activeTab === 'camera' && (
          <CameraScreen onPhotoTaken={handlePhotoTaken} />
        )}
      </View>
      
      {/* Barra de navegación */}
      <View style={styles.tabBar}>
        <TabButton
          icon="images"
          title="Galería"
          isActive={activeTab === 'gallery'}
          onPress={() => setActiveTab('gallery')}
        />
        <TabButton
          icon="camera"
          title="Cámara"
          isActive={activeTab === 'camera'}
          onPress={() => setActiveTab('camera')}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  content: { flex: 1 },
  tabBar: { 
    flexDirection: 'row', 
    backgroundColor: 'white',
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#eee',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 8,
  },
  tab: { 
    flex: 1, 
    alignItems: 'center',
    paddingVertical: 4,
  },
  tabText: { 
    fontSize: 12, 
    marginTop: 4, 
    color: '#666',
    fontWeight: '500'
  },
  activeTabText: { 
    color: '#007AFF', 
    fontWeight: 'bold' 
  }
});
