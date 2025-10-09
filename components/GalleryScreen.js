import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  StyleSheet, 
  Alert,
  Image 
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { Ionicons } from '@expo/vector-icons';

export default function GalleryScreen({ photos, onPhotosUpdate }) {
  const [selectedPhotos, setSelectedPhotos] = useState([]);
  
  const handlePhotoSelect = (photo) => {
  setSelectedPhotos(prev => 
    prev.includes(photo) 
      ? prev.filter(p => p !== photo)
      : [...prev, photo]
  );
};

const handlePhotoPress = (photo) => {
  // Aquí podrías navegar a una pantalla de vista previa
  Alert.alert('Foto', 'Vista previa de la foto');
};

const deleteSelectedPhotos = () => {
  if (selectedPhotos.length > 0) {
    Alert.alert(
      'Eliminar fotos',
      `¿Eliminar ${selectedPhotos.length} foto${selectedPhotos.length !== 1 ? 's' : ''}?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        { 
          text: 'Eliminar', 
          style: 'destructive',
          onPress: () => {
            const updatedPhotos = photos.filter(photo => 
              !selectedPhotos.includes(photo)
            );
            onPhotosUpdate(updatedPhotos);
            setSelectedPhotos([]);
          }
        }
      ]
    );
  }
};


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

// components/GalleryScreen.js - Grid de fotos
const GalleryGrid = ({ photos, selectedPhotos, onPhotoSelect, onPhotoPress }) => {
  return (
    <View style={styles.grid}>
      {photos.map((photo, index) => {
        const isSelected = selectedPhotos.includes(photo);
        
        return (
          <TouchableOpacity 
            key={index}
            style={styles.photoContainer}
            onPress={() => onPhotoPress(photo)}
            onLongPress={() => onPhotoSelect(photo)}
            delayLongPress={200}
          >
            <Image source={{ uri: photo }} style={styles.photo} />
            
            {isSelected && (
              <View style={styles.selectedOverlay}>
                <Ionicons name="checkmark-circle" size={24} color="#007AFF" />
              </View>
            )}
          </TouchableOpacity>
        );
      })}
    </View>
  );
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
      <Text style={styles.emptyStateText}>No hay fotos en tu galería</Text>
      <Text style={styles.emptyStateSubtext}>
        Toma una foto o selecciona de tu galería
      </Text>
    </View>
  ) : (
    <>
      <View style={styles.galleryHeader}>
        <Text style={styles.photoCount}>
          {photos.length} foto{photos.length !== 1 ? 's' : ''}
          {selectedPhotos.length > 0 && ` · ${selectedPhotos.length} seleccionadas`}
        </Text>
        
        {selectedPhotos.length > 0 && (
          <TouchableOpacity onPress={deleteSelectedPhotos}>
            <Ionicons name="trash" size={24} color="#FF3B30" />
          </TouchableOpacity>
        )}
      </View>
      
      <GalleryGrid
        photos={photos}
        selectedPhotos={selectedPhotos}
        onPhotoSelect={handlePhotoSelect}
        onPhotoPress={handlePhotoPress}
      />
    </>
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
  },

  grid: {
  flexDirection: 'row',
  flexWrap: 'wrap',
  padding: 4,
},
photoContainer: {
  width: '33.33%',
  padding: 4,
},
photo: {
  width: '100%',
  height: 120,
  borderRadius: 8,
},
selectedOverlay: {
  ...StyleSheet.absoluteFillObject,
  backgroundColor: 'rgba(0,122,255,0.3)',
  borderRadius: 8,
  justifyContent: 'center',
  alignItems: 'center',
},
galleryHeader: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: 16,
  borderBottomWidth: 1,
  borderBottomColor: '#eee',
}
});

