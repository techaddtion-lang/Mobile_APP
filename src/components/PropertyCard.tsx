import { Image, Text, View } from "react-native";
import type { Property } from "../../type";

export default function PropertyCard({ property }: { property: Property }) {
  const image = property.images?.[0];

  return (
    <View className="mb-4 overflow-hidden rounded-2xl bg-white">
      {image ? (
        <Image
          source={{ uri: image }}
          accessibilityLabel={property.title}
          className="h-48 w-full"
          resizeMode="cover"
        />
      ) : (
        <View className="h-48 w-full bg-gray-200" />
      )}
      <View className="gap-1 p-4">
        <Text className="text-base font-bold text-gray-900">
          {property.title}
        </Text>
        <Text className="text-gray-500">
          {property.address}, {property.city}
        </Text>
        <Text className="font-bold text-blue-600">
          {property.price.toLocaleString()}
        </Text>
        <Text className="text-sm text-gray-500">
          {property.bedrooms} beds · {property.bathrooms} baths ·{" "}
          {property.area_sqft.toLocaleString()} sq ft
        </Text>
      </View>
    </View>
  );
}
