// utils/permissions.js
import * as Camera from 'expo-camera';
import * as ImagePicker from 'expo-image-picker';

export const requestCameraPermissions = async () => {
  const { status } = await Camera.requestCameraPermissionsAsync();
  return status === 'granted';
};

export const requestGalleryPermissions = async () => {
  const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
  return status === 'granted';
};
