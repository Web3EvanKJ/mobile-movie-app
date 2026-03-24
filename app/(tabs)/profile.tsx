import { images } from "@/constants/images";
import { Image, Text, View } from "react-native";
const profile = () => {
  return (
    <View className="bg-primary flex-1">
      <Image source={images.bg} className="absolute w-full z-0" />
      <View className="min-h-screen flex justify-center items-center gap-1">
        <Text className="text-light-200 font-bold text-4xl">Coming Soon</Text>
        <Text className="text-light-300 font-bold text-l">
          (Profile Section)
        </Text>
      </View>
    </View>
  );
};
export default profile;
