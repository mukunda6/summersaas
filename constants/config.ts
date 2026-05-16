import { Platform } from 'react-native';

const DEV_IP = '192.168.29.27';
export const API_URL = Platform.OS === 'web' 
  ? 'http://localhost:5000/api' 
  : `http://${DEV_IP}:5000/api`;
