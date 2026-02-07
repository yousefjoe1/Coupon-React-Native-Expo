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
export const featuredStores = [
    {
        id: '1',
        name: 'أمازون',
        image: 'https://like4card.fra1.cdn.digitaloceanspaces.com/catalog/categories/1140x800/511.webp',
        link: 'https://amazon.com',
    },
    {
        id: '2',
        name: 'نون',
        image: 'https://like4card.fra1.cdn.digitaloceanspaces.com/catalog/categories/1140x800/511.webp',
        link: 'https://noon.com',
    },
    {
        id: '3',
        name: 'نمشي',
        image: 'https://namshi-res.cloudinary.com/image/upload/v1/assets/images/logos/namshi-logo.png',
        link: 'https://namshi.com',
    },
    {
        id: '4',
        name: 'H&M',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/H%26M-Logo.svg/1200px-H%26M-Logo.svg.png',
        link: 'https://hm.com',
    },
    {
        id: '5',
        name: 'شي إن',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/03/Shein-logo.svg/1280px-Shein-logo.svg.png',
        link: 'https://shein.com',
    },
    // المتاجر الجديدة
    {
        id: '6',
        name: 'إكسترا',
        image: 'https://www.extra.com/medias/sys_master/images/images/h0c/h1d/8825740427294.png',
        link: 'https://www.extra.com',
    },
    {
        id: '7',
        name: 'جرير',
        image: 'https://www.jarir.com/static/version1706527582/frontend/Jarir/default/ar_SA/images/logo.png',
        link: 'https://www.jarir.com',
    },
    {
        id: '8',
        name: 'تاجر', // أو ممكن تخليها نايكي مثلاً
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a6/Logo_NIKE.svg/1200px-Logo_NIKE.svg.png',
        link: 'https://nike.com',
    },
];

export const recommendedProducts = [
    {
        id: '1',
        name: 'سماعة Apple AirPods Pro (الجيل الثاني)',
        image: 'https://i.ytimg.com/vi/6jEdCtNfVow/maxresdefault.jpg',
        storeName: 'أمازون',
        link: 'https://amazon.com',
        price: '899 SAR'
    },
    {
        id: '2',
        name: 'ساعة شاومي Mi Band 8 الذكية',
        image: 'https://i.ytimg.com/vi/6jEdCtNfVow/maxresdefault.jpg',
        storeName: 'نون',
        link: 'https://noon.com',
        price: '149 SAR'
    },
    {
        id: '3',
        name: 'ماكينة حلاقة Philips Series 5000',
        image: 'https://i.ytimg.com/vi/6jEdCtNfVow/maxresdefault.jpg',
        storeName: 'إكسترا',
        link: 'https://extra.com',
        price: '299 SAR'
    },
    {
        id: '4',
        name: 'لوحة مفاتيح Logitech MX Mechanical',
        image: 'https://i.ytimg.com/vi/6jEdCtNfVow/maxresdefault.jpg',
        storeName: 'جرير',
        link: 'https://jarir.com',
        price: '650 SAR'
    },
];