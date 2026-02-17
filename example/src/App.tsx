import { SafeAreaView } from 'react-native';
import { Button } from 'rn-simple-buttons';

export default function App() {
  return (
    <SafeAreaView style={{ padding: 20 }}>
      <Button
        title="Primary Button"
        onPress={() => console.log('Pressed Primary')}
        variant="primary"
        size="medium"
      />

      <Button
        title="Secondary Button"
        onPress={() => console.log('Pressed Secondary')}
        variant="secondary"
        size="large"
      />

      <Button
        title="Disabled Button"
        disabled
        onPress={() => console.log('Pressed Disabled')}
      />

      <Button
        title="Loading Button"
        loading
        onPress={() => console.log('Pressed Loading')}
      />
    </SafeAreaView>
  );
}
