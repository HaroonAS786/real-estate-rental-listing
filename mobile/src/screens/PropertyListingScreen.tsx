import React from 'react';
import {ScrollView} from 'react-native';
import {PropertyCard} from '../components/PropertyCard';
import {Pill, Screen, SearchField, SectionTitle} from '../components/ui';
import {properties, Property} from '../data/demoData';

export function PropertyListingScreen({
  openProperty,
}: {
  openProperty: (property: Property) => void;
}) {
  return (
    <Screen title="Properties">
      <ScrollView showsVerticalScrollIndicator={false}>
        <SearchField placeholder="Search by location or property name" />
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <Pill label="All" selected />
          <Pill label="For sale" />
          <Pill label="For rent" />
          <Pill label="Short stay" />
          <Pill label="Featured" />
        </ScrollView>
        <SectionTitle title={`${properties.length} matching listings`} />
        {properties.map(property => (
          <PropertyCard key={property.id} property={property} onPress={() => openProperty(property)} />
        ))}
      </ScrollView>
    </Screen>
  );
}
