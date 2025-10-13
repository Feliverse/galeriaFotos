import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  StyleSheet, 
  Alert,
  FlatList,
  Image 
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { Ionicons } from '@expo/vector-icons';
import ImageViewerModal from './ImageViewerModal';

export default function GalleryScreen({ photos, onPhotosUpdate }) {
  const [selectedPhotos, setSelectedPhotos] = useState([]);

  const pickImage = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsMultipleSelection: true,
        aspect: [4, 3],
        quality: 0.8,
      });

      if (!result.canceled && result.assets) {
        const newPhotos = result.assets.map(asset => asset.uri);
        onPhotosUpdate([...photos, ...newPhotos]);
        Alert.alert('Éxito', `${newPhotos.length} fotos agregadas`);
      }
    } catch (error) {
      Alert.alert('Error', 'No se pudieron seleccionar las fotos');
    }
  };

  return (
    <View style={styles.container}>
      {/* Controles superiores */}
      <View style={styles.header}>
        <Text style={styles.title}>Mi Galería</Text>
        <TouchableOpacity style={styles.addButton} onPress={pickImage}>
          <Ionicons name="add" size={24} color="white" />
          <Text style={styles.addButtonText}>Agregar Fotos</Text>
        </TouchableOpacity>
      </View>

      {/* Lista de fotos */}
      <View style={styles.gallery}>
        {photos.length === 0 ? (
          <View style={styles.emptyState}>
            <Ionicons name="images" size={64} color="#ccc" />
            <Text style={styles.emptyStateText}>
              No hay fotos en tu galería
            </Text>
            <Text style={styles.emptyStateSubtext}>
              Toma una foto o selecciona de tu galería
            </Text>
          </View>
        ) : (
          <Text style={styles.photoCount}>
            {photos.length} foto{photos.length !== 1 ? 's' : ''}
          </Text>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'white' },
  header: { 
    flexDirection: 'row', 
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#eee'
  },
  title: { fontSize: 24, fontWeight: 'bold' },
  addButton: { 
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#007AFF',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  addButtonText: { color: 'white', marginLeft: 6, fontWeight: '600' },
  gallery: { flex: 1 },
  emptyState: { 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center',
    padding: 40
  },
  emptyStateText: { 
    fontSize: 18, 
    color: '#666', 
    marginTop: 16,
    textAlign: 'center'
  },
  emptyStateSubtext: { 
    fontSize: 14, 
    color: '#999', 
    marginTop: 8,
    textAlign: 'center'
  },
  photoCount: {
    padding: 16,
    color: '#666',
    fontWeight: '600'
  }
});
