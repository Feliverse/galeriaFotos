import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function App() {
  const [activeTab, setActiveTab] = useState('gallery');

  return (
    <View style={styles.container}>
      {/* Contenido de la pantalla */}
      <View style={styles.content}>
        {activeTab === 'gallery' && <Text>Galería</Text>}
        {activeTab === 'camera' && <Text>Cámara</Text>}
      </View>
      
      {/* Navegación inferior */}
      <View style={styles.tabBar}>
        <TouchableOpacity 
          style={styles.tab}
          onPress={() => setActiveTab('gallery')}
        >
          <Ionicons 
            name="images" 
            size={24} 
            color={activeTab === 'gallery' ? '#007AFF' : '#666'} 
          />
          <Text style={[
            styles.tabText, 
            activeTab === 'gallery' && styles.activeTabText
          ]}>Galería</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.tab}
          onPress={() => setActiveTab('camera')}
        >
          <Ionicons 
            name="camera" 
            size={24} 
            color={activeTab === 'camera' ? '#007AFF' : '#666'} 
          />
          <Text style={[
            styles.tabText, 
            activeTab === 'camera' && styles.activeTabText
          ]}>Cámara</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  content: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  tabBar: { 
    flexDirection: 'row', 
    backgroundColor: 'white',
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: '#eee'
  },
  tab: { flex: 1, alignItems: 'center' },
  tabText: { fontSize: 12, marginTop: 4, color: '#666' },
  activeTabText: { color: '#007AFF', fontWeight: 'bold' }
});
