import CouponsSection from '@/components/common/CouponsSection'
import CustomSlider from '@/components/common/CustomSlider'
import FeaturedStores from '@/features/Home/FeaturedStores/FeaturedStores'
import ProductsSection from '@/features/Home/ProductsForYou/ProductsForYou'
import React from 'react'
import { ScrollView, StyleSheet } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

const Home = () => {
    return (
        <SafeAreaView style={{ flex: 1 }}>

            <ScrollView showsVerticalScrollIndicator={false}>
                <CustomSlider />
                <CouponsSection />
                <FeaturedStores />
                <ProductsSection />
            </ScrollView>
        </SafeAreaView>
    )
}

export default Home

const styles = StyleSheet.create({})