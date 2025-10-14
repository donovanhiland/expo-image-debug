import { Image } from 'expo-image';
import { ScrollView, StyleSheet } from 'react-native';

import { Text, View } from '@/components/Themed';
import imageData from '../../images.json';

export default function TabTwoScreen() {
  const secondHalf = imageData.images.slice(Math.ceil(imageData.images.length / 2));

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Tab Two - Image Debug ({secondHalf.length} images)</Text>
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        {secondHalf.map((imageUri, index) => (
          <Image
            key={index}
            source={imageUri}
            style={styles.image}
            // contentFit="cover"
            // transition={1000}
            onLoadStart={() => {
              console.log('load start 2', imageUri)
            }}
            onLoadEnd={() => {
              console.log('load end 2', imageUri)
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
