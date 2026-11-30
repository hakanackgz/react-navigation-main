import React from 'react'
import { NavigationContainer } from '@react-navigation/native'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import RootNavigator from './src/navigators/RootNavigator'

const App = () => {
  return (
    <SafeAreaProvider>
      {/* Bütün navigatörlerin en dışında NavigationContainer olmak zorundadır */}
      <NavigationContainer>
        <RootNavigator />
      </NavigationContainer>
    </SafeAreaProvider>
  )
}

export default App
