import { CouponItem, SliderItem } from "@/types";

export const sliderData: SliderItem[] = [
    {
        id: '1',
        title: 'Summer Flash Sale - 50% OFF',
        image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?q=80&w=800&auto=format&fit=crop',
        type: 'internal',
        link: '/(tabs)/index', // تأكد من اسم المسار عندك
    },
    {
        id: '2',
        title: 'Explore New Gadgets',
        image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?q=80&w=800&auto=format&fit=crop',
        type: 'external',
        link: 'https://www.amazon.com',
    },
    {
        id: '3',
        title: 'Exclusive Coffee Deals',
        image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=800&auto=format&fit=crop',
        type: 'internal',
        link: '/(main)/search',
    },
    {
        id: '4',
        title: 'Best Fashion Offers',
        image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=800&auto=format&fit=crop',
        type: 'external',
        link: 'https://www.noon.com',
    },
];

export const couponsData: CouponItem[] = [
    {
        id: '1',
        storeName: 'Amazon',
        discount: '20% OFF',
        code: 'AMZ20',
        expiryDate: '2024-12-31',
        logo: 'https://logo.clearbit.com/amazon.com',
    },
    {
        id: '2',
        storeName: 'Noon',
        discount: '15% OFF',
        code: 'NOON15',
        expiryDate: '2024-11-20',
        logo: 'https://logo.clearbit.com/noon.com',
    },
    {
        id: '3',
        storeName: 'H&M',
        discount: '30% OFF',
        code: 'HM30',
        expiryDate: '2024-10-15',
        logo: 'https://logo.clearbit.com/hm.com',
    },
    {
        id: '4',
        storeName: 'Adidas',
        discount: '10% OFF',
        code: 'ADI10',
        expiryDate: '2024-12-01',
        logo: 'https://logo.clearbit.com/adidas.com',
    },
];