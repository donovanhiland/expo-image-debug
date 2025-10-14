import { Image } from 'expo-image';
import { router } from 'expo-router';
import { ScrollView, StyleSheet } from 'react-native';

import { Text, View } from '@/components/Themed';
import imageData from '../../images.json';

export default function TabOneScreen() {
  const firstHalf = imageData.images.slice(0, Math.ceil(imageData.images.length / 2));

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Tab One - Image Debug ({firstHalf.length} images)</Text>
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        {firstHalf.map((imageUri, index) => (
          <Image
            key={index}
            source={imageUri}
            style={styles.image}
            // contentFit="cover"
            // transition={1000}
            onLoadStart={() => {
              console.log('load start', imageUri)
              router.push('/(tabs)/two');
            }}
            onLoadEnd={() => {
              console.log('load end', imageUri)
            }}
          />
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 50,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    alignItems: 'center',
  },
  image: {
    width: 300,
    height: 200,
    marginBottom: 20,
    borderRadius: 8,
  },
});
