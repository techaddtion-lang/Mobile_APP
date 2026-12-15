import {Text, View } from "react-native";
import {SafeAreaView} from "react-native-safe-area-context";
export default function  Create() {
  return (
    <SafeAreaView className="flex-1 items-center justify-center bg-white dark:bg-black ">
      <View className="flex-1 items-center justify-center bg-white dark:bg-black ">      
         <Text className="text-lg font-bold"> Add Property </Text>
      </View>
    </SafeAreaView>
  );
}