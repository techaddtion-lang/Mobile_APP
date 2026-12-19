import { Ionicons } from "@expo/vector-icons";
import { Link } from "expo-router";
import { Image, Pressable, Text, View } from "react-native";
import { useSavedProperty } from "../hooks/useSavedProperty";
import type { Property } from "../../type";

interface PropertyCardProps {
  property: Property;
  onUnsave?: () => void;
  showSave?: boolean;
}

export default function PropertyCard({
  property,
  onUnsave,
  showSave = false,
}: PropertyCardProps) {
  const image = property.images?.[0];

  return (
    <View className="mb-4 overflow-hidden rounded-2xl bg-white">
      <Link
        href={{ pathname: "/property/[id]", params: { id: property.id } }}
        asChild
      >
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`View ${property.title}`}
        >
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
        </Pressable>
      </Link>
      {showSave && (
        <SaveButton propertyId={property.id} onUnsave={onUnsave} />
      )}
    </View>
  );
}

function SaveButton({
  propertyId,
  onUnsave,
}: {
  propertyId: string;
  onUnsave?: () => void;
}) {
  const { isSaved, saveLoading, toggleSave } = useSavedProperty(
    propertyId,
    onUnsave
  );

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={isSaved ? "Remove saved property" : "Save property"}
      disabled={saveLoading}
      onPress={() => void toggleSave()}
      className="absolute right-3 top-3 h-10 w-10 items-center justify-center rounded-full bg-white"
    >
      <Ionicons
        name={isSaved ? "heart" : "heart-outline"}
        size={22}
        color={isSaved ? "#EF4444" : "#6B7280"}
      />
    </Pressable>
  );
}
