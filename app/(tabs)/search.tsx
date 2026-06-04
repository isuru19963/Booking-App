import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { SearchBar } from '@/components/ui/SearchBar';
import { SectionHeader } from '@/components/SectionHeader';
import { ServiceCard } from '@/components/ServiceCard';
import { spacing } from '@/constants/typography';
import { useAppTheme } from '@/hooks/useAppTheme';
import { searchServices, SERVICES } from '@/utils/data';

export default function SearchTabScreen() {
  const { colors } = useAppTheme();
  const [query, setQuery] = useState('');
  const results = useMemo(
    () => (query.trim() ? searchServices(query) : SERVICES),
    [query]
  );

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]} edges={['top']}>
      <View style={styles.pad}>
        <SearchBar value={query} onChangeText={setQuery} placeholder="Search services, staff..." />
        <SectionHeader title="All services" subtitle={`${results.length} found`} />
        {results.map((s) => (
          <ServiceCard key={s.id} service={s} onPress={() => router.push(`/service/${s.id}`)} />
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  pad: { padding: spacing.md, flex: 1 },
});
