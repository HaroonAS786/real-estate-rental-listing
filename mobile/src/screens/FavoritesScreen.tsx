import React from 'react';
import {ScrollView} from 'react-native';
import {PropertyCard} from '../components/PropertyCard';
import {Screen, SectionTitle} from '../components/ui';
import {properties, Property} from '../data/demoData';

export function FavoritesScreen({
  openProperty,
}: {
  openProperty: (property: Property) => void;
}) {
  const favorites = [properties[0], properties[2], properties[4]];

  return (
    <Screen title="Saved">
      <ScrollView showsVerticalScrollIndicator={false}>
        <SectionTitle title="Favorite properties" />
        {favorites.map(property => (
          <PropertyCard key={property.id} property={property} onPress={() => openProperty(property)} />
        ))}
      </ScrollView>
    </Screen>
  );
}
