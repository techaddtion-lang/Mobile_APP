import { Link } from "expo-router";
import { Image, Pressable, Text, View } from "react-native";
import type { Property } from "../../type";

export default function FeaturedCard({ property }: { property: Property }) {
  const image = property.images?.[0];

  return (
    <Link
      href={{ pathname: "/property/[id]", params: { id: property.id } }}
      asChild
    >
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`View ${property.title}`}
        className="mr-4 w-72 overflow-hidden rounded-2xl bg-white"
      >
        {image ? (
          <Image
            source={{ uri: image }}
            accessibilityLabel={property.title}
            className="h-40 w-full"
            resizeMode="cover"
          />
        ) : (
          <View className="h-40 w-full bg-gray-200" />
        )}
        <View className="gap-1 p-4">
          <Text className="font-bold text-gray-900">{property.title}</Text>
          <Text className="text-gray-500">
            {property.address}, {property.city}
          </Text>
          <Text className="font-bold text-blue-600">
            {property.price.toLocaleString()}
          </Text>
        </View>
      </Pressable>
    </Link>
  );
}
