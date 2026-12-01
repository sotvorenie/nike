import type {MenuLink, MenuLinkFull, MenuLinkWithIcon} from "~/types/menuLink.ts";

import FacebookIcon from "~/components/icons/socials/FacebookIcon.vue";
import InstagramIcon from "~/components/icons/socials/InstagramIcon.vue";
import TwitterIcon from "~/components/icons/socials/TwitterIcon.vue";
import YouTubeIcon from "~/components/icons/socials/YouTubeIcon.vue";
import LocationIcon from "~/components/icons/LocationIcon.vue";

export const footerMainLinks: MenuLink[] = [
    {
        id: 1,
        label: 'Find a store',
        href: '#',
    },
    {
        id: 2,
        label: 'Nike journal',
        href: '#',
    },
    {
        id: 3,
        label: 'Become a member',
        href: '#',
    },
    {
        id: 4,
        label: 'Feedback',
        href: '#',
    },
    {
        id: 5,
        label: 'Promo codes',
        href: '#',
    },
]

export const footerGetHelpLinks: MenuLink[] = [
    {
        id: 1,
        label: 'Order Status',
        href: '#',
    },
    {
        id: 2,
        label: 'Shipping and Delivery',
        href: '#',
    },
    {
        id: 3,
        label: 'Returns',
        href: '#',
    },
    {
        id: 4,
        label: 'Payment Options',
        href: '#',
    },
    {
        id: 5,
        label: 'Contact Us',
        href: '#',
    },
]

export const footerAboutNikeLinks: MenuLink[] = [
    {
        id: 1,
        label: 'News',
        href: '#',
    },
    {
        id: 2,
        label: 'Careers',
        href: '#',
    },
    {
        id: 3,
        label: 'Investors',
        href: '#',
    },
    {
        id: 4,
        label: 'Sustainability',
        href: '#',
    },
]

export const footerJoinUsLinks: MenuLink[] = [
    {
        id: 1,
        label: 'Nike App',
        href: '#',
    },
    {
        id: 2,
        label: 'Nike Run Club',
        href: '#',
    },
    {
        id: 3,
        label: 'Nike Training Club',
        href: '#',
    },
]

export const footerSocialLinks: MenuLinkWithIcon[] = [
    {
        id: 1,
        icon: FacebookIcon,
        href: '#',
    },
    {
        id: 2,
        icon: InstagramIcon,
        href: '#',
    },
    {
        id: 3,
        icon: TwitterIcon,
        href: '#',
    },
    {
        id: 4,
        icon: YouTubeIcon,
        href: '#',
    },
]

export const footerBottomMenuLinks: Array<MenuLink | MenuLinkFull> = [
    {
        id: 1,
        icon: LocationIcon,
        label: 'Australia',
        href: '#',
    },
    {
        id: 2,
        label: 'Guides',
        href: '#',
    },
    {
        id: 3,
        label: 'Terms of Use',
        href: '#',
    },
    {
        id: 4,
        label: 'Terms of Sale',
        href: '#',
    },
    {
        id: 5,
        label: 'Company Details',
        href: '#',
    },
    {
        id: 6,
        label: 'Modern Slavery Act',
        href: '#',
    },
    {
        id: 7,
        label: 'Privacy & Cookie Policy',
        href: '#',
    },
    {
        id: 8,
        label: 'Cookie Settings',
        href: '#',
    },
]