import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
    MapPin, Ruler, ArrowLeft,
    Globe, ChevronRight, ChevronDown, ChevronLeft,
    FileText, Phone, Mail, MessageSquare
} from 'lucide-react';
import { ProjectTabs } from '../components/ProjectTabs';
import { Link, useParams } from 'react-router-dom';
import { ProjectTeam } from '../components/ProjectTeam';
import { BookSiteVisitModal } from '../components/BookSiteVisitModal';
import { ContactModal } from '../components/ContactModal';

// @ts-ignore
import vmrdaLogo from '../components/figma/images/unnamed.png';
// @ts-ignore
import astraVideo1 from '../components/figma/images/astra1.mp4';
// @ts-ignore
import astraVideo2 from '../components/figma/images/astra2.mp4';
// @ts-ignore
import layoutFullPdf from '../components/figma/images/layoutfull.pdf';
// @ts-ignore
import iplpLayoutFullPdf from '../components/figma/images/IPLP LAYOUT PLANfull.pdf';
// @ts-ignore
import layoutCroppedPdf from '../components/figma/images/LAYOUT PLAN.pdf';
// @ts-ignore
import iplpLayoutCroppedPdf from '../components/figma/images/IPLP LAYOUT PLAN_cropped.pdf';
// @ts-ignore
import vmrdaLetterPdf from '../components/figma/images/VMRDA APPROVED LETTER.pdf';
// @ts-ignore
import plotSizesExcel from '../components/figma/images/final phase 1 plot sizes.xlsx';




const projectData = {
    'astra-valley': {
        name: 'ASTRA VALLEY',
        name1: 'Phase -I',
        developer: 'Shubha Nakshatra Developers',
        tagline: 'VMRDA Approved Open Plots Near Madugula',
        heroImage: 'https://raw.githubusercontent.com/BOINISRIHARI/Portfolio-Srihari/refs/heads/main/astra%20valley.jpeg',
        originalPrice: '₹7,500',
        currentPrice: '₹6,500',
        unit: 'Per Sq. Yard Only*',
        location: 'Sagaram Village, Madugula Mandal, Anakapalli District',
        distance: '+72 KM FROM VISAKHAPATNAM',
        isVmrda: true,
        phases: [
            { title: "PHASE I", details: "152-320 SQ.YARD", count: "162 PLOTS", originalPrice: "₹7,500", currentPrice: "₹6,500", image: "https://raw.githubusercontent.com/UddavGoshika/reales/refs/heads/main/phase1.jpeg" },
            { title: "PHASE II", details: "100 SQ.YARD", count: "70 PLOTS", originalPrice: "₹5,500", currentPrice: "₹4,500", image: "https://raw.githubusercontent.com/UddavGoshika/reales/refs/heads/main/phase2.jpeg" }
        ],
        overview: ' 2 days complimentary accommodation free per yearly (Single Plot). Experience the perfect blend of resort-style living and strategic investment. Astra Valley is a premium residential layout designed for those who seek tranquility without compromising on luxury and connectivity.',
        sqft: '100 SQ YDS / 150-320 ',
        amenities: [
            { image: 'https://raw.githubusercontent.com/BOINISRIHARI/Portfolio-Srihari/refs/heads/main/avenue%20plantation.webp', name: "Avenue Plantation" },
            { image: 'https://raw.githubusercontent.com/BOINISRIHARI/Portfolio-Srihari/refs/heads/main/parks%20and%20gardens.jpg', name: "Parks & Gardens" },
            { image: 'https://raw.githubusercontent.com/BOINISRIHARI/Portfolio-Srihari/refs/heads/main/compound%20wall.webp', name: "Compound Wall" },
            { image: 'https://raw.githubusercontent.com/BOINISRIHARI/Portfolio-Srihari/refs/heads/main/club%20house.avif', name: "Club House" },
            { image: 'https://raw.githubusercontent.com/BOINISRIHARI/Portfolio-Srihari/refs/heads/main/club%20membership.webp', name: "Club Membership" },
            { image: 'https://raw.githubusercontent.com/BOINISRIHARI/Portfolio-Srihari/refs/heads/main/swiming%20pool.jpg', name: "Swimming Pool" },
            { image: 'https://raw.githubusercontent.com/BOINISRIHARI/Portfolio-Srihari/refs/heads/main/rain%20dance.webp', name: "Rain Dance" },
            { image: 'https://raw.githubusercontent.com/BOINISRIHARI/Portfolio-Srihari/refs/heads/main/open%20kitchen.webp', name: "Open Kitchen" },
            { image: 'https://raw.githubusercontent.com/BOINISRIHARI/Portfolio-Srihari/refs/heads/main/security.jpg', name: "Security" },
            { image: 'https://raw.githubusercontent.com/BOINISRIHARI/Portfolio-Srihari/refs/heads/main/spot%20registration.png', name: "Spot Registration" },
            { image: 'https://img.freepik.com/premium-vector/loan-agreement-concept-illustration-suitable-landing-page-ui-web-app-intro-card-editorial_566886-11276.jpg', name: "Bank Loan Facility" },
            { image: 'https://raw.githubusercontent.com/BOINISRIHARI/Portfolio-Srihari/refs/heads/main/open%20thestre.jpg', name: "Open Theatre" },
            { image: 'https://raw.githubusercontent.com/BOINISRIHARI/Portfolio-Srihari/refs/heads/main/cricket%20net.webp', name: "Cricket Net" },
            { image: 'https://hothuahinproperty.com/wp-content/uploads/2025/05/10503197_17-18_Outdoor-Sala_no_watermark-1024x648.jpg', name: "Open Bar Counter" },
            { image: 'https://raw.githubusercontent.com/BOINISRIHARI/Portfolio-Srihari/refs/heads/main/kids%20play%20area.jpg', name: "Kids Play Area" },
            { image: 'https://raw.githubusercontent.com/BOINISRIHARI/Portfolio-Srihari/refs/heads/main/vaastu.webp', name: "Vaastu" }
        ],
        highlights: [
            { label: "Sri Modakondamma Temple", detail: "Sri Sri Sri Modakondamma Ammavari Temple, Madugula – 5 kms", image: 'https://raw.githubusercontent.com/BOINISRIHARI/Portfolio-Srihari/refs/heads/main/temple.jpg' },
            { label: "Jalampalli Reservoir", detail: "Scenic Jalampalli Resorvyor – 18 kms", image: 'https://raw.githubusercontent.com/UddavGoshika/reales/refs/heads/main/unnamed.webp' },
            { label: "Vanajangi Hills", detail: "Famous Tourist Place – 43 kms", image: 'https://raw.githubusercontent.com/BOINISRIHARI/Portfolio-Srihari/refs/heads/main/vanajangi.jpeg' },
            { label: "Devarapalli Waterfalls", detail: "Breathtaking natural waterfall – 34.2 kms", image: 'https://raw.githubusercontent.com/BOINISRIHARI/Portfolio-Srihari/refs/heads/main/falls.jpeg' },
            { label: "Lambasingi Hills", detail: "Andhra's Kashmir Hill View – 65 kms", image: 'https://raw.githubusercontent.com/BOINISRIHARI/Portfolio-Srihari/refs/heads/main/vanajangi.jpeg' },
            { label: "Araku Hill View", detail: "Famous Araku Hill View Point – 80 Kms", image: 'https://raw.githubusercontent.com/BOINISRIHARI/Portfolio-Srihari/refs/heads/main/vanajangi.jpeg' }
        ],
        gallery: [
            { src: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=1080', caption: 'Lush Green Layout' },
            { src: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1080', caption: 'Modern Infrastructure' }
        ],
        technicalDetails: {
            amenities: {
                title: "Amenities & Highlights",
                list: [
                    "Avenue Plantation", "Parks & Gardens", "Compound Wall", "Club House",
                    "Club Membership", "Swimming Pool", "Rain Dance", "Open Kitchen", "Open Theatre", "Cricket Net", "Open Bar Counter", "Kids Play Area",
                    "Security", "Spot Registration", "Bank Loan", "Vaastu",
                    "Grand Entrance arch", "Black Top Roads ( 40 Feet and 30 Feet )", "Open Electricity", "Open Drainage System",
                    "Individual Tap Connection", "Clear Title", "Highway Facing Plots", "Total Layout Compound Wall"
                ],
                images: [
                    { src: 'https://raw.githubusercontent.com/BOINISRIHARI/Portfolio-Srihari/refs/heads/main/avenue%20plantation.webp', caption: "Avenue Plantation" },
                    { src: 'https://raw.githubusercontent.com/BOINISRIHARI/Portfolio-Srihari/refs/heads/main/parks%20and%20gardens.jpg', caption: "Parks & Gardens" },
                    { src: 'https://raw.githubusercontent.com/BOINISRIHARI/Portfolio-Srihari/refs/heads/main/compound%20wall.webp', caption: "Compound Wall" },
                    { src: 'https://raw.githubusercontent.com/BOINISRIHARI/Portfolio-Srihari/refs/heads/main/club%20house.avif', caption: "Club House" },
                    { src: 'https://raw.githubusercontent.com/BOINISRIHARI/Portfolio-Srihari/refs/heads/main/club%20membership.webp', caption: "Club Membership" },
                    { src: 'https://raw.githubusercontent.com/BOINISRIHARI/Portfolio-Srihari/refs/heads/main/swiming%20pool.jpg', caption: "Swimming Pool" },
                    { src: 'https://raw.githubusercontent.com/BOINISRIHARI/Portfolio-Srihari/refs/heads/main/rain%20dance.webp', caption: "Rain Dance" },
                    { src: 'https://raw.githubusercontent.com/BOINISRIHARI/Portfolio-Srihari/refs/heads/main/open%20kitchen.webp', caption: "Open Kitchen" },
                    { src: 'https://raw.githubusercontent.com/BOINISRIHARI/Portfolio-Srihari/refs/heads/main/open%20thestre.jpg', caption: "Open Theatre" },
                    { src: 'https://raw.githubusercontent.com/BOINISRIHARI/Portfolio-Srihari/refs/heads/main/cricket%20net.webp', caption: "Cricket Net" },
                    { src: 'https://hothuahinproperty.com/wp-content/uploads/2025/05/10503197_17-18_Outdoor-Sala_no_watermark-1024x648.jpg', caption: "Open Bar Counter" },
                    { src: 'https://raw.githubusercontent.com/BOINISRIHARI/Portfolio-Srihari/refs/heads/main/kids%20play%20area.jpg', caption: "Kids Play Area" },
                    { src: 'https://raw.githubusercontent.com/BOINISRIHARI/Portfolio-Srihari/refs/heads/main/security.jpg', caption: "Security" },
                    { src: 'https://raw.githubusercontent.com/BOINISRIHARI/Portfolio-Srihari/refs/heads/main/spot%20registration.png', caption: "Spot Registration" },
                    { src: 'https://img.freepik.com/premium-vector/loan-agreement-concept-illustration-suitable-landing-page-ui-web-app-intro-card-editorial_566886-11276.jpg', caption: "Bank Loan Facility" },
                    { src: 'https://raw.githubusercontent.com/BOINISRIHARI/Portfolio-Srihari/refs/heads/main/vaastu.webp', caption: "Vaastu" },
                    { src: 'https://raw.githubusercontent.com/BOINISRIHARI/Portfolio-Srihari/refs/heads/main/arch.jpeg', caption: "Grand Entrance arch" },
                    { src: 'https://blacktopconcepts.com/wp-content/uploads/2018/03/20140703_155451.jpeg', caption: "Black Top Roads ( 40 Feet and 30 Feet )" },
                    { src: 'https://www.customtruck.com/wp-content/uploads/2020/05/shutterstock_523701808-scaled.jpg', caption: "Open Electricity" },
                    { src: 'https://thumbs.dreamstime.com/b/open-air-drainage-canal-residential-neighborhood-suburbs-dallas-texas-america-back-alley-suburban-houses-under-cloud-180447548.jpg', caption: "Open Drainage System" },
                    { src: 'https://www.standardheatingandairconditioning.com/wp-content/uploads/2025/08/low-hot-water-pressure-image-1024x683.jpg', caption: "Individual Tap Connection" },
                    { src: 'https://raw.githubusercontent.com/BOINISRIHARI/Portfolio-Srihari/refs/heads/main/ChatGPT%20Image%20Mar%207%2C%202026%2C%2002_02_40%20AM.png', caption: "Clear Title" },
                    { src: 'https://www.vizaglands.com/storage/po5.jpg', caption: "Highway Facing Plots" },
                    { src: 'https://nammafamilybuilder.com/wp-content/uploads/2023/04/1.Masonary-1_11zon.jpg', caption: "Total Layout Compound Wall" }
                ]
            },
            specifications: {
                title: "Project Highlights",
                list: [
                    "Grand Entrance arch",
                    "Black Top Roads ( 40 Feet and 30 Feet )",
                    "Open Electricity",
                    "Open Drainage System",
                    "Avenue Plantation",
                    "Parks and Gardens",
                    "Individual Tap Connection",
                    "Clear Title",
                    "24/7 Security",
                    "100 % Vaasthu",
                    "Bank Loan Facility",
                    "Highway Facing Plots",
                    "Total Layout Compound Wall",
                    "Spot Registration"
                ],
                images: [
                    { src: 'https://raw.githubusercontent.com/BOINISRIHARI/Portfolio-Srihari/refs/heads/main/arch.jpeg', caption: "Grand Entrance arch" },
                    { src: 'https://blacktopconcepts.com/wp-content/uploads/2018/03/20140703_155451.jpeg', caption: "Black Top Roads ( 40 Feet and 30 Feet )" },
                    { src: 'https://www.customtruck.com/wp-content/uploads/2020/05/shutterstock_523701808-scaled.jpg', caption: "Open Electricity" },
                    { src: 'https://thumbs.dreamstime.com/b/open-air-drainage-canal-residential-neighborhood-suburbs-dallas-texas-america-back-alley-suburban-houses-under-cloud-180447548.jpg', caption: "Open Drainage System" },
                    { src: 'https://c8.alamy.com/comp/FXW7PC/charleston-south-carolina-usa-tree-lined-plantation-entrance-FXW7PC.jpg', caption: "Avenue Plantation" },
                    { src: 'https://cdn.darglobal.co.uk/RA_JPE_VIEW_9_LINEAR_PARK_FINAL_Blog_9_ca871852d4.jpg', caption: "Parks and Gardens" },
                    { src: 'https://www.standardheatingandairconditioning.com/wp-content/uploads/2025/08/low-hot-water-pressure-image-1024x683.jpg', caption: "Individual Tap Connection" },
                    { src: 'https://raw.githubusercontent.com/BOINISRIHARI/Portfolio-Srihari/refs/heads/main/ChatGPT%20Image%20Mar%207%2C%202026%2C%2002_02_40%20AM.png', caption: "Clear Title" },
                    { src: 'https://raw.githubusercontent.com/BOINISRIHARI/Portfolio-Srihari/refs/heads/main/security.jpg', caption: "24/7 Security" },
                    { src: 'https://raw.githubusercontent.com/BOINISRIHARI/Portfolio-Srihari/refs/heads/main/vaastu.webp', caption: "100 % Vaasthu" },
                    { src: 'https://img.freepik.com/premium-vector/loan-agreement-concept-illustration-suitable-landing-page-ui-web-app-intro-card-editorial_566886-11276.jpg', caption: "Bank Loan Facility" },
                    { src: 'https://www.vizaglands.com/storage/po5.jpg', caption: "Highway Facing Plots" },
                    { src: 'https://nammafamilybuilder.com/wp-content/uploads/2023/04/1.Masonary-1_11zon.jpg', caption: "Total Layout Compound Wall" },
                    { src: 'https://d1di04ifehjy6m.cloudfront.net/media/filer_public/de/66/de663b0a-8a76-4cb1-bf37-7f3fec9fdde6/property_registration_in_bangalore__process_documents__costs.png', caption: "Spot Registration" }
                ]
            },
            sitelayout: {
                title: "Astra Valley Master Plan",
                phase1Pdf: layoutCroppedPdf,
                phase2Pdf: iplpLayoutCroppedPdf,
                phase1FullPdf: layoutFullPdf,
                phase2FullPdf: iplpLayoutFullPdf,
                vmrdaPdf: vmrdaLetterPdf,
                list: ["Phased development plan", "VMRDA approved layout", "Clear boundaries"]
            },
            floorplans: {
                title: "Floor Plans & Plot Sizes",
                xlsx: plotSizesExcel,
                list: ["Individual plot measurements", "Phase I - 162 total plots", "Corner plots highlighted"]
            },
            location: {
                title: "Landmarks & Connectivity",

                connectivity: [
                    {
                        category: "LOCATION HIGHLIGHTS ( RELIGIOUS )",
                        image: "https://raw.githubusercontent.com/BOINISRIHARI/Portfolio-Srihari/refs/heads/main/temple.jpg",
                        items: [
                            "Sri Sri Sri Modakondamma Ammavari Temple, Madugula  – 5 kms",
                            "Sri Mavulamma Temple – 16 kms",
                            "Sri Bheemalingeswara Temple – 16.5 kms",
                            "Sri Modakondamma Ammavari Temple, Paderu  – 37 kms"
                        ],
                        itemImages: [
                            "http://www.narsipatnamonline.com/cmoon/images/tourism/jK24zfY7my.jpg",
                            "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/19/30/ef/ae/img-20190810-170436-largejpg.jpg?w=900&h=500&s=1",
                            "https://www.trawell.in/admin/images/upload/890164619BHeemeshwara_Temple.jpg",
                            "http://www.narsipatnamonline.com/cmoon/images/tourism/jK24zfY7my.jpg"
                        ]
                    },
                    {
                        category: "LOCATION HIGHLIGHTS ( WATERBODIES )",
                        image: "https://raw.githubusercontent.com/BOINISRIHARI/Portfolio-Srihari/refs/heads/main/falls.jpeg",
                        items: [
                            "Jalampalli Resorvyor – 18 kms",
                            "Kalyanapu Lova Reservyor – 26 kms",
                            "Sankaram Gedda – 12.4 kms",
                            "Krishnam Waterfalls – 19.6 kms",
                            "Konam Dam – 21.2 kms",
                            "Devarapalli Waterfalls – 34.2 kms",
                            "Lambasingi Waterfalls – 59.2 kms"
                        ],
                        itemImages: [
                            "https://i.ytimg.com/vi/X6WRpJDyMFY/maxresdefault.jpg",
                            "https://vushii.com/uploads/816479006_Kalyanapu%20Lova%20Reservoi.jpg",
                            "https://via.placeholder.com/400x300?text=Sankaram+Gedda",
                            "https://via.placeholder.com/400x300?text=Krishnam+Waterfalls",
                            "https://via.placeholder.com/400x300?text=Konam+Dam",
                            "https://static.where-e.com/India/Andhra_Pradesh_State/Devarapalli-Waterfalls_2c264798454ac030deb516507362d0de.jpg",
                            "https://www.trawell.in/admin/images/upload/01943582Lambasingi_Kothapalli_Waterfalls_Main.jpg"
                        ]
                    },
                    {
                        category: "LOCATION HIGHLIGHTS ( HILL VIEWS )",
                        image: "https://raw.githubusercontent.com/BOINISRIHARI/Portfolio-Srihari/refs/heads/main/vanajangi.jpeg",
                        items: [
                            "Vanajangi Hills ( Tourist Place )  - 43 kms",
                            "Paderu Hill View – 37 kms",
                            "Lambasingi Hill View – 65 kms",
                            "Aruku Hill View Point – 80 Kms"
                        ],
                        itemImages: [
                            "https://th-i.thgim.com/public/incoming/koyzaj/article68371411.ece/alternates/LANDSCAPE_1200/VANJANGI-2.jpg",
                            "https://topplacesindia.com/img/attractions/andhra-pradesh/paderu/paderu-hero.jpg",
                            "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/15/ee/b7/f0/hill-top-point.jpg?w=900&h=500&s=1",
                            "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/03/7b/31/15/araku-valley.jpg?w=1200&h=-1&s=1"
                        ]
                    },
                    {
                        category: "NEARBY PLOTS & UTILITIES",
                        image: "https://images.unsplash.com/photo-1574600100411-857c16c4ea82?q=80&w=1080",
                        items: [
                            "Madugula Halwa point  - 2 kms",
                            "Police Station – 5 kms",
                            "Fire Station – 5 kms",
                            "Bus Station – 5.5 kms",
                            "Hospital  – 5.2 kms",
                            "Zilla Patishad High School – 5.6 kms",
                            "Market – 2 kms",
                            "Madugula Santha – 5.6 kms",
                            "Private Schools – 2.2 kms",
                            "Private Hospital – 1.8 kms",
                            "Petrol Bunk – 300 mts",
                            "Restarunts – 2.1 kms"
                        ],
                        itemImages: [
                            "https://content.jdmagicbox.com/comp/visakhapatnam/z4/0891px891.x891.171224220145.l7z4/catalogue/madugula-halwa-mangaraju-brothers-madugula-visakhapatnam-sweet-shops-qh1ellwtrr.jpg",
                            "https://images.picxy.com/cache/2018/7/19/adc3787abf812b54afdc2430c2171ff3.jpg",
                            "https://media.newindianexpress.com/TNIE%2Fimport%2F2021%2F4%2F15%2Foriginal%2FNational_Fire.jpg",
                            "https://i.ytimg.com/vi/K6HhWT1pfcM/maxresdefault.jpg",
                            "https://content.jdmagicbox.com/comp/visakhapatnam/e8/0891px891.x891.230727185903.b2e8/catalogue/ddr-hospital-madugula-visakhapatnam-hospitals-4posi6isf3.jpg",
                            "https://content.jdmagicbox.com/v2/comp/visakhapatnam/m1/0891px891.x891.220613014434.j1m1/catalogue/z-p-h-high-school-pedagantyada-visakhapatnam-schools-WVncFSsUx1.jpg",
                            "https://i.ytimg.com/vi/DVGFtpJmkFQ/maxresdefault.jpg",
                            "https://i.ytimg.com/vi/7wQhjGlQUE8/maxresdefault.jpg",
                            "https://via.placeholder.com/400x300?text=Private+School+Madugula",
                            "https://content.jdmagicbox.com/comp/visakhapatnam/w6/0891px891.x891.171226081010.n6w6/catalogue/sri-rama-mother-and-children-hospital-chodavaram-visakhapatnam-children-hospitals-pZ1SEHxmBQ.jpg",
                            "https://content.jdmagicbox.com/v2/comp/visakhapatnam/l3/0891px891.x891.180101084230.k5l3/catalogue/sri-harsha-service-station-indian-oil-pump-station-chodavaram-visakhapatnam-petrol-pumps-3qLja1aKYF.jpg",
                            "https://content.jdmagicbox.com/comp/visakhapatnam/k2/0891px891.x891.220619234538.r2k2/catalogue/msv-delicious-visakhapatnam-indian-restaurants-8WuNnxR50C.jpg"
                        ]
                    },
                    {
                        category: "MAJOR HUB DISTANCES",
                        image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?q=80&w=1080",
                        items: [
                            "Visakhapatnam RTC Complex - 70 kms",
                            "NAD Junction - 58.8 kms",
                            "Pendurthi - 51.7 kms",
                            "Sabbavaram - 39.9 kms",
                            "Chodavaram - 16.5 kms",
                            "Vaddadi Junction - 9.1 kms",
                            "Gajuwaka - 62.8 kms",
                            "Anakapalli - 36.4 kms",
                            "Narsipatnam - 46.4 kms"
                        ],
                        itemImages: [
                            "https://www.mappls.com/place/EM6NQX_1684504567770_0.png",
                            "https://via.placeholder.com/400x300?text=NAD+Junction",
                            "https://i.ytimg.com/vi/3rax_hPr8Rw/maxresdefault.jpg",
                            "https://via.placeholder.com/400x300?text=Sabbavaram",
                            "https://via.placeholder.com/400x300?text=Chodavaram",
                            "https://i.ytimg.com/vi/Mqx8mnKQGK8/sddefault.jpg?v=66604f97",
                            "https://via.placeholder.com/400x300?text=Gajuwaka",
                            "https://via.placeholder.com/400x300?text=Anakapalli",
                            "http://www.narsipatnamonline.com/cmoon/images/tourism/jK24zfY7my.jpg"
                        ]
                    }
                ]
                ,
                mapEmbed: "https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3796.8031150984043!2d82.80015097517669!3d17.894657483081634!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMTfCsDUzJzQwLjgiTiA4MsKwNDgnMDkuOCJF!5e0!3m2!1sen!2sin!4v1772865157790!5m2!1sen!2sin",
                googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=17.894657,82.802722"
            },
            wip: {
                title: "Work In Progress",
                media: [
                    { type: 'image', src: "https://images.unsplash.com/photo-1541944743827-e04bb645d993?q=80&w=1080", caption: "Current View" },
                    { type: 'video', src: astraVideo1, caption: "Site Progress" },
                    { type: 'youtube', src: "https://www.youtube.com/embed/dQw4w9WgXcQ", caption: "Flyover View" }
                ],
                list: ["Entrance arch complete", "Plantation ongoing", "Road paving stages"]
            }
        }
    },
    'goutam-valley': {
        name: 'GOUTAM VALLEY',
        developer: 'Shubha Nakshatra Developers',
        tagline: 'Premium Gated Community Plots in Vizag',
        heroImage: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=2013',
        originalPrice: '₹8,500',
        currentPrice: '₹7,500',
        unit: 'Per Sq. Yard Only*',
        location: 'Bheemili, Vizag',
        distance: '35 KM FROM CITY CENTER',
        overview: 'Goutam Valley offers an exclusive opportunity to own a piece of paradise in the fast-developing coastal belt of Vizag.',
        sqft: '152-300 SQFT',
        amenities: [
            { image: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?q=80&w=400', name: "Designer Entrance" }
        ],
        highlights: [
            { label: "Close to Beach Road", detail: "3 mins walk to Bheemili beach.", image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1080' }
        ],
        gallery: [],
        technicalDetails: {
            amenities: {
                title: "Gated Features",
                list: ["Designer Lobby", "Clubhouse", "Gym", "Swimming Pool"],
                images: [{ src: "https://images.unsplash.com/photo-1626808642875-0aa545452fe8?q=80&w=600", caption: "Amenities" }]
            },
            specifications: {
                title: "Technical Standards",
                list: ["Seismic Zone Structure", "Vitrified Tiles", "Teak Wood Frame"],
                images: [{ src: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=600", caption: "Quality" }]
            },
            floorplans: {
                title: "plot Sizes",
                xlsx: plotSizesExcel,
                list: ["Master Plan Available"]
            },
            location: {
                title: "Proximity Hub",
                connectivity: [
                    { category: "CONNECTIVITY", items: ["Bheemili Beach - 2 Km", "IT SEZ Rushikonda - 12 Km", "Vizag City - 30 Km", "New International Airport - 40 Km"] },
                    { category: "EDUCATIONAL", items: ["Gitam University - 15 Km", "DPS School - 5 Km"] },
                    { category: "HOSPITALS", items: ["NRI Hospital - 10 Km", "Apollo Clinic - 15 Km"] },
                    { category: "TEMPLES", items: ["Narasimha Temple - 15 Km"] }
                ],
                mapImage: "https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=1080"
            },
            wip: {
                title: "Work In Progress",
                media: [
                    { type: 'image', src: "https://images.unsplash.com/photo-1503387762-592dea58ef01?q=80&w=1080", caption: "Site Work" },
                    { type: 'youtube', src: "https://www.youtube.com/embed/dQw4w9WgXcQ", caption: "Progress Video" }
                ],
                list: ["Layout marking complete", "Sewerage work start"]
            }
        }
    },
    'imperial-villas': {
        name: 'IMPERIAL VILLAS',
        developer: 'Shubha Nakshatra Developers',
        tagline: 'Ultra-Luxury Independent Living',
        heroImage: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=2070',
        originalPrice: '₹1.5Cr',
        currentPrice: '₹1.2Cr',
        unit: 'Starting Price*',
        location: 'Kapurulu, Vizag',
        distance: '20 KM FROM CITY CENTER',
        overview: 'Imperial Villas redefine luxury with private pools and smart home automation, crafted for the elite.',
        sqft: '4,500 - 8,000',
        amenities: [],
        highlights: [],
        gallery: [],
        technicalDetails: {
            amenities: { title: "Villa Amenities", list: ["Private Pool", "Home Automation", "Private Garden"], images: [] },
            specifications: { title: "Premium Specs", list: ["Italian Marble", "Smart Lighting", "Solar Power"], images: [] },
            floorplans: { title: "Villa Layouts", xlsx: plotSizesExcel, list: ["Ground Floor Plan", "First Floor Plan"] },
            location: {
                title: "Villa Connectivity",
                connectivity: [
                    { category: "CONNECTIVITY", items: ["City Center - 20 Km", "Airport - 35 Km"] },
                    { category: "HEALTH", items: ["Health City - 15 Km"] }
                ],
                mapImage: "https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?q=80&w=1080"
            },
            wip: {
                title: "Villa Construction",
                media: [{ type: 'image', src: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=2070", caption: "Structure" }],
                list: ["Foundation complete", "Column work start"]
            }
        }
    },
    'sky-residency': {
        name: 'SKY RESIDENCY',
        developer: 'Shubha Nakshatra Developers',
        tagline: 'High-Rise Luxury Apartments',
        heroImage: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=2000',
        originalPrice: '₹6,500/sft',
        currentPrice: '₹5,500/sft',
        unit: 'Starting Price*',
        location: 'Madhurawada, Vizag',
        distance: '15 KM FROM CITY CENTER',
        overview: 'Sky Residency offers 3 & 4 BHK ultra-luxury apartments with panoramic sea views and vertical gardens.',
        sqft: '2,200 - 4,500',
        amenities: [],
        highlights: [],
        gallery: [],
        technicalDetails: {
            amenities: { title: "Apartment Amenities", list: ["Roof-top Infinity Pool", "Sky Lounge", "EV Charging Station"], images: [] },
            specifications: { title: "Technical Standards", list: ["Double Glazed Windows", "Smart Security", "Fire Suppression System"], images: [] },
            floorplans: { title: "Flat Layouts", xlsx: plotSizesExcel, list: ["Standard 3BHK", "Premium 4BHK"] },
            location: {
                title: "Urban Connectivity",
                connectivity: [
                    { category: "CONNECTIVITY", items: ["IT Hub - 5 mins", "National Highway - 2 mins"] },
                    { category: "SERVICES", items: ["Shopping Mall - 5 mins"] }
                ],
                mapImage: "https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?q=80&w=1080"
            },
            wip: {
                title: "Project Progress",
                media: [{ type: 'image', src: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=2000", caption: "Structure" }],
                list: ["Slab casting ongoing", "Internal plumbing start"]
            }
        }
    },
    'gilded-manor': {
        name: 'GILDED MANOR',
        developer: 'Shubha Nakshatra Developers',
        tagline: 'Premium Independent House Units',
        heroImage: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?q=80&w=2000',
        originalPrice: '₹95L',
        currentPrice: '₹85L',
        unit: 'Ready to Move*',
        location: 'Anakapalli, Vizag',
        distance: '40 KM FROM CITY CENTER',
        overview: 'Beautifully designed independent houses with private terrace and parking.',
        sqft: '1,500 - 2,200',
        amenities: [],
        highlights: [],
        gallery: [],
        technicalDetails: {
            amenities: { title: "Home Features", list: ["Private Terrace", "Individual Underground Tank", "Premium Wardrobes"], images: [] },
            specifications: { title: "Construction Quality", list: ["First Class Brick Work", "Jaquar CP Fittings", "Asian Royale Paints"], images: [] },
            floorplans: { title: "House Plans", xlsx: plotSizesExcel, list: ["Type A - 1500 sft", "Type B - 2200 sft"] },
            location: {
                title: "Town Hub",
                connectivity: [
                    { category: "CONNECTIVITY", items: ["RTC Main Stand - 5 mins", "Anakapalli Highway - 10 mins"] }
                ],
                mapImage: "https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?q=80&w=1080"
            },
            wip: {
                title: "Finishing Work",
                media: [{ type: 'image', src: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?q=80&w=2000", caption: "Finishing" }],
                list: ["Painting ongoing", "Wood work finalize"]
            }
        }
    },
    'green-view-farms': {
        name: 'GREEN VIEW FARMS',
        developer: 'Shubha Nakshatra Developers',
        tagline: 'Productive Farm Lands with Managed Plantation',
        heroImage: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=2000',
        originalPrice: '₹4,500/sqyd',
        currentPrice: '₹3,500/sqyd',
        unit: 'Launch Price*',
        location: 'Madugula, Vizag',
        distance: '75 KM FROM VIZAG',
        overview: 'Invest in managed farm lands with sandalwood and fruit-bearing trees.',
        sqft: '605 yds',
        amenities: [],
        highlights: [],
        gallery: [],
        technicalDetails: {
            amenities: { title: "Farm Facilities", list: ["Drip Irrigation", "24/7 Security", "Clubhouse Access"], images: [] },
            specifications: { title: "Land Standards", list: ["Clear Title", "Survey Marking", "Internal Access Roads"], images: [] },
            floorplans: { title: "Land Layout", xlsx: plotSizesExcel, list: ["Plotting Plan"] },
            location: {
                title: "Agricultural Connectivity",
                connectivity: [
                    { category: "CONNECTIVITY", items: ["Main Road - 1 Km"] }
                ],
                mapImage: "https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?q=80&w=1080"
            },
            wip: {
                title: "Land Preparation",
                media: [{ type: 'image', src: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=2000", caption: "Plantation" }],
                list: ["Pit digging", "Fencing work"]
            }
        }
    }
};

// Aliases for specific phases
(projectData as any)['astra-valley-phase-1'] = projectData['astra-valley'];
(projectData as any)['astra-valley-phase-2'] = projectData['astra-valley'];



export default function ProjectDetail() {
    const { id } = useParams<{ id: string }>();
    const project = projectData[id as keyof typeof projectData] || projectData['astra-valley'];

    const [selectedPhase, setSelectedPhase] = useState(() => {
        if (id === 'astra-valley-phase-1') return 0;
        if (id === 'astra-valley-phase-2') return 1;
        return 0;
    });

    useEffect(() => {
        if (id === 'astra-valley-phase-1') setSelectedPhase(0);
        else if (id === 'astra-valley-phase-2') setSelectedPhase(1);
    }, [id]);

    const nextPhase = () => {
        if ((project as any).phases) {
            setSelectedPhase((prev) => (prev + 1) % (project as any).phases.length);
        }
    };

    const prevPhase = () => {
        if ((project as any).phases) {
            setSelectedPhase((prev) => (prev - 1 + (project as any).phases.length) % (project as any).phases.length);
        }
    };


    const [activePoint, setActivePoint] = useState(0);
    const [openFaq, setOpenFaq] = useState<number | null>(null);
    const [isVisitModalOpen, setIsVisitModalOpen] = useState(false);
    const [isContactModalOpen, setIsContactModalOpen] = useState(false);


    if (!project) return <div>Project not found</div>;

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [id]);

    useEffect(() => {
        const connectivity = project.technicalDetails?.location?.connectivity || [];
        const totalItems = connectivity.length > 0
            ? connectivity.reduce((acc: number, curr: any) => acc + curr.items.length, 0)
            : project.highlights.length;

        const timer = setInterval(() => {
            setActivePoint((prev) => (prev + 1) % (totalItems || 1));
        }, 5000);
        return () => clearInterval(timer);
    }, [project, (project.technicalDetails?.location?.connectivity || []).length]);




    return (
        <div className="bg-[#0B0B0D] text-[#F5F5F5] min-h-screen selection:bg-[#C6A75E] selection:text-black">
            {/* Back Button Strategy */}
            {/* Back Button Strategy - Moved to Bottom */}
            <div className="fixed bottom-10 left-10 z-[110]">
                <Link
                    to="/"
                    className="group flex items-center justify-center w-14 h-14 text-[#C6A75E] bg-[#161618]/90 backdrop-blur-2xl border border-[#C6A75E]/30 rounded-full transition-all duration-700 hover:border-[#C6A75E] hover:shadow-[0_10px_40px_rgba(198,167,94,0.2)]"
                >
                    <ArrowLeft className="w-6 h-6 group-hover:-translate-x-1 transition-transform" />
                </Link>
            </div>

            <section className="relative min-h-screen lg:h-screen w-full flex items-center justify-center overflow-hidden bg-[#030304]">
                {/* Blurred Backdrop */}
                <div className="absolute inset-0 z-0 scale-110 blur-[80px] opacity-40">
                    <img
                        src={((project as any).phases && (project as any).phases[selectedPhase]?.image) || project.heroImage}
                        alt="Backdrop"
                        className="w-full h-full object-cover"
                    />
                </div>

                {/* Sharp Image Layer - Background Slider logic */}
                <div className="absolute inset-0 z-0">
                    <AnimatePresence mode="wait">
                        <motion.img
                            key={selectedPhase}
                            initial={{ opacity: 0, scale: 1.1 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            transition={{ duration: 1.5, ease: "easeOut" }}
                            src={((project as any).phases && (project as any).phases[selectedPhase]?.image) || project.heroImage}
                            alt={project.name}
                            className="w-full h-full object-cover brightness-[0.6]"
                        />
                    </AnimatePresence>
                    <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black" />
                </div>

                {/* Manual Navigation Arrows */}
                {((project as any).phases && (project as any).phases.length > 1) && (
                    <div className="absolute inset-0 z-40 pointer-events-none hidden md:flex items-center justify-between px-10 pt-[100px] md:pt-[140px] lg:pt-[160px]">
                        <button
                            onClick={prevPhase}
                            className="pointer-events-auto w-14 h-14 rounded-full border border-[#C6A75E]/30 bg-black/40 backdrop-blur-md flex items-center justify-center text-[#C6A75E] transition-all duration-700 hover:border-[#C6A75E] hover:bg-[#C6A75E]/20 group"
                        >
                            <ChevronLeft className="w-6 h-6 group-hover:-translate-x-1 transition-transform" />
                        </button>
                        <button
                            onClick={nextPhase}
                            className="pointer-events-auto w-14 h-14 rounded-full border border-[#C6A75E]/30 bg-black/40 backdrop-blur-md flex items-center justify-center text-[#C6A75E] transition-all duration-700 hover:border-[#C6A75E] hover:bg-[#C6A75E]/20 group"
                        >
                            <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>
                )}


                {/* Content Container - Vertically Optimized Stack */}
                <div className="absolute inset-x-0 top-0 w-full h-full z-10 flex flex-col pt-[90px] md:pt-[110px] lg:pt-[160px] pb-6 px-4 overflow-y-auto custom-scrollbar">
                    <div className="relative w-full flex flex-col items-center min-h-full justify-center">

                        {/* Narrative Content Strip */}
                        <div className="relative z-20 w-full max-w-[1440px] px-8 md:px-12 lg:px-20 mx-auto flex flex-col min-h-full">
                            <motion.div
                                initial={{ opacity: 0, y: 50 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 1.2 }}
                                className="flex flex-col lg:flex-row justify-between w-full h-full items-start gap-10 lg:gap-20"
                            >
                                {/* Left Column */}
                                <div className="flex flex-col items-start gap-6 lg:gap-8 max-w-5xl w-full h-full min-h-[calc(100vh-250px)]">
                                    {/* Title */}
                                    <h1 className="text-3xl md:text-6xl lg:text-[clamp(3.5rem,6.5vw,5.5rem)] text-[#F5F5F5] uppercase text-left w-full whitespace-nowrap flex items-baseline flex-nowrap gap-3 md:gap-5" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 900, lineHeight: 0.9 }}>
                                        {project.name.split(' ')[0]}
                                        <span className="text-[#C6A75E] italic">
                                            {project.name.split(' ')[1]}
                                        </span>
                                        {(id === 'astra-valley' || id?.startsWith('astra-valley-phase-')) && (
                                            <span className="text-[10px] md:text-2xl tracking-[4px] uppercase font-black text-white/40">
                                                {selectedPhase === 0 ? 'PHASE - I' : 'PHASE - II'}
                                            </span>
                                        )}
                                    </h1>

                                    {/* Stats Pill - Restructured to Two Rows */}
                                    <div className="flex flex-col gap-3 w-fit self-start">
                                        <div className="bg-black/60 backdrop-blur-3xl border border-[#C6A75E]/20 rounded-full flex items-center shadow-[0_0_30px_rgba(198,167,94,0.1)] overflow-hidden min-h-[50px]">
                                            <div className="px-4 md:px-6 py-2.5 md:py-3.5 flex items-center gap-3 border-r border-white/10 hover:bg-white/[0.05] transition-all">
                                                <MapPin className="w-3 h-3 md:w-4 md:h-4 text-[#C6A75E]" />
                                                <div className="flex items-center gap-2">
                                                    <span className="text-[7px] md:text-[9px] tracking-[2px] uppercase text-[#C6A75E] font-extrabold opacity-80">Location :</span>
                                                    <span className="text-[8px] md:text-[11px] tracking-[1px] uppercase text-[#F5F5F5] font-black">{project.location}</span>
                                                </div>
                                            </div>
                                            <div className="px-4 md:px-6 py-2.5 md:py-3.5 flex items-center gap-3 hover:bg-white/[0.05] transition-all">
                                                <Ruler className="w-3 h-3 md:w-4 md:h-4 text-[#C6A75E]" />
                                                <div className="flex items-center gap-2">
                                                    <span className="text-[7px] md:text-[9px] tracking-[2px] uppercase text-[#C6A75E] font-extrabold opacity-80">Plot sizes :</span>
                                                    <span className="text-[8px] md:text-[11px] tracking-[1px] uppercase text-[#F5F5F5] font-sans font-black">
                                                        {(id === 'astra-valley' || id?.startsWith('astra-valley-phase-')) && (project as any).phases ? (project as any).phases[selectedPhase].details : project.sqft}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="bg-black/60 backdrop-blur-3xl border border-[#C6A75E]/20 rounded-full flex items-center shadow-[0_0_30px_rgba(198,167,94,0.1)] overflow-hidden min-h-[50px] w-fit">
                                            <div className="px-4 md:px-6 py-2.5 md:py-3.5 flex items-center gap-3 hover:bg-white/[0.05] transition-all">
                                                <Globe className="w-3 h-3 md:w-4 md:h-4 text-[#C6A75E]" />
                                                <div className="flex items-center gap-3">
                                                    <span className="text-[7px] md:text-[9px] tracking-[2px] uppercase text-[#C6A75E] font-extrabold opacity-80">Distance :</span>
                                                    <span className="text-[8px] md:text-[11px] tracking-[1px] uppercase text-[#F5F5F5] font-black">{project.distance}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Project Detail Card - Pushed to Bottom */}
                                    <div className="flex-grow flex flex-col justify-end w-full pb-10">
                                        <div className="w-full flex justify-start items-center min-h-[140px] md:min-h-[160px]">
                                            <AnimatePresence mode="wait">
                                                {(project as any).phases ? (
                                                    <motion.div
                                                        key={selectedPhase}
                                                        initial={{ opacity: 0, y: 20 }}
                                                        animate={{ opacity: 1, y: 0 }}
                                                        exit={{ opacity: 0, y: 20 }}
                                                        transition={{ duration: 0.8, ease: "circOut" }}
                                                        className="w-fit"
                                                    >
                                                        <div className="relative w-[340px] md:w-[400px] lg:w-[480px] border border-[#C6A75E]/30 rounded-full px-6 py-4 md:px-8 md:py-5 backdrop-blur-md bg-black/20 overflow-hidden group">
                                                            {/* Phase Indicator */}
                                                            <div className="absolute top-0 left-0 w-2 h-full bg-[#C6A75E]" />

                                                            <div className="flex flex-col gap-1 relative z-10 w-full">
                                                                <div className="flex flex-col items-start text-left w-full">
                                                                    <div className="flex items-center gap-3 w-full border-b border-[#C6A75E]/20 pb-1 mb-1">
                                                                        <span className="text-[10px] md:text-[11px] tracking-[3px] md:tracking-[4px] uppercase font-black text-[#C6A75E]">
                                                                            {(project as any).phases[selectedPhase].title}
                                                                        </span>
                                                                        <div className="flex items-center gap-3">
                                                                            <span className="w-1 h-1 rounded-full bg-[#C6A75E]/40" />
                                                                            <span className="text-[9px] md:text-[10px] tracking-[2px] uppercase text-white font-bold ">
                                                                                {(project as any).phases[selectedPhase].count}
                                                                            </span>
                                                                            <span className="w-1 h-1 rounded-full bg-[#C6A75E]/40" />
                                                                            <span className="text-[16px] md:text-[18px] tracking-[1px] text-white font-black uppercase opacity-90">
                                                                                {(project as any).phases[selectedPhase].details}
                                                                            </span>
                                                                        </div>
                                                                    </div>

                                                                    {(project as any).phases[selectedPhase].currentPrice && (
                                                                        <div className="flex items-baseline gap-3">
                                                                            <span className="text-[#C6A75E]/40 line-through text-xs md:text-base font-bold">
                                                                                {(project as any).phases[selectedPhase].originalPrice}
                                                                            </span>
                                                                            <div className="flex items-baseline gap-1">
                                                                                <span className="text-[#C6A75E] text-2xl md:text-4xl font-sans italic font-black">
                                                                                    {(project as any).phases[selectedPhase].currentPrice}
                                                                                </span>
                                                                                <span className="text-[7px] md:text-[9px] tracking-[2px] text-white/50 uppercase font-black">
                                                                                    per sq. yard*
                                                                                </span>
                                                                            </div>
                                                                        </div>
                                                                    )}
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </motion.div>
                                                ) : (
                                                    <motion.div
                                                        key="single"
                                                        initial={{ opacity: 0, y: 20 }}
                                                        animate={{ opacity: 1, y: 0 }}
                                                        exit={{ opacity: 0, y: 20 }}
                                                        transition={{ duration: 0.8 }}
                                                        className="flex flex-col items-start border border-[#C6A75E]/30 rounded-[2rem] p-8 md:p-12 backdrop-blur-3xl bg-black/20 shadow-[0_20px_60px_rgba(0,0,0,0.5)] w-fit relative overflow-hidden"
                                                    >
                                                        <div className="absolute top-0 left-0 w-2.5 h-full bg-[#C6A75E]" />
                                                        <div className="flex items-center gap-4 mb-4 border-b border-[#C6A75E]/30 pb-3 w-full">
                                                            <span className="text-[12px] md:text-[14px] tracking-[5px] md:tracking-[7px] uppercase font-black text-[#C6A75E]">
                                                                {project.name}
                                                            </span>
                                                            <span className="text-[10px] md:text-[12px] tracking-[3px] uppercase text-white font-bold opacity-50">
                                                                {project.sqft}
                                                            </span>
                                                        </div>

                                                        <h4 className="text-3xl md:text-5xl lg:text-[54px] text-white font-sans font-black tracking-tighter mb-4 mt-2 leading-none">
                                                            {project.currentPrice}
                                                        </h4>

                                                        <div className="flex items-baseline gap-4 mt-2">
                                                            <span className="text-[#C6A75E]/40 line-through text-base md:text-xl font-bold">
                                                                {project.originalPrice}
                                                            </span>
                                                            <span className="text-[9px] md:text-[11px] tracking-[3px] text-white/50 uppercase font-black ml-2 block self-end pb-1">
                                                                {project.unit}
                                                            </span>
                                                        </div>
                                                    </motion.div>
                                                )}
                                            </AnimatePresence>
                                        </div>
                                    </div>
                                </div>

                                {/* Right Column: VMRDA and LP */}
                                {(project as any).isVmrda && (
                                    <div className="flex flex-col items-center lg:items-end gap-2 pt-2 lg:pt-0 shrink-0 self-start">
                                        {/* VMRDA Circle */}
                                        <motion.div
                                            initial={{ opacity: 0, scale: 0.8 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            className="w-40 h-40 md:w-40 md:h-40 lg:w-[100px] lg:h-[100px] flex items-center justify-center transform transition-transform hover:scale-105"
                                        >
                                            <img
                                                src={vmrdaLogo}
                                                alt="VMRDA"
                                                className="w-full h-full object-contain mr-15 brightness-110 drop-shadow-[0_2px_10px_rgba(255,255,255,0.2)]"
                                            />
                                        </motion.div>

                                        {/* LP Box */}
                                        <div className="bg-white/5 backdrop-blur-3xl border border-[#C6A75E]/20 px-5 py-3 rounded-full w-full shadow-[0_10px_30px_rgba(0,0,0,0.3)]">
                                            <div className="flex flex-col gap-1 text-white">
                                                <div className="flex items-center justify-between gap-4">
                                                    <span className="text-[9px] tracking-[3px] text-white/40 uppercase font-bold">LP :</span>
                                                    <span className="text-xs md:text-sm tracking-[2px] text-[#C6A75E] font-black italic">{(project as any).lpNo || '46/2025'}</span>
                                                </div>
                                                <div className="flex items-center justify-between gap-4">
                                                    <span className="text-[9px] tracking-[3px] text-white/40 uppercase font-bold">RERA :</span>
                                                    <span className="text-xs md:text-sm tracking-[2px] text-[#C6A75E] font-black italic">{(project as any).rera || '--'}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </motion.div>
                        </div>
                    </div>
                </div>
            </section>



            {/* 1.5 SIGNATURE ABOUT SECTION */}
            <section className="py-16 px-8 bg-[#0B0B0D] relative overflow-hidden">
                <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start relative z-10">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="lg:col-span-5 space-y-10"
                    >
                        <div className="space-y-4">
                            <span className="text-[#C6A75E] tracking-[8px] text-[10px] font-bold uppercase block">About</span>
                            <h2 className="text-6xl md:text-7xl text-[#F5F5F5] font-serif uppercase tracking-tighter leading-none">
                                {project.name}
                            </h2>
                            <p className="text-[#C6A75E] text-xl font-serif italic tracking-wide">{project.tagline}</p>
                        </div>

                        <button className="group relative flex items-center gap-6 bg-[#161618] border border-[#C6A75E]/30 text-[#C6A75E] px-10 py-6 text-[10px] tracking-[4px] uppercase font-black hover:border-[#C6A75E] transition-all duration-700 overflow-hidden shadow-2xl">
                            <div className="absolute inset-0 bg-[#C6A75E] translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
                            <FileText className="relative z-10 w-4 h-4 group-hover:text-black transition-colors" />
                            <span className="relative z-10 group-hover:text-black transition-colors">Click to Download Brochure</span>
                        </button>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="lg:col-span-7 space-y-8 pt-4"
                    >
                        <h3 className="text-3xl md:text-4xl text-[#F5F5F5] font-serif leading-tight">
                            <span className="text-[#C6A75E] italic">Precision Engineered</span> at {project.location}
                        </h3>
                        <p className="text-[#B5B5B5] text-xl leading-relaxed font-light font-body">
                            {project.overview}
                        </p>


                        <div className="pt-8 grid grid-cols-2 gap-12 border-t border-white/5">
                            {/* <div className="space-y-2">
                                <span className="text-[10px] tracking-[3px] uppercase text-[#7A7A7A] font-bold">Project Scale</span>
                                <span className="text-white text-lg font-serif">Premium Gated Community</span>
                            </div> */}
                            <div className="space-y-2">
                                <span className="text-[10px] tracking-[3px] uppercase text-[#7A7A7A] font-bold">Certification : </span>
                                <span className="text-white text-lg font-serif italic">VMRDA Verified Assets</span>
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Astra Valley Full Width Content - Comprehensive Narrative */}
                {(id === 'astra-valley' || id?.startsWith('astra-valley-phase-')) && (
                    <div className="max-w-[1440px] mx-auto mt-32 px-4 sm:px-0">
                        <div className="space-y-24">
                            {/* Top Grid: Side-by-Side Image and Welcome */}
                            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
                                <div className="lg:col-span-6 relative group overflow-hidden rounded-3xl border border-[#C6A75E]/20 bg-[#161618] shadow-2xl sticky top-32">
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10" />
                                    <img
                                        src="https://raw.githubusercontent.com/UddavGoshika/reales/refs/heads/main/poster%20astery%20valley.jpeg"
                                        alt="Astra Valley Masterplan"
                                        className="w-full h-180  aspect-[16/10] group-hover:scale-105 transition-transform duration-[3000ms]"
                                    />
                                    <div className="absolute bottom-10 left-10 z-20">
                                        <div className="flex flex-col gap-2">
                                            <span className="text-[#C6A75E] text-[10px] tracking-[8px] uppercase font-black opacity-80">Precision Development</span>
                                            <span className="px-6 py-2 bg-black/60 backdrop-blur-xl border border-[#C6A75E]/30 text-[#C6A75E] text-[11px] tracking-[4px] uppercase font-bold w-fit">
                                                Astra Valley Plotting
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                <div className="lg:col-span-6 space-y-10">
                                    <div className="space-y-4">
                                        {/* <span className="text-[#C6A75E] tracking-[10px] text-[10px] font-black uppercase block">Signature Series</span> */}
                                        <h3 className="text-4xl md:text-5xl lg:text-6xl text-[#F5F5F5] font-serif leading-none">
                                            {/* {(project as any).phases ? (project as any).phases[selectedPhase].title : 'Luxury Living'} <br /> */}
                                            <span className="text-[#C6A75E] italic">Luxury Living Redefined.</span>
                                        </h3>
                                        <div className="h-[2px] w-32 bg-gradient-to-r from-[#C6A75E] to-transparent" />
                                    </div>

                                    <div className="lg:col-span-6 space-y-8 text-[#B5B5B5] text-lg leading-relaxed font-light">
                                        <p className="text-[#F5F5F5] text-xl md:text-2xl font-light leading-relaxed border-l-4 border-[#C6A75E]/40 pl-10 mb-10">
                                            Welcome to a premium land investment opportunity presented by Tatito Developers & Promoters — your trusted partner for complete property solutions.
                                        </p>

                                        Introducing<span className="text-white font-bold"> ASTRA VALLEY,</span> a Project by<span className="text-white font-bold"> SHUBHA NAKSHATRA Developers,</span> a premium VMRDA Approved With<span className="text-white font-bold"> LP no:46/2025 </span>Open Plots Layout, located near Madugula on Vizag–Paderu Highway, surrounded by nature, hills, and peaceful landscapes.<br />


                                        <br /> This project is designed with a layout and resort concept, combining modern infrastructure with scenic beauty, making it perfect for both investment and future living. Astra Valley is strategically located just 72 kilometers from Visakhapatnam, making it easily accessible while still offering a peaceful and pollution-free environment away from city noise.<br />

                                        <br /> One of the biggest highlights of this project is its proximity to the famous Vanjangi Hills tourism spot, a beautiful hill destination known for its breathtaking sunrise views and scenic atmosphere.

                                        <p>
                                            Astra Valley is strategically located just <span className="text-white font-bold">72 kilometers</span> from Visakhapatnam, near the famous <span className="text-[#C6A75E] italic font-serif">Vanjangi Hills</span>.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Bottom Full Width Content Area */}
                            <div className="pt-10 border-t border-white/5 relative">

                                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
                                    {/* Connectivity & Attractions */}
                                    <div className="lg:col-span-5 space-y-12">
                                        <div className="space-y-6">
                                            <h4 className="text-[#C6A75E] text-[10px] tracking-[4px] uppercase font-black">Nearby Attractions</h4>
                                            <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4">
                                                {[
                                                    "Sri Modakondamma Temple – 5 kms",
                                                    "Madugula – 5 Kms",
                                                    "V.Madugula – 7 Kms",
                                                    "Jalampalli Reservoir – 18 kms",
                                                    "Krishnam Waterfalls – 19.6 kms",
                                                    "Chodavaram – 25 Kms",
                                                    "Devarapalli Waterfalls – 34.2 kms",
                                                    "K.Kotapadu – 35 Kms",
                                                    "Paderu – 37 kms",
                                                    "Vanajangi Hills – 43 kms",
                                                    "Sabbavaram – 45 Kms",
                                                    "Anakapalli – 52 Kms",
                                                    "Vepagunta – 58 Kms",
                                                    "Lambasingi Hill View – 65 kms",
                                                    "Vizag RTC Complex – 68 Kms",
                                                    "Gajuwaka – 72 Kms",
                                                    "Araku Hill View Point – 80 Kms",
                                                    "Kothapalli WaterFalls - 38 Kms"
                                                ].map((item, i) => (
                                                    <li key={i} className="flex items-center gap-4 text-white/80 group">
                                                        <div className="w-1.5 h-1.5 rounded-full bg-[#C6A75E] transition-transform group-hover:scale-150 shrink-0" />
                                                        <span className="text-sm tracking-wide">{item}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                            <p className="text-[#7A7A7A] text-sm italic pt-4">
                                                "These nearby landmarks make the location not only peaceful but also highly promising for tourism and future development."
                                            </p>
                                        </div>

                                        <div className="p-10 bg-[#161618] border border-white/5 rounded-3xl space-y-6">
                                            <h4 className="text-[#C6A75E] text-[10px] tracking-[4px] uppercase font-black">Lifestyle Amenities</h4>
                                            <div className="grid grid-cols-2 gap-4">
                                                {["Avenue Plantation", "Parks & Gardens", "Compound Wall", "Club House",
                                                    "Club Membership", "Swimming Pool", "Rain Dance", "Open Kitchen", "Open Theatre", "Cricket Net", "Open Bar Counter", "Kids Play Area",
                                                    "Security", "Spot Registration", "Bank Loan", "Vaastu"].map((item, i) => (
                                                        <div key={i} className="flex items-center gap-3">
                                                            <div className="w-2 h-2 border border-[#C6A75E]/40 rounded-full" />
                                                            <span className="text-xs text-[#B5B5B5]">{item}</span>
                                                        </div>
                                                    ))}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Main Infrastructure Narrative */}
                                    <div className="lg:col-span-7 space-y-10 text-[#B5B5B5] text-lg leading-[1.8] font-light">
                                        <p>
                                            The project features a <span className="text-white font-medium">Grand Entrance Arch</span> that welcomes you into a well-planned gated layout. Wide Black Top Roads of 40 feet and 33 feet ensure smooth internal connectivity throughout the layout, supported by a proper Open Drainage System designed for long-term infrastructure efficiency.
                                        </p>

                                        <p>
                                            Electricity provisions and eco-conscious elements like <span className="text-white font-medium">Parks & Gardens</span> and Avenue Plantation create a green and refreshing environment. Security is a priority, with 24/7 Security and a Total Compound Wall ensuring safety and exclusivity.
                                        </p>

                                        <p>
                                            For buyers, we offer <span className="text-[#C6A75E] font-medium">Bank Loan Availability</span> and Spot Registration to ensure a transparent and seamless documentation process. Every plot follows 100% Vaastu compliance, integrated with unique resort-style features like Rain Dance areas and Open Kitchen spaces.
                                        </p>

                                        <div className="pt-8 border-t border-white/5 space-y-8">
                                            <div className="flex flex-col md:flex-row md:items-center gap-8">
                                                <div className="space-y-1">
                                                    <span className="text-[10px] tracking-[3px] uppercase text-[#7A7A7A] block">Offer</span>
                                                    <span className="text-[#C6A75E] text-4xl font-bold">{project.currentPrice}</span>
                                                    <span className="text-[10px] text-[#7A7A7A] ml-2 font-bold uppercase tracking-widest">per sq. yard*</span>
                                                </div>
                                                <p className="flex-1 text-sm text-[#7A7A7A] italic">
                                                    offers unique advantages with its specialized plotting and layout architecture.
                                                </p>
                                            </div>

                                            <div className="bg-[transparent] border border-[#C6A75E]/20 p-8 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-8">
                                                <div className="space-y-2">
                                                    <h5 className="text-white font-serif text-lg">Ready to experience Astra Valley?</h5>
                                                    <p className="text-xs text-[#7A7A7A] tracking-wider uppercase">Contact Tatito Developers & Promoters Today</p>
                                                </div>
                                                <div className="flex flex-col items-end gap-1">
                                                    <span className="text-[#C6A75E] text-xl font-bold tracking-tighter">+91 9346809358</span>
                                                    <span className="text-[9px] text-[white] uppercase tracking-widest">taitodevelopersandpromoters@gmail.com<br />sales@tatitodevelopersandpromoters.com<br />support@tatitodevelopersandpromoters.com</span>

                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </section>

            {/* 2. INVESTMENT INTEGRITY SECTION */}
            {/* <section className="py-16 px-8 relative overflow-hidden bg-[#0B0B0D]"> */}
            <div className="absolute inset-4 border border-[#C6A75E]/10 rounded-[3rem] pointer-events-none z-[1]" />
            <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_70%_30%,rgba(198,167,94,0.05)_0%,transparent_60%)] pointer-events-none" />

            <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-32 items-center relative z-10">
                {/* <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="space-y-12"
                    >
                        <div className="flex items-center gap-4">
                            <Diamond className="w-5 h-5 text-[#C6A75E]" />
                            <span className="text-[#C6A75E] text-[10px] tracking-[6px] font-bold uppercase">Overview</span>
                        </div>
                        <h2 className="text-4xl md:text-5xl text-[#F5F5F5]" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700 }}>
                            Strategic <br /> <span className="text-[#C6A75E] italic">Investment Discovery</span>
                        </h2>
                        <p className="text-[#B5B5B5] text-lg leading-relaxed font-light font-body lowercase leading-relaxed" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                            {project.overview}
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
                            <div className="bg-[#161618] border border-white/5 p-10 group hover:border-[#C6A75E]/30 transition-all duration-700">
                                <div className="flex items-center gap-4 mb-4">
                                    <span className="text-[#C6A75E] text-3xl font-bold font-serif">A+</span>
                                    <div className="h-4 w-[1px] bg-white/10" />
                                    <span className="text-[9px] tracking-[3px] uppercase text-[#7A7A7A]">Investment Rating</span>
                                </div>
                                <p className="text-[#B5B5B5] text-sm">Secure assets with exponential appreciation potential.</p>
                            </div>
                            <div className="bg-[#161618] border border-white/5 p-10 group hover:border-[#C6A75E]/30 transition-all duration-700">
                                <div className="flex items-center gap-4 mb-4">
                                    <div className="w-10 h-10 border border-[#C6A75E]/40 flex items-center justify-center">
                                        <ShieldCheck className="w-5 h-5 text-[#C6A75E]" />
                                    </div>
                                    <span className="text-[9px] tracking-[3px] uppercase text-[#7A7A7A]">100% Legally Audited</span>
                                </div>
                                <p className="text-[#B5B5B5] text-sm">Transparent documentation and VMRDA approved layouts.</p>
                            </div>
                        </div>
                    </motion.div> */}

                {/* VMRDA Certification Reveal */}
                {/* <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="bg-[#161618] border border-[#C6A75E]/20 p-16 text-center space-y-10 relative group"
                    >
                        <div className="absolute top-0 left-0 w-16 h-16 border-t border-l border-[#C6A75E]/40" />
                        <div className="absolute bottom-0 right-0 w-16 h-16 border-b border-r border-[#C6A75E]/40" />

                        <img src={vmrdaLogo} className="h-24 mx-auto contrast-125 brightness-110 grayscale group-hover:grayscale-0 transition-all duration-1000" alt="VMRDA" />
                        <h3 className="text-2xl text-[#F5F5F5] font-serif tracking-widest uppercase">Certified Portfolio</h3>
                        <div className="w-16 h-[1px] bg-[#C6A75E] mx-auto" />
                        <p className="text-[#7A7A7A] text-[10px] tracking-[4px] uppercase font-bold">Registration Verified: VUDA/VMRDA-LP-2026</p>

                        <div className="pt-8 grid grid-cols-2 gap-6">
                            <div className="p-6 border border-white/5 text-center">
                                <span className="text-white text-xl font-bold block mb-1 font-serif">{project.currentPrice}</span>
                                <span className="text-[8px] tracking-[3px] uppercase text-[#B5B5B5]">Starting Market Value</span>
                            </div>
                            <div className="p-6 bg-[#C6A75E] text-black text-center group cursor-pointer">
                                <span className="text-xl font-bold block mb-1 font-serif">RESERVE</span>
                                <span className="text-[8px] tracking-[3px] uppercase font-bold">Secure Asset Unit</span>
                            </div>
                        </div>
                    </motion.div> */}
            </div>
            {/* </section> */}

            {/* 3. PREMIUM AMENITIES SYSTEM */}
            <section className="py-16 px-8 relative overflow-hidden bg-[#111113]">
                <div className="absolute inset-4 border border-[#C6A75E]/10 rounded-[3rem] pointer-events-none z-[1]" />
                <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_30%_50%,rgba(198,167,94,0.05)_0%,transparent_70%)] pointer-events-none" />

                <div className="max-w-[1440px] mx-auto relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-14"
                    >
                        {/* <span className="text-[#C6A75E] tracking-[6px] text-xs font-bold uppercase mb-4 block"></span> */}
                        <h2 className="text-4xl md:text-5xl text-[#F5F5F5]" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700 }}>
                            <span className="text-[#C6A75E] italic">Amenities & Highlights</span>
                        </h2>
                    </motion.div>

                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-12">
                        {project.amenities.map((amenity, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, scale: 0.98 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                className="group relative h-[380px] overflow-hidden bg-[#161618] border border-white/5 transition-all duration-700 hover:border-[#C6A75E]/30"
                            >
                                <img src={amenity.image} className="w-full h-full object-cover group-hover:scale-110 transition-all duration-1000 contrast-110" alt={amenity.name} />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0D] via-transparent to-transparent opacity-80" />
                                <div className="absolute bottom-8 left-8 right-8">
                                    <h4 className="text-xl text-[#F5F5F5] font-serif tracking-wide transition-colors duration-500 group-hover:text-[#C6A75E]">{amenity.name}</h4>
                                    <div className="w-8 h-[1px] bg-[#C6A75E] mt-4 group-hover:w-full transition-all duration-700" />
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 4. UNIFIED PROJECT TABS SYSTEM */}
            <ProjectTabs project={project as any} selectedPhase={selectedPhase} />

            {/* DOCUMENT VIEWER SEGMENT */}
            {/* <section className="py-24 bg-[#0B0B0D] relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(198,167,94,0.03)_0%,transparent_70%)] pointer-events-none" />
                <div className="max-w-7xl mx-auto px-8 relative z-10">
                    <div className="flex flex-col items-center space-y-16">
                        <div className="text-center space-y-4">
                            <span className="text-[#C6A75E] tracking-[10px] text-[10px] font-black uppercase">Technical Archive</span>
                            <h2 className="text-4xl md:text-6xl text-white font-serif">Project <span className="text-[#C6A75E] italic">Documentation</span></h2>
                        </div>

                        <div className="flex flex-wrap justify-center gap-4 bg-[#161618] p-2 rounded-2xl border border-white/5">
                            {docData.map((doc, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => setActiveDoc(idx)}
                                    className={`px-8 py-4 rounded-xl text-[10px] tracking-[4px] uppercase font-black transition-all duration-500 ${activeDoc === idx
                                        ? 'bg-[#C6A75E] text-black shadow-2xl scale-105'
                                        : 'text-white hover:text-[#C6A75E]'
                                        }`}
                                >
                                    {doc.label}
                                </button>
                            ))}
                        </div>

                        <div className="w-full max-w-5xl mx-auto space-y-12">
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={activeDoc}
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -30 }}
                                    transition={{ duration: 0.8, ease: "circOut" }}
                                    className="relative group rounded-3xl overflow-hidden border border-white/10 aspect-[16/9] shadow-3xl"
                                >
                                    <img
                                        src={docData[activeDoc].image}
                                        className="w-full h-full object-cover grayscale-[0.5] group-hover:grayscale-0 transition-all duration-1000"
                                        alt={docData[activeDoc].label}
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                                    <div className="absolute bottom-10 left-10 space-y-2">
                                        <h4 className="text-3xl text-white font-serif italic">{docData[activeDoc].label}</h4>
                                        <p className="text-[#B5B5B5] text-sm font-light max-w-sm">{docData[activeDoc].desc}</p>
                                    </div>
                                </motion.div>
                            </AnimatePresence>

                            <div className="flex justify-center">
                                <a
                                    href={docData[activeDoc].file}
                                    download
                                    className="flex items-center gap-6 px-12 py-5 bg-white text-black rounded-sm text-[10px] tracking-[6px] uppercase font-black hover:bg-[#C6A75E] transition-all duration-500 shadow-3xl group"
                                >
                                    <FileText className="w-5 h-5 group-hover:scale-110 transition-transform" />
                                    Download Full Document Here
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </section> */}

            {/* 4. STRATEGIC CONNECTIVITY HUB */}
            <section className="py-16 px-8 relative overflow-hidden bg-[#0B0B0D]">
                <div className="absolute inset-4 border border-[#C6A75E]/10 rounded-[3rem] pointer-events-none z-[1]" />
                <div className="absolute bottom-0 right-0 w-full h-full bg-[radial-gradient(circle_at_70%_70%,rgba(198,167,94,0.05)_0%,transparent_60%)] pointer-events-none" />

                <div className="max-w-[1440px] mx-auto relative z-10">
                    {/* Header */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mb-16 space-y-4"
                    >
                        {/* <div className="flex items-center gap-4">
                            <Globe className="w-4 h-4 text-[#C6A75E]" />
                            <span className="text-[#C6A75E] text-[10px] tracking-[6px] font-black uppercase">Proximity Hub</span>
                        </div> */}
                        <h2 className="text-4xl md:text-7xl text-[#F5F5F5] font-serif leading-none">
                            Minutes From <span className="text-[#C6A75E] italic">Everywhere</span>
                        </h2>
                    </motion.div>

                    {(() => {
                        const connectivity = project.technicalDetails?.location?.connectivity || [];
                        const flatItems = connectivity.length > 0
                            ? connectivity.flatMap((c: any) => c.items.map((item: string, i: number) => {
                                const splitDash = item.includes('–') ? '–' : (item.includes('-') ? '-' : null);
                                return {
                                    item: splitDash ? item.split(splitDash)[0].trim() : item,
                                    distance: splitDash ? item.split(splitDash)[1].trim() : "Nearby",
                                    image: (c.itemImages && c.itemImages[i]) || c.image || project.heroImage,
                                    category: c.category
                                };
                            }))
                            : project.highlights.map(h => ({ item: h.detail, distance: '', image: h.image, category: 'Highlights' }));

                        const topItemsCount = 18;
                        const topItems = flatItems.slice(0, topItemsCount);
                        const bottomItems = flatItems.slice(topItemsCount);

                        return (
                            <div className="flex flex-col gap-12">
                                {/* Top Section: Left list 01-17 + Right Image */}
                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                                    {/* Left: list of 17 items */}
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 h-fit items-start content-start">
                                        {topItems.map((itemInfo: any, idx: number) => {
                                            const isActive = activePoint === idx;
                                            const displayIdx = String(idx + 1).padStart(2, '0');
                                            return (
                                                <button
                                                    key={idx}
                                                    onClick={() => setActivePoint(idx)}
                                                    className={`group w-full flex items-center justify-between p-4 rounded-xl border transition-all duration-500 ${isActive
                                                        ? 'bg-[#161618] border-[#C6A75E] shadow-[0_10px_30px_rgba(198,167,94,0.1)] scale-[1.02]'
                                                        : 'bg-white/[0.01] border-white/5 hover:border-white/10'
                                                        }`}
                                                >
                                                    <div className="flex items-center gap-4 text-left overflow-hidden">
                                                        <span className={`text-[10px] font-black tracking-[2px] shrink-0 ${isActive ? 'text-[#C6A75E]' : 'text-[#444]'}`}>
                                                            {displayIdx}
                                                        </span>
                                                        <span className={`text-[12px] font-bold tracking-wide transition-colors truncate ${isActive ? 'text-white' : 'text-[#B5B5B5]'}`}>
                                                            {itemInfo.item}
                                                        </span>
                                                    </div>
                                                    <ChevronRight className={`w-3.5 h-3.5 shrink-0 transition-all ${isActive ? 'text-[#C6A75E] rotate-90' : 'text-white/20 group-hover:text-white'}`} />
                                                </button>
                                            );
                                        })}
                                    </div>

                                    {/* Right: Big Image */}
                                    <div className="h-full min-h-[400px] lg:sticky lg:top-8">
                                        <div className="relative w-full h-full rounded-[3rem] overflow-hidden border border-[#C6A75E]/30 shadow-3xl bg-black">
                                            <AnimatePresence mode="wait">

                                                {(() => {
                                                    const currentActiveItem = flatItems[activePoint] || flatItems[0];
                                                    return (
                                                        <motion.div
                                                            key={activePoint}
                                                            initial={{ opacity: 0, scale: 1.05 }}
                                                            animate={{ opacity: 1, scale: 1 }}
                                                            exit={{ opacity: 0, scale: 0.98 }}
                                                            transition={{ duration: 0.8 }}
                                                            className="absolute inset-0"
                                                        >
                                                            <img
                                                                src={currentActiveItem?.image}
                                                                onError={(e: any) => {
                                                                    const categoryMatch = (connectivity as any[]).find((c: any) => c.category === currentActiveItem.category);
                                                                    e.target.src = categoryMatch?.image || project.heroImage;
                                                                }}
                                                                className="w-full h-full object-cover brightness-[0.55] transition-transform duration-[3000ms]"
                                                                alt="Selected Landmark"
                                                            />
                                                            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

                                                            <div className="absolute inset-x-0 bottom-0 p-8 md:p-12 space-y-4">
                                                                <div className="flex items-center gap-4">
                                                                    <div className="w-10 h-[2px] bg-[#C6A75E]" />
                                                                    <span className="text-[#C6A75E] text-[10px] font-bold tracking-[6px] uppercase">
                                                                        {currentActiveItem?.category || 'Strategic Point'}
                                                                    </span>
                                                                </div>
                                                                <h4 className="text-3xl md:text-5xl text-white font-serif italic leading-tight">
                                                                    "{currentActiveItem?.item}"
                                                                    <span className="block text-xl md:text-2xl mt-4 opacity-100 not-italic font-sans font-black text-[#C6A75E]">
                                                                        — {currentActiveItem?.distance}
                                                                    </span>
                                                                </h4>
                                                            </div>
                                                        </motion.div>
                                                    );
                                                })()}
                                            </AnimatePresence>
                                        </div>
                                    </div>
                                </div>

                                {/* Bottom Layout for 19+ */}
                                {bottomItems.length > 0 && (
                                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
                                        {bottomItems.map((itemInfo: any, idx: number) => {
                                            const globalIdx = topItemsCount + idx;
                                            const isActive = activePoint === globalIdx;
                                            const displayIdx = String(globalIdx + 1).padStart(2, '0');
                                            return (
                                                <button
                                                    key={idx}
                                                    onClick={() => setActivePoint(globalIdx)}
                                                    className={`group w-full flex items-center justify-start gap-4 p-4 rounded-xl border transition-all duration-500 ${isActive
                                                        ? 'bg-[#161618] border-[#C6A75E] shadow-2xl'
                                                        : 'bg-white/[0.01] border-white/5 hover:border-white/10'
                                                        }`}
                                                >
                                                    <span className={`text-[10px] font-black tracking-[1px] shrink-0 ${isActive ? 'text-[#C6A75E]' : 'text-[#444]'}`}>
                                                        {displayIdx}
                                                    </span>
                                                    <span className={`text-[11px] font-semibold tracking-wide transition-colors truncate text-left ${isActive ? 'text-white' : 'text-[#B5B5B5]'}`}>
                                                        {itemInfo.item}
                                                    </span>
                                                </button>
                                            );
                                        })}
                                    </div>
                                )}
                            </div>
                        );
                    })()}
                </div>
            </section>

            <ProjectTeam />

            {/* 7. READY TO EXPERIENCE CTA */}
            <section className="relative py-48 min-h-[600px] flex items-center overflow-hidden group">
                <div className="absolute inset-0 z-0">
                    <img
                        src="https://raw.githubusercontent.com/BOINISRIHARI/Portfolio-Srihari/refs/heads/main/ChatGPT%20Image%20Mar%207%2C%202026%2C%2002_02_40%20AM.png"
                        className="w-full h-full  "
                        alt="CTA BG"
                    />
                    <div className="absolute inset-0 bg-black/50" />
                </div>

                <div className="max-w-[1440px] mx-auto px-8 relative z-10">
                    <div className="flex flex-col gap-12">
                        {/* Text Content - Right Aligned on Desktop */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="w-full lg:w-[600px] lg:ml-auto lg:text-right space-y-6"
                        >
                            <div className="space-y-4">
                                <h2 className="text-2xl md:text-5xl lg:text-5xl text-white font-serif leading-[1.1]">
                                    Ready to <br />experience <br />{id === 'astra-valley' ? 'Sagaram Village' : project.location}'s <br />most prestigious<br /> lifestyle?
                                </h2>
                                <p className="text-[#C6A75E] text-sm md:text-base tracking-[6px] uppercase font-black">
                                    Schedule a visit to our model project
                                </p>
                            </div>
                        </motion.div>
                    </div>
                </div>

                {/* Actions & Fast Contact - Horizontal Flex at Bottom */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="absolute bottom-0 inset-x-0 p-4 md:p-6 bg-black/60 backdrop-blur-3xl border-t border-white/10 flex flex-col lg:flex-row items-center gap-8 lg:gap-12 w-full z-20"
                >
                            {/* Primary Buttons */}
                            <div className="flex flex-wrap gap-4 shrink-0">
                                <button
                                    onClick={() => setIsContactModalOpen(true)}
                                    className="px-10 py-5 bg-[#C6A75E] text-black hover:bg-white transition-all duration-500 text-[10px] tracking-[4px] uppercase font-black rounded-xl shadow-2xl"
                                >
                                    Contact Now
                                </button>
                                <button
                                    onClick={() => setIsVisitModalOpen(true)}
                                    className="px-10 py-5 border border-white/20 text-white hover:bg-white hover:text-black transition-all duration-500 text-[10px] tracking-[4px] uppercase font-black rounded-xl"
                                >
                                    Book Site Visit
                                </button>
                            </div>

                            {/* Divider on Desktop */}
                            <div className="hidden lg:block w-[1px] h-12 bg-white/10" />

                            {/* Horizontal Contacts */}
                            <div className="flex flex-wrap items-center gap-4 lg:gap-10">
                                {/* Phone */}
                                <a href="tel:+919346809358" className="flex items-center gap-4 group">
                                    <div className="w-12 h-12 rounded-full border border-[#C6A75E]/20 flex items-center justify-center group-hover:bg-[#C6A75E] transition-all duration-500">
                                        <Phone className="w-4 h-4 text-[#C6A75E] group-hover:text-black" />
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-[10px] tracking-[2px] uppercase text-white/40 font-bold">Direct Line</span>
                                        <span className="text-sm md:text-base text-white font-serif group-hover:text-[#C6A75E] transition-all">+91 9346809358</span>
                                    </div>
                                </a>

                                {/* WhatsApp */}
                                <a href="https://wa.me/919346809358" target="_blank" className="flex items-center gap-4 group">
                                    <div className="w-12 h-12 rounded-full border border-[#C6A75E]/20 flex items-center justify-center bg-white/[0.05] group-hover:bg-[#C6A75E] transition-all duration-500">
                                        <MessageSquare className="w-4 h-4 text-[#C6A75E] group-hover:text-black" />
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-[10px] tracking-[2px] uppercase text-white/40 font-bold">WhatsApp</span>
                                        <span className="text-sm md:text-base text-white font-serif group-hover:text-[#C6A75E] transition-all">+91 9346809358</span>
                                    </div>
                                </a>

                                {/* Email Strip */}
                                <div className="flex items-center gap-4 opacity-60">
                                    <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center">
                                        <Mail className="w-4 h-4 text-white" />
                                    </div>
                                    <div className="hidden md:flex flex-col">
                                        <span className="text-[9px] text-white/30 uppercase tracking-[2px]">Email Concierge</span>
                                        <span className="text-[11px] text-white/80">tatitodevelopersandpromoters@gmail.com</span>
                                        <span className="text-[11px] text-white/80">sales@tatitodevelopersandpromoters.com</span>
                                        <span className="text-[11px] text-white/80">support@tatitodevelopersandpromoters.com</span>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
            </section>

            {/* 8. FAQ SECTION */}
            <section className="relative py-16 bg-[#0B0B0D] overflow-hidden">
                <div className="absolute inset-0 opacity-20">
                    <img
                        src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070"
                        className="w-full h-full object-cover grayscale"
                        alt="FAQ BG"
                    />
                </div>

                <div className="max-w-[1440px] mx-auto px-8 relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
                        <div className="space-y-6">
                            <span className="text-[#C6A75E] tracking-[8px] text-[10px] font-bold uppercase block">Information Hub</span>
                            <h2 className="text-6xl md:text-8xl text-white font-serif uppercase">FAQs</h2>
                            <div className="w-20 h-1 bg-[#C6A75E]" />
                        </div>

                        <div className="space-y-4 bg-black/60 backdrop-blur-xl p-8 lg:p-12 border border-white/5 rounded-3xl">
                            {[
                                { q: `Is ${project.name} RERA registered?`, a: "Yes, this is a fully VMRDA/TUDA approved and RERA-registered project for absolute peace of mind." },
                                { q: "What plot and villa configurations are available?", a: "We offer a diverse range of options tailored to luxury living and strategic investment." },
                                { q: "What makes this destination unique?", a: "The perfect blend of natural beauty, strategic location, and world-class infrastructure." },
                                { q: "Is financing available?", a: "Yes, we facilitate easy bank loan options with leading financial institutions." }
                            ].map((faq: any, idx: number) => (
                                <div key={idx} className="border-b border-white/10 last:border-0">
                                    <button
                                        onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                                        className="w-full py-6 flex items-center justify-between text-left group"
                                    >
                                        <span className={`text-sm md:text-base tracking-wide transition-colors ${openFaq === idx ? 'text-[#C6A75E]' : 'text-[#F5F5F5] group-hover:text-[#C6A75E]'}`}>
                                            {faq.q}
                                        </span>
                                        <ChevronDown className={`w-4 h-4 text-[#C6A75E] transition-transform duration-500 ${openFaq === idx ? 'rotate-180' : ''}`} />
                                    </button>
                                    <AnimatePresence>
                                        {openFaq === idx && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: "auto", opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                className="overflow-hidden"
                                            >
                                                <p className="pb-8 text-[#B5B5B5] text-sm md:text-base leading-relaxed max-w-2xl font-light">
                                                    {faq.a}
                                                </p>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <BookSiteVisitModal
                isOpen={isVisitModalOpen}
                onClose={() => setIsVisitModalOpen(false)}
                projectName={project.name}
            />

            <ContactModal
                isOpen={isContactModalOpen}
                onClose={() => setIsContactModalOpen(false)}
                projectName={project.name}
            />
        </div>
    );
}

