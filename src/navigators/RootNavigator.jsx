import React from 'react'
import DrawerNavigator from './DrawerNavigator'

// Uygulamanın en dış navigatörü.
// Yapı: Drawer -> (HOME) BottomTabs -> (HOME) MainStack
const RootNavigator = () => {
  return (
    // <BottomTabsNavigator />
    <DrawerNavigator />
  )
}

export default RootNavigator
