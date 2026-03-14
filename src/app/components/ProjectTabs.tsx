import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
    Layout, FileText, Ruler, Hammer, BookOpen,
    Play, ShieldCheck, ChevronRight, Route, RotateCw
} from 'lucide-react';



interface MediaItem {
    type: 'image' | 'video' | 'youtube';
    src: string;
    caption: string;
}

interface ConnectivityItem {
    category: string;
    items: string[];
}

interface ProjectTabsProps {
    project: {
        name: string;
        location: string;
        heroImage?: string;
        amenities?: Array<{ name: string; image: string }>;
        technicalDetails?: {
            amenities?: { title?: string; list?: string[]; images?: Array<{ src: string; caption: string }> };
            floorplans?: { title?: string; list?: string[]; images?: Array<{ src: string; caption: string }>; xlsx?: string };
            specifications?: { title?: string; list?: string[]; images?: Array<{ src: string; caption: string }> };
            location?: { title?: string; connectivity?: ConnectivityItem[]; mapImage?: string; mapEmbed?: string; googleMapsUrl?: string };
            sitelayout?: { title?: string; pdf?: string; phase1Pdf?: string; phase2Pdf?: string; phase1FullPdf?: string; phase2FullPdf?: string; vmrdaPdf?: string; list?: string[] };
            wip?: { title?: string; media?: MediaItem[]; list?: string[] };
            ebroucher?: { title?: string; pdf?: string; list?: string[] };
        };
    };
    initialTab?: string;
    selectedPhase?: number;
}

export const ProjectTabs: React.FC<ProjectTabsProps> = ({ project, initialTab = 'amenities', selectedPhase = 0 }) => {
    const [activeTab, setActiveTab] = useState(initialTab);
    const [activeTechIndex, setActiveTechIndex] = useState(0);
    const [wipFilter, setWipFilter] = useState<'All' | 'Images' | 'Videos'>('All');
    const [activePhase, setActivePhase] = useState<'Phase 1' | 'Phase 2'>(selectedPhase === 1 ? 'Phase 2' : 'Phase 1');
    const [facingFilter, setFacingFilter] = useState('All');
    const [statusFilter, setStatusFilter] = useState('All');
    const [showVmrdaInIframe, setShowVmrdaInIframe] = useState(false);
    const [rotation, setRotation] = useState(0);



    useEffect(() => {
        setActivePhase(selectedPhase === 1 ? 'Phase 2' : 'Phase 1');
    }, [selectedPhase]);


    // Removed useEffect to prevent auto-sliding from propagating to the plot inventory

    const plotData = {
        'Phase 1': [
            { id: "1", facing: "East", dims: "50 x 56", yards: "311.11", sqft: "2800", status: "Sold Out", type: "Premium" },
            { id: "2", facing: "East", dims: "48 x 58", yards: "309.33", sqft: "2784", status: "Sold Out", type: "Premium" },
            { id: "3", facing: "East", dims: "40 x 62", yards: "275.55", sqft: "2480", status: "Sold Out", type: "Premium" },
            { id: "4", facing: "East", dims: "40 x 63", yards: "280.00", sqft: "2520", status: "Sold Out", type: "Premium" },
            { id: "5", facing: "East", dims: "40 x 65", yards: "288.88", sqft: "2600", status: "Sold Out", type: "Premium" },
            { id: "6", facing: "East", dims: "40 x 84", yards: "373.33", sqft: "3360", status: "Sold Out", type: "Premium" },
            { id: "7", facing: "North East", dims: "40 x 25", yards: "111.11", sqft: "1000", status: "Sold Out", type: "Premium" },
            { id: "8", facing: "North", dims: "42 x 38", yards: "177.33", sqft: "1596", status: "Sold Out", type: "Premium" },
            { id: "9", facing: "South", dims: "44 x 60", yards: "293.33", sqft: "2640", status: "Sold Out", type: "Premium" },
            { id: "10", facing: "South East", dims: "60 x 40", yards: "266.66", sqft: "2400", status: "Sold Out", type: "Premium" },
            { id: "11", facing: "East", dims: "40 x 60", yards: "266.66", sqft: "2400", status: "Sold Out", type: "Premium" },
            { id: "12", facing: "North East", dims: "60 x 40", yards: "266.66", sqft: "2400", status: "Sold Out", type: "Premium" },
            { id: "13", facing: "North", dims: "42 x 60", yards: "280.00", sqft: "2520", status: "Sold Out", type: "Premium" },
            { id: "14", facing: "South", dims: "42 x 45", yards: "210.00", sqft: "1890", status: "Sold Out", type: "Premium" },
            { id: "15", facing: "South", dims: "30 x 45", yards: "150.00", sqft: "1350", status: "Sold Out", type: "Premium" },
            { id: "16", facing: "South", dims: "30 x 45", yards: "150.00", sqft: "1350", status: "Sold Out", type: "Premium" },
            { id: "17", facing: "South", dims: "30 x 45", yards: "150.00", sqft: "1350", status: "Sold Out", type: "Premium" },
            { id: "18", facing: "South", dims: "30 x 45", yards: "150.00", sqft: "1350", status: "Sold Out", type: "Premium" },
            { id: "19", facing: "South", dims: "30 x 45", yards: "150.00", sqft: "1350", status: "Sold Out", type: "Premium" },
            { id: "20", facing: "South", dims: "30 x 45", yards: "150.00", sqft: "1350", status: "Available", type: "Premium" },
            { id: "21", facing: "South", dims: "30 x 45", yards: "150.00", sqft: "1350", status: "Available", type: "Premium" },
            { id: "22", facing: "South", dims: "30 x 45", yards: "150.00", sqft: "1350", status: "Available", type: "Premium" },
            { id: "23", facing: "South", dims: "30 x 45", yards: "150.00", sqft: "1350", status: "Available", type: "Premium" },
            { id: "24", facing: "South", dims: "30 x 45", yards: "150.00", sqft: "1350", status: "Available", type: "Premium" },
            { id: "25", facing: "South", dims: "30 x 45", yards: "150.00", sqft: "1350", status: "Available", type: "Premium" },
            { id: "26", facing: "South", dims: "30 x 45", yards: "150.00", sqft: "1350", status: "Available", type: "Premium" },
            { id: "27", facing: "South", dims: "30 x 45", yards: "150.00", sqft: "1350", status: "Available", type: "Premium" },
            { id: "28", facing: "South", dims: "30 x 45", yards: "150.00", sqft: "1350", status: "Available", type: "Premium" },
            { id: "29", facing: "South East", dims: "40 x 60", yards: "266.66", sqft: "2400", status: "Sold Out", type: "Premium" },
            { id: "30", facing: "East", dims: "35 x 54", yards: "210.00", sqft: "1890", status: "Sold Out", type: "Premium" },
            { id: "31", facing: "East", dims: "31 x 54", yards: "186.00", sqft: "1674", status: "Available", type: "Premium" },
            { id: "32", facing: "East", dims: "32 x 82", yards: "291.55", sqft: "2624", status: "Available", type: "Premium" },
            { id: "33", facing: "East", dims: "40 x 72", yards: "320.00", sqft: "2880", status: "Available", type: "Premium" },
            { id: "34", facing: "West", dims: "28 x 30", yards: "93.33", sqft: "840", status: "Available", type: "Premium" },
            { id: "35", facing: "West", dims: "30 x 60", yards: "200.00", sqft: "1800", status: "Available", type: "Premium" },
            { id: "36", facing: "West", dims: "30 x 60", yards: "200.00", sqft: "1800", status: "Available", type: "Premium" },
            { id: "37", facing: "West", dims: "30 x 60", yards: "200.00", sqft: "1800", status: "Available", type: "Premium" },
            { id: "39", facing: "East", dims: "30 x 60", yards: "200.00", sqft: "1800", status: "Available", type: "Premium" },
            { id: "40", facing: "East", dims: "30 x 60", yards: "200.00", sqft: "1800", status: "Available", type: "Premium" },
            { id: "41", facing: "East", dims: "30 x 60", yards: "200.00", sqft: "1800", status: "Available", type: "Premium" },
            { id: "42", facing: "East", dims: "31 x 60", yards: "206.66", sqft: "1860", status: "Available", type: "Premium" },
            { id: "43", facing: "West", dims: "34 x 60", yards: "226.66", sqft: "2040", status: "Available", type: "Premium" },
            { id: "44", facing: "West", dims: "30 x 60", yards: "200.00", sqft: "1800", status: "Available", type: "Premium" },
            { id: "45", facing: "West", dims: "30 x 60", yards: "200.00", sqft: "1800", status: "Available", type: "Premium" },
            { id: "46", facing: "West", dims: "30 x 60", yards: "200.00", sqft: "1800", status: "Available", type: "Premium" },
            { id: "47", facing: "West", dims: "30 x 60", yards: "200.00", sqft: "1800", status: "Available", type: "Premium" },
            { id: "49", facing: "South East", dims: "40 x 65", yards: "288.88", sqft: "2600", status: "Available", type: "Premium" },
            { id: "50", facing: "East", dims: "30 x 65", yards: "216.66", sqft: "1950", status: "Available", type: "Premium" },
            { id: "51", facing: "East", dims: "30 x 65", yards: "216.66", sqft: "1950", status: "Available", type: "Premium" },
            { id: "52", facing: "East", dims: "30 x 65", yards: "216.66", sqft: "1950", status: "Available", type: "Premium" },
            { id: "53", facing: "East", dims: "65 x 70", yards: "505.55", sqft: "4550", status: "Available", type: "Premium" },
            { id: "54", facing: "North West", dims: "36 x 60", yards: "240.00", sqft: "2160", status: "Available", type: "Premium" },
            { id: "55", facing: "East", dims: "36 x 60", yards: "240.00", sqft: "2160", status: "Available", type: "Premium" },
            { id: "56", facing: "East", dims: "34 x 60", yards: "226.66", sqft: "2040", status: "Available", type: "Premium" },
            { id: "57", facing: "South - Mortgage", dims: "50 x 98", yards: "544.44", sqft: "4900", status: "Sold Out", type: "Premium" },
            { id: "58", facing: "West", dims: "30 x 50", yards: "166.66", sqft: "1500", status: "Sold Out", type: "Premium" },
            { id: "59", facing: "West", dims: "30 x 50", yards: "166.66", sqft: "1500", status: "Available", type: "Premium" },
            { id: "60", facing: "South West", dims: "38 x 50", yards: "211.11", sqft: "1900", status: "Available", type: "Premium" },
            { id: "61", facing: "North - Mortgage", dims: "30 x 60", yards: "200.00", sqft: "1800", status: "Sold Out", type: "Premium" },
            { id: "62", facing: "North - Mortgage", dims: "30 x 60", yards: "200.00", sqft: "1800", status: "Sold Out", type: "Premium" },
            { id: "63", facing: "North - Mortgage", dims: "30 x 60", yards: "200.00", sqft: "1800", status: "Sold Out", type: "Premium" },
            { id: "64", facing: "North - Mortgage", dims: "30 x 60", yards: "200.00", sqft: "1800", status: "Sold Out", type: "Premium" },
            { id: "65", facing: "North - Mortgage", dims: "30 x 60", yards: "200.00", sqft: "1800", status: "Sold Out", type: "Premium" },
            { id: "66", facing: "North - Mortgage", dims: "30 x 60", yards: "200.00", sqft: "1800", status: "Sold Out", type: "Premium" },
            { id: "67", facing: "North - Mortgage", dims: "30 x 60", yards: "200.00", sqft: "1800", status: "Sold Out", type: "Premium" },
            { id: "68", facing: "North - Mortgage", dims: "30 x 60", yards: "200.00", sqft: "1800", status: "Sold Out", type: "Premium" },
            { id: "69", facing: "North - Mortgage", dims: "30 x 60", yards: "200.00", sqft: "1800", status: "Sold Out", type: "Premium" },
            { id: "70", facing: "North - Mortgage", dims: "30 x 60", yards: "200.00", sqft: "1800", status: "Sold Out", type: "Premium" },
            { id: "71", facing: "North West - Mortgage", dims: "50 x 60", yards: "333.33", sqft: "3000", status: "Sold Out", type: "Premium" },
            { id: "72", facing: "North East", dims: "40 x 60", yards: "266.66", sqft: "2400", status: "Sold Out", type: "Premium" },
            { id: "73", facing: "North", dims: "30 x 60", yards: "200.00", sqft: "1800", status: "Sold Out", type: "Premium" },
            { id: "74", facing: "North", dims: "30 x 60", yards: "200.00", sqft: "1800", status: "Available", type: "Premium" },
            { id: "75", facing: "North", dims: "30 x 60", yards: "200.00", sqft: "1800", status: "Available", type: "Premium" },
            { id: "76", facing: "North", dims: "30 x 60", yards: "200.00", sqft: "1800", status: "Sold Out", type: "Premium" },
            { id: "77", facing: "North", dims: "30 x 60", yards: "200.00", sqft: "1800", status: "Available", type: "Premium" },
            { id: "78", facing: "North", dims: "30 x 60", yards: "200.00", sqft: "1800", status: "Available", type: "Premium" },
            { id: "79", facing: "North", dims: "30 x 60", yards: "200.00", sqft: "1800", status: "Sold Out", type: "Premium" },
            { id: "80", facing: "North", dims: "30 x 60", yards: "200.00", sqft: "1800", status: "Sold Out", type: "Premium" },
            { id: "81", facing: "North", dims: "30 x 60", yards: "200.00", sqft: "1800", status: "Sold Out", type: "Premium" },
            { id: "82", facing: "North", dims: "30 x 60", yards: "200.00", sqft: "1800", status: "Sold Out", type: "Premium" },
            { id: "83", facing: "North", dims: "30 x 60", yards: "200.00", sqft: "1800", status: "Sold Out", type: "Premium" },
            { id: "84", facing: "North", dims: "30 x 60", yards: "200.00", sqft: "1800", status: "Sold Out", type: "Premium" },
            { id: "85", facing: "North", dims: "30 x 60", yards: "200.00", sqft: "1800", status: "Sold Out", type: "Premium" },
            { id: "86", facing: "North", dims: "30 x 60", yards: "200.00", sqft: "1800", status: "Sold Out", type: "Premium" },
            { id: "87", facing: "North West", dims: "45 x 60", yards: "300.00", sqft: "2700", status: "Sold Out", type: "Premium" },
            { id: "88", facing: "South West", dims: "45 x 60", yards: "300.00", sqft: "2700", status: "Sold Out", type: "Premium" },
            { id: "89", facing: "South", dims: "30 x 60", yards: "200.00", sqft: "1800", status: "Sold Out", type: "Premium" },
            { id: "90", facing: "South", dims: "30 x 60", yards: "200.00", sqft: "1800", status: "Available", type: "Premium" },
            { id: "91", facing: "South", dims: "30 x 60", yards: "200.00", sqft: "1800", status: "Available", type: "Premium" },
            { id: "92", facing: "South", dims: "30 x 60", yards: "200.00", sqft: "1800", status: "Available", type: "Premium" },
            { id: "93", facing: "South", dims: "30 x 60", yards: "200.00", sqft: "1800", status: "Available", type: "Premium" },
            { id: "94", facing: "South", dims: "30 x 60", yards: "200.00", sqft: "1800", status: "Available", type: "Premium" },
            { id: "95", facing: "South", dims: "30 x 60", yards: "200.00", sqft: "1800", status: "Available", type: "Premium" },
            { id: "96", facing: "South", dims: "30 x 60", yards: "200.00", sqft: "1800", status: "Available", type: "Premium" },
            { id: "97", facing: "South", dims: "30 x 60", yards: "200.00", sqft: "1800", status: "Available", type: "Premium" },
            { id: "98", facing: "South", dims: "30 x 60", yards: "200.00", sqft: "1800", status: "Available", type: "Premium" },
            { id: "99", facing: "South", dims: "30 x 60", yards: "200.00", sqft: "1800", status: "Available", type: "Premium" },
            { id: "100", facing: "South", dims: "30 x 60", yards: "200.00", sqft: "1800", status: "Available", type: "Premium" },
            { id: "101", facing: "South", dims: "30 x 60", yards: "200.00", sqft: "1800", status: "Available", type: "Premium" },
            { id: "102", facing: "South", dims: "30 x 60", yards: "200.00", sqft: "1800", status: "Available", type: "Premium" },
            { id: "103", facing: "South East", dims: "40 x 60", yards: "266.66", sqft: "2400", status: "Sold Out", type: "Premium" },
            { id: "104", facing: "South West - Mortgage", dims: "50 x 60", yards: "333.33", sqft: "3000", status: "Sold Out", type: "Premium" },
            { id: "105", facing: "South - Mortgage", dims: "30 x 60", yards: "200.00", sqft: "1800", status: "Sold Out", type: "Premium" },
            { id: "106", facing: "South - Mortgage", dims: "30 x 60", yards: "200.00", sqft: "1800", status: "Sold Out", type: "Premium" },
            { id: "107", facing: "South - Mortgage", dims: "30 x 60", yards: "200.00", sqft: "1800", status: "Sold Out", type: "Premium" },
            { id: "108", facing: "South - Mortgage", dims: "30 x 60", yards: "200.00", sqft: "1800", status: "Sold Out", type: "Premium" },
            { id: "109", facing: "South - Mortgage", dims: "30 x 60", yards: "200.00", sqft: "1800", status: "Sold Out", type: "Premium" },
            { id: "110", facing: "South - Mortgage", dims: "30 x 60", yards: "200.00", sqft: "1800", status: "Sold Out", type: "Premium" },
            { id: "111", facing: "South - Mortgage", dims: "30 x 60", yards: "200.00", sqft: "1800", status: "Sold Out", type: "Premium" },
            { id: "112", facing: "South - Mortgage", dims: "30 x 60", yards: "200.00", sqft: "1800", status: "Sold Out", type: "Premium" },
            { id: "113", facing: "South - Mortgage", dims: "30 x 60", yards: "200.00", sqft: "1800", status: "Sold Out", type: "Premium" },
            { id: "114", facing: "South - Mortgage", dims: "30 x 60", yards: "200.00", sqft: "1800", status: "Sold Out", type: "Premium" },
            { id: "115", facing: "North", dims: "27 x 60", yards: "180.00", sqft: "1620", status: "Available", type: "Premium" },
            { id: "116", facing: "North", dims: "30 x 60", yards: "200.00", sqft: "1800", status: "Available", type: "Premium" },
            { id: "117", facing: "North", dims: "30 x 60", yards: "200.00", sqft: "1800", status: "Available", type: "Premium" },
            { id: "118", facing: "North", dims: "30 x 60", yards: "200.00", sqft: "1800", status: "Available", type: "Premium" },
            { id: "119", facing: "North", dims: "30 x 60", yards: "200.00", sqft: "1800", status: "Available", type: "Premium" },
            { id: "120", facing: "North", dims: "30 x 60", yards: "200.00", sqft: "1800", status: "Available", type: "Premium" },
            { id: "121", facing: "North", dims: "30 x 60", yards: "200.00", sqft: "1800", status: "Available", type: "Premium" },
            { id: "122", facing: "North", dims: "30 x 60", yards: "200.00", sqft: "1800", status: "Available", type: "Premium" },
            { id: "123", facing: "North", dims: "30 x 60", yards: "200.00", sqft: "1800", status: "Available", type: "Premium" },
            { id: "124", facing: "North", dims: "30 x 60", yards: "200.00", sqft: "1800", status: "Available", type: "Premium" },
            { id: "125", facing: "North West", dims: "40 x 60", yards: "266.66", sqft: "2400", status: "Sold Out", type: "Premium" },
            { id: "126", facing: "West", dims: "40 x 60", yards: "266.66", sqft: "2400", status: "Sold Out", type: "Premium" },
            { id: "127", facing: "South West", dims: "38 x 60", yards: "253.33", sqft: "2280", status: "Sold Out", type: "Premium" },
            { id: "128", facing: "South", dims: "30 x 60", yards: "200.00", sqft: "1800", status: "Available", type: "Premium" },
            { id: "129", facing: "South", dims: "30 x 60", yards: "200.00", sqft: "1800", status: "Available", type: "Premium" },
            { id: "130", facing: "South", dims: "30 x 60", yards: "200.00", sqft: "1800", status: "Available", type: "Premium" },
            { id: "131", facing: "South", dims: "30 x 60", yards: "200.00", sqft: "1800", status: "Available", type: "Premium" },
            { id: "132", facing: "South", dims: "30 x 60", yards: "200.00", sqft: "1800", status: "Available", type: "Premium" },
            { id: "133", facing: "South", dims: "30 x 60", yards: "200.00", sqft: "1800", status: "Available", type: "Premium" },
            { id: "134", facing: "South", dims: "30 x 60", yards: "200.00", sqft: "1800", status: "Available", type: "Premium" },
            { id: "135", facing: "South", dims: "30 x 60", yards: "200.00", sqft: "1800", status: "Available", type: "Premium" },
            { id: "136", facing: "South", dims: "30 x 60", yards: "200.00", sqft: "1800", status: "Available", type: "Premium" },
            { id: "137", facing: "South", dims: "27 x 60", yards: "180.00", sqft: "1620", status: "Available", type: "Premium" },
            { id: "138", facing: "North", dims: "27 x 60", yards: "180.00", sqft: "1620", status: "Sold Out", type: "Premium" },
            { id: "139", facing: "North", dims: "30 x 60", yards: "200.00", sqft: "1800", status: "Sold Out", type: "Premium" },
            { id: "140", facing: "North", dims: "30 x 60", yards: "200.00", sqft: "1800", status: "Sold Out", type: "Premium" },
            { id: "141", facing: "North", dims: "30 x 60", yards: "200.00", sqft: "1800", status: "Sold Out", type: "Premium" },
            { id: "142", facing: "North", dims: "30 x 60", yards: "200.00", sqft: "1800", status: "Sold Out", type: "Premium" },
            { id: "143", facing: "North", dims: "30 x 60", yards: "200.00", sqft: "1800", status: "Sold Out", type: "Premium" },
            { id: "144", facing: "North", dims: "30 x 60", yards: "200.00", sqft: "1800", status: "Sold Out", type: "Premium" },
            { id: "145", facing: "North", dims: "30 x 60", yards: "200.00", sqft: "1800", status: "Sold Out", type: "Premium" },
            { id: "146", facing: "North", dims: "30 x 60", yards: "200.00", sqft: "1800", status: "Sold Out", type: "Premium" },
            { id: "147", facing: "North", dims: "30 x 60", yards: "200.00", sqft: "1800", status: "Sold Out", type: "Premium" },
            { id: "148", facing: "North", dims: "30 x 60", yards: "200.00", sqft: "1800", status: "Sold Out", type: "Premium" },
            { id: "149", facing: "North West", dims: "30 x 60", yards: "200.00", sqft: "1800", status: "Sold Out", type: "Premium" },
            { id: "150", facing: "East", dims: "40 x 65", yards: "288.88", sqft: "2600", status: "Sold Out", type: "Premium" },
            { id: "151", facing: "North East", dims: "40 x 65", yards: "288.88", sqft: "2600", status: "Sold Out", type: "Premium" },
            { id: "152", facing: "North", dims: "50 x 98", yards: "544.44", sqft: "4900", status: "Available", type: "Premium" },
            { id: "153", facing: "North", dims: "40 x 98", yards: "435.55", sqft: "3920", status: "Available", type: "Premium" },
            { id: "154", facing: "North", dims: "40 x 93", yards: "413.33", sqft: "3720", status: "Available", type: "Premium" },
            { id: "155", facing: "North", dims: "40 x 80", yards: "355.55", sqft: "3200", status: "Available", type: "Premium" },
            { id: "156", facing: "North", dims: "40 x 84", yards: "373.33", sqft: "3360", status: "Available", type: "Premium" },
            { id: "157", facing: "North", dims: "40 x 80", yards: "355.55", sqft: "3200", status: "Available", type: "Premium" },
            { id: "158", facing: "North", dims: "40 x 75", yards: "333.33", sqft: "3000", status: "Available", type: "Premium" },
            { id: "159", facing: "North", dims: "40 x 70", yards: "311.11", sqft: "2800", status: "Sold Out", type: "Premium" },
            { id: "160", facing: "North", dims: "33 x 36", yards: "132.00", sqft: "1188", status: "Sold Out", type: "Premium" },
            { id: "161", facing: "North", dims: "33 x 67", yards: "245.66", sqft: "2211", status: "Sold Out", type: "Premium" },
            { id: "162", facing: "North West", dims: "45 x 72", yards: "360.00", sqft: "3240", status: "Sold Out", type: "Premium" }
        ],
        'Phase 2': [
            { id: '1', facing: 'South', dims: '20 x 45', yards: '100', sqft: '2.0661', status: 'Sold Out', type: 'Premium' },
            { id: '2', facing: 'South', dims: '20 x 45', yards: '100', sqft: '2.0661', status: 'Sold Out', type: 'Premium' },
            { id: '3', facing: 'South', dims: '20 x 45', yards: '100', sqft: '2.0661', status: 'Sold Out', type: 'Premium' },
            { id: '4', facing: 'South', dims: '20 x 45', yards: '100', sqft: '2.0661', status: 'Sold Out', type: 'Premium' },
            { id: '5', facing: 'South', dims: '20 x 45', yards: '100', sqft: '2.0661', status: 'Sold Out', type: 'Premium' },
            { id: '6', facing: 'South', dims: '20 x 45', yards: '100', sqft: '2.0661', status: 'Sold Out', type: 'Premium' },
            { id: '7', facing: 'South West', dims: '20 x 45', yards: '100', sqft: '2.0661', status: 'Sold Out', type: 'Corner' },
            { id: '8', facing: 'West', dims: '20 x 45', yards: '100', sqft: '2.0661', status: 'Sold Out', type: 'Premium' },
            { id: '9', facing: 'North', dims: '20 x 45', yards: '100', sqft: '2.0661', status: 'Sold Out', type: 'Premium' },
            { id: '10', facing: 'North', dims: '20 x 45', yards: '100', sqft: '2.0661', status: 'Sold Out', type: 'Premium' },
            { id: '11', facing: 'North', dims: '20 x 45', yards: '100', sqft: '2.0661', status: 'Sold Out', type: 'Premium' },
            { id: '12', facing: 'North', dims: '20 x 45', yards: '100', sqft: '2.0661', status: 'Sold Out', type: 'Premium' },
            { id: '13', facing: 'North', dims: '20 x 45', yards: '100', sqft: '2.0661', status: 'Sold Out', type: 'Premium' },
            { id: '14', facing: 'North West', dims: '20 x 45', yards: '100', sqft: '2.0661', status: 'Sold Out', type: 'Corner' },
            { id: '15', facing: 'North West', dims: '20 x 45', yards: '100', sqft: '2.0661', status: 'Sold Out', type: 'Corner' },
            { id: '16', facing: 'West', dims: '20 x 45', yards: '100', sqft: '2.0661', status: 'Available', type: 'Premium' },
            { id: '17', facing: 'East', dims: '20 x 45', yards: '100', sqft: '2.0661', status: 'Available', type: 'Premium' },
            { id: '18', facing: 'East', dims: '20 x 45', yards: '100', sqft: '2.0661', status: 'Available', type: 'Premium' },
            { id: '19', facing: 'East', dims: '20 x 45', yards: '100', sqft: '2.0661', status: 'Sold Out', type: 'Premium' },
            { id: '20', facing: 'East', dims: '20 x 45', yards: '100', sqft: '2.0661', status: 'Sold Out', type: 'Premium' },
            { id: '21', facing: 'East', dims: '20 x 45', yards: '100', sqft: '2.0661', status: 'Sold Out', type: 'Premium' },
            { id: '22', facing: 'East', dims: '20 x 45', yards: '100', sqft: '2.0661', status: 'Sold Out', type: 'Premium' },
            { id: '23', facing: 'East', dims: '20 x 45', yards: '100', sqft: '2.0661', status: 'Sold Out', type: 'Premium' },
            { id: '24', facing: 'East', dims: '20 x 45', yards: '100', sqft: '2.0661', status: 'Sold Out', type: 'Premium' },
            { id: '25', facing: 'East', dims: '20 x 45', yards: '100', sqft: '2.0661', status: 'Available', type: 'Premium' },
            { id: '26', facing: 'East', dims: '20 x 45', yards: '100', sqft: '2.0661', status: 'Sold Out', type: 'Premium' },
            { id: '27', facing: 'East', dims: '20 x 45', yards: '100', sqft: '2.0661', status: 'Sold Out', type: 'Premium' },
            { id: '28', facing: 'East', dims: '20 x 45', yards: '100', sqft: '2.0661', status: 'Sold Out', type: 'Premium' },
            { id: '29', facing: 'East', dims: '20 x 45', yards: '100', sqft: '2.0661', status: 'Sold Out', type: 'Premium' },
            { id: '30', facing: 'East', dims: '20 x 45', yards: '100', sqft: '2.0661', status: 'Sold Out', type: 'Premium' },
            { id: '31', facing: 'East', dims: '20 x 45', yards: '100', sqft: '2.0661', status: 'Available', type: 'Premium' },
            { id: '32', facing: 'East', dims: '20 x 45', yards: '100', sqft: '2.0661', status: 'Available', type: 'Premium' },
            { id: '33', facing: 'South East', dims: '20 x 45', yards: '100', sqft: '2.0661', status: 'Sold Out', type: 'Corner' },
            { id: '34', facing: 'South West', dims: '20 x 45', yards: '100', sqft: '2.0661', status: 'Available', type: 'Corner' },
            { id: '35', facing: 'South West', dims: '20 x 45', yards: '100', sqft: '2.0661', status: 'Sold Out', type: 'Corner' },
            { id: '36', facing: 'West', dims: '20 x 45', yards: '100', sqft: '2.0661', status: 'Available', type: 'Premium' },
            { id: '37', facing: 'West', dims: '20 x 45', yards: '100', sqft: '2.0661', status: 'Available', type: 'Premium' },
            { id: '38', facing: 'West', dims: '20 x 45', yards: '100', sqft: '2.0661', status: 'Available', type: 'Premium' },
            { id: '39', facing: 'West', dims: '20 x 45', yards: '100', sqft: '2.0661', status: 'Available', type: 'Premium' },
            { id: '40', facing: 'West', dims: '20 x 45', yards: '100', sqft: '2.0661', status: 'Available', type: 'Premium' },
            { id: '41', facing: 'West', dims: '20 x 45', yards: '100', sqft: '2.0661', status: 'Available', type: 'Premium' },
            { id: '42', facing: 'West', dims: '20 x 45', yards: '100', sqft: '2.0661', status: 'Available', type: 'Premium' },
            { id: '43', facing: 'West', dims: '20 x 45', yards: '100', sqft: '2.0661', status: 'Available', type: 'Premium' },
            { id: '44', facing: 'West', dims: '20 x 45', yards: '100', sqft: '2.0661', status: 'Available', type: 'Premium' },
            { id: '45', facing: 'West', dims: '20 x 45', yards: '100', sqft: '2.0661', status: 'Available', type: 'Premium' },
            { id: '46', facing: 'West', dims: '20 x 45', yards: '100', sqft: '2.0661', status: 'Available', type: 'Premium' },
            { id: '47', facing: 'West', dims: '20 x 45', yards: '100', sqft: '2.0661', status: 'Available', type: 'Premium' },
            { id: '48', facing: 'West', dims: '20 x 45', yards: '100', sqft: '2.0661', status: 'Available', type: 'Premium' },
            { id: '49', facing: 'West', dims: '20 x 45', yards: '100', sqft: '2.0661', status: 'Available', type: 'Premium' },
            { id: '50', facing: 'West', dims: '20 x 45', yards: '100', sqft: '2.0661', status: 'Available', type: 'Premium' },
            { id: '51', facing: 'West', dims: '20 x 45', yards: '100', sqft: '2.0661', status: 'Available', type: 'Premium' },
            { id: '52', facing: 'East', dims: '20 x 45', yards: '100', sqft: '2.0661', status: 'Available', type: 'Premium' },
            { id: '53', facing: 'East', dims: '20 x 45', yards: '100', sqft: '2.0661', status: 'Available', type: 'Premium' },
            { id: '54', facing: 'East', dims: '20 x 45', yards: '100', sqft: '2.0661', status: 'Available', type: 'Premium' },
            { id: '55', facing: 'East', dims: '20 x 45', yards: '100', sqft: '2.0661', status: 'Available', type: 'Premium' },
            { id: '56', facing: 'East', dims: '20 x 45', yards: '100', sqft: '2.0661', status: 'Available', type: 'Premium' },
            { id: '57', facing: 'East', dims: '20 x 45', yards: '100', sqft: '2.0661', status: 'Available', type: 'Premium' },
            { id: '58', facing: 'East', dims: '20 x 45', yards: '100', sqft: '2.0661', status: 'Available', type: 'Premium' },
            { id: '59', facing: 'East', dims: '20 x 45', yards: '100', sqft: '2.0661', status: 'Sold Out', type: 'Premium' },
            { id: '60', facing: 'East', dims: '20 x 45', yards: '100', sqft: '2.0661', status: 'Sold Out', type: 'Premium' },
            { id: '61', facing: 'East', dims: '20 x 45', yards: '100', sqft: '2.0661', status: 'Sold Out', type: 'Premium' },
            { id: '62', facing: 'East', dims: '20 x 45', yards: '100', sqft: '2.0661', status: 'Sold Out', type: 'Premium' },
            { id: '63', facing: 'East', dims: '20 x 45', yards: '100', sqft: '2.0661', status: 'Available', type: 'Premium' },
            { id: '64', facing: 'East', dims: '20 x 45', yards: '100', sqft: '2.0661', status: 'Available', type: 'Premium' },
            { id: '65', facing: 'East', dims: '20 x 45', yards: '100', sqft: '2.0661', status: 'Available', type: 'Premium' },
            { id: '66', facing: 'East', dims: '20 x 45', yards: '100', sqft: '2.0661', status: 'Available', type: 'Premium' },
            { id: '67', facing: 'East', dims: '20 x 45', yards: '100', sqft: '2.0661', status: 'Available', type: 'Premium' },
            { id: '68', facing: 'East', dims: '20 x 45', yards: '100', sqft: '2.0661', status: 'Available', type: 'Premium' },
            { id: '69', facing: 'East', dims: '20 x 45', yards: '100', sqft: '2.0661', status: 'Available', type: 'Premium' },
            { id: '70', facing: 'East', dims: '20 x 45', yards: '100', sqft: '2.0661', status: 'Available', type: 'Premium' }
        ]
    };

    const tabs = [
        { id: 'amenities', label: 'Amenities & Highlights', icon: <Layout className="w-4 h-4" /> },
        { id: 'floorplans', label: 'Plot Sizes', icon: <FileText className="w-4 h-4" /> },
        // { id: 'specifications', label: project.technicalDetails?.specifications?.title || 'Near By Locations', icon: <MapPin className="w-4 h-4" /> },
        { id: 'location', label: 'Connectivity', icon: <Route className="w-4 h-4" /> },
        { id: 'sitelayout', label: 'Site Layout', icon: <Ruler className="w-4 h-4" /> },
        { id: 'wip', label: 'Work in Progress', icon: <Hammer className="w-4 h-4" /> },
        { id: 'ebroucher', label: 'E-Brochure', icon: <BookOpen className="w-4 h-4" /> }
    ];

    const details = project.technicalDetails || {};
    const currentDetails = details[activeTab as keyof typeof details] ||
        (activeTab === 'floorplans' ? details['floorplan' as keyof typeof details] : undefined);

    // Fallback for amenities if technicalDetails.amenities is empty
    const getAmenitiesData = () => {
        if (activeTab === 'amenities' && (!(currentDetails as any)?.images || (currentDetails as any).images.length === 0)) {
            return {
                images: project.amenities?.map(a => ({ src: a.image, caption: a.name })) || [],
                list: project.amenities?.map(a => a.name) || []
            };
        }
        return currentDetails;
    };

    const effectiveDetails: any = activeTab === 'amenities' ? getAmenitiesData() : currentDetails;

    // Reset slide index when tab changes
    useEffect(() => {
        setActiveTechIndex(0);
    }, [activeTab]);

    // Auto-sliding logic for visuals
    useEffect(() => {
        const hasImages = effectiveDetails?.images && effectiveDetails.images.length > 0;
        const isStandardTab = ['amenities', 'specifications'].includes(activeTab);

        if (isStandardTab && hasImages) {
            const timer = setInterval(() => {
                setActiveTechIndex(prev => (prev + 1) % (effectiveDetails.images?.length || 1));
            }, 3000); // Slightly faster for more engagement
            return () => clearInterval(timer);
        }
    }, [activeTab, effectiveDetails]);

    const renderPlaceholder = (message: string) => (
        <div className="w-full flex flex-col items-center justify-center py-24 text-center space-y-6">
            <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center text-[white]">
                <FileText className="w-8 h-8 opacity-20" />
            </div>
            <p className="text-[white] font-serif italic text-xl tracking-wide">{message}</p>
        </div>
    );

    const renderStandardTab = () => {
        const images = effectiveDetails?.images || [];
        const list = effectiveDetails?.list || [
            "Premium international standards",
            "Architectural excellence in every detail",
            "Sustainable development practices",
            "State-of-the-art infrastructure"
        ];

        if (images.length === 0 && (!list || list.length === 0)) {
            return renderPlaceholder(`No ${activeTab} details available`);
        }

        if (activeTab === 'floorplans') {
            return (
                <div className="space-y-12">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-8 border-b border-white/5 pb-8">
                        <div>
                            <h3 className="text-3xl md:text-5xl text-[#F5F5F5] font-serif italic mb-2">
                                {effectiveDetails?.title || "Project Plot Inventory"}
                            </h3>
                            <p className="text-[#7A7A7A] text-sm font-light tracking-wide italic">Detailed architectural plot measurements and availability.</p>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="flex bg-[#0B0B0D] p-1.5 rounded-xl border border-white/5 shadow-2xl">
                                {(['Phase 1', 'Phase 2'] as const).map((phase) => (
                                    <button
                                        key={phase}
                                        onClick={() => setActivePhase(phase)}
                                        className={`px-10 py-3 rounded-lg text-[10px]tracking-[4px]uppercase font-black transition-all duration-500 ${activePhase === phase
                                            ? 'bg-[#C6A75E] text-black shadow-lg scale-105'
                                            : 'text-[white] hover:text-[#C6A75E]'
                                            }`}
                                    >
                                        {phase}
                                    </button>
                                ))}
                            </div>

                            <a
                                href={effectiveDetails.xlsx}
                                download
                                className="p-3.5 bg-[#C6A75E] text-black rounded-xl hover:bg-white transition-all shadow-xl group"
                                title="Download Measurement Sheet"
                            >
                                Download Sheet
                            </a>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                        {/* Filter Bar */}
                        <div className="lg:col-span-12 flex flex-wrap items-center gap-6 bg-white/[0.02] p-4 rounded-2xl border border-white/5">
                            <div className="flex items-center gap-3">
                                <span className="text-[9px] tracking-[2px] uppercase font-bold text-[#7A7A7A]">Facing:</span>
                                <div className="flex gap-2">
                                    {['All', 'East', 'West', 'North', 'South'].map(f => (
                                        <button
                                            key={f}
                                            onClick={() => setFacingFilter(f)}
                                            className={`px-3 py-1 rounded-md text-[9px] font-black tracking-widest transition-all ${facingFilter === f ? 'bg-[#C6A75E] text-black shadow-lg' : 'bg-white/5 text-[#B5B5B5] hover:bg-white/10'}`}
                                        >
                                            {f.toUpperCase()}
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <div className="h-6 w-[1px] bg-white/10 hidden md:block" />
                            <div className="flex items-center gap-3">
                                <span className="text-[9px] tracking-[2px] uppercase font-bold text-[#7A7A7A]">Status:</span>
                                <div className="flex gap-2">
                                    {['All', 'Available', 'Sold Out'].map(s => (
                                        <button
                                            key={s}
                                            onClick={() => setStatusFilter(s)}
                                            className={`px-3 py-1 rounded-md text-[9px] font-black tracking-widest transition-all ${statusFilter === s ? 'bg-[#C6A75E] text-black shadow-lg' : 'bg-white/5 text-[#B5B5B5] hover:bg-white/10'}`}
                                        >
                                            {s.toUpperCase()}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Inventory Table */}
                        <div className="lg:col-span-12 relative group">
                            <div className="overflow-auto custom-table-scrollbar border border-white/5 rounded-3xl bg-black/40 backdrop-blur-xl shadow-3xl max-h-[700px]">
                                <table className="w-full text-left border-collapse">
                                    <thead className="sticky top-0 z-20 bg-[#1B1B1D]">
                                        <tr className="border-b border-white/10">
                                            <th className="px-6 py-6 text-[10px] tracking-[4px] uppercase text-white font-black">Plot No</th>
                                            <th className="px-1 py-6 text-[10px] tracking-[4px] uppercase text-white font-black text-center">Facing</th>
                                            <th className="px-1 py-6 text-[10px] tracking-[4px] uppercase text-white font-black text-center">Dimensions</th>
                                            <th className="px-6 py-6 text-[10px] tracking-[4px] uppercase text-white font-black">Plot Size<br />(Sq Yds)</th>
                                            <th className="px-6 py-6 text-[10px] tracking-[4px] uppercase text-white font-black">In Cents</th>
                                            <th className="px-6 py-6 text-[10px] tracking-[4px] uppercase text-white font-black">Type</th>
                                            <th className="px-6 py-6 text-[10px] tracking-[4px] uppercase text-white font-black text-right">Status</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-white/5">
                                        {plotData[activePhase]
                                            .filter(row => (facingFilter === 'All' || row.facing.includes(facingFilter)) && (statusFilter === 'All' || row.status === statusFilter))
                                            .map((row) => (
                                                <motion.tr
                                                    key={`${activePhase}-${row.id}`}
                                                    initial={{ opacity: 0 }}
                                                    animate={{ opacity: 1 }}
                                                    className="hover:bg-white/[0.02] transition-colors group/row"
                                                >
                                                    <td className="px-6 py-5 text-white font-sans font-bold text-sm tracking-widest">{row.id}</td>
                                                    <td className="px-1 py-5 text-white text-xs font-semibold tracking-[2px] uppercase text-center">{row.facing}</td>
                                                    <td className="px-1 py-5 text-white font-sans text-sm text-center">{row.dims}</td>
                                                    <td className="px-6 py-5 text-white font-sans font-black text-sm">{row.yards}</td>
                                                    <td className="px-6 py-5 text-white font-sans text-xs font-medium">{(Number(row.yards.replace(/,/g, '')) / 48.4).toFixed(4)}</td>
                                                    <td className="px-6 py-5">
                                                        <span className={`text-[8px]tracking-[2px]uppercase font-black px-3 py-1 rounded-full border ${row.type === 'Corner' || row.type === 'Premium' ? 'border-[#C6A75E] text-white bg-[#C6A75E]/5' : 'border-white/20 text-white'
                                                            }`}>
                                                            {row.type}
                                                        </span>
                                                    </td>
                                                    <td className="px-6 py-5 text-right">
                                                        <span className={`text-[10px]tracking-[3px]uppercase font-black ${row.status === 'Available' ? 'text-[#22C55E]' : 'text-[#EF4444]'
                                                            }`}>
                                                            {row.status}
                                                        </span>
                                                    </td>
                                                </motion.tr>
                                            ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        <div className="lg:col-span-12 flex flex-col md:flex-row items-center justify-between gap-8 pt-8 border-t border-white/5">

                        </div>
                    </div>
                </div>
            );
        }

        return (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-stretch">
                {/* Left: Visuals */}
                <div className="relative min-h-[600px] lg:min-h-[800px] h-full lg:order-1 overflow-hidden rounded-[2.5rem] group border border-white/5 shadow-3xl">

                    <AnimatePresence mode="wait">
                        <motion.div
                            key={`${activeTab}-${activeTechIndex}`}
                            initial={{ opacity: 0, scale: 1.1 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            transition={{ duration: 1 }}
                            className="absolute inset-0"
                        >
                            <img
                                src={images[activeTechIndex]?.src || project.heroImage || "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800"}
                                className="w-full h-full object-cover contrast-110 brightness-90 group-hover:scale-105 transition-transform duration-[2000ms]"
                                alt="Visual"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                            <div className="absolute bottom-8 left-8">
                                <span className="text-[#C6A75E] text-[10px] tracking-[6px] uppercase font-black bg-black/60 px-6 py-2 rounded-full backdrop-blur-md">
                                    {images[activeTechIndex]?.caption || "Official Development Visual"}
                                </span>
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* Right: List */}
                <div className="space-y-5 lg:order-2 flex flex-col text-[white] justify-center">
                    <div className="space-y-6 text-[white]">
                        <div className="flex items-center gap-4">
                            {/* <div className="w-12 h-[1px] bg-[#C6A75E]" /> */}
                            {/* <span className="text-[#C6A75E] tracking-[8px] text-[10px] font-black uppercase">Live Highlights</span> */}
                        </div>
                        <h3 className="text-3xl md:text-5xl text-[white] font-serif italic">
                            {effectiveDetails?.title || tabs.find(t => t.id === activeTab)?.label}
                        </h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {list.map((item: string, idx: number) => (
                            <motion.button
                                key={idx}
                                onClick={() => setActiveTechIndex(idx % (images.length || 1))}
                                className={`w-full text-left p-4 rounded-xl border transition-all duration-700 flex items-center justify-between group/feature ${activeTechIndex === idx
                                    ? 'bg-[#161618] border-[#C6A75E] shadow-[0_10px_30px_rgba(198,167,94,0.1)]'
                                    : 'border-white/5 hover:border-white/20'
                                    }`}
                            >
                                <div className="flex items-center gap-4">
                                    <div className={`w-8 h-8 rounded-full border flex items-center justify-center transition-all duration-700 shrink-0 ${activeTechIndex === idx
                                        ? 'bg-[#C6A75E] border-[#C6A75E] rotate-90'
                                        : 'border-[#C6A75E]/30 group-hover/feature:border-[#C6A75E]'
                                        }`}>
                                        <ChevronRight className={`w-3 h-3 ${activeTechIndex === idx ? 'text-black' : 'text-[#C6A75E]'}`} />
                                    </div>
                                    <span className={`text-[13px]font-serif leading-tight transition-all duration-700 ${activeTechIndex === idx ? 'text-white translate-x-1' : 'text-[white] group-hover/feature:text-[#B5B5B5]'
                                        }`}>
                                        {item}
                                    </span>
                                </div>
                            </motion.button>
                        ))}
                    </div>
                    {activeTab === 'floorplans' && effectiveDetails?.xlsx && (
                        <div className="flex flex-wrap items-center gap-6 pt-4">
                            <div className="flex gap-4">
                                <button
                                    onClick={() => setActivePhase('Phase 1')}
                                    className={`px-4 py-2 text-[10px] tracking-[4px] font-bold uppercase border transition ${activePhase === 'Phase 1' ? 'bg-[#C6A75E] text-black border-[#C6A75E]' : 'border-white/20 text-[#7A7A7A] hover:bg-white/5'}`}
                                >
                                    Phase 1
                                </button>
                                <button
                                    onClick={() => setActivePhase('Phase 2')}
                                    className={`px-4 py-2 text-[10px] tracking-[4px] font-bold uppercase border transition ${activePhase === 'Phase 2' ? 'bg-[#C6A75E] text-black border-[#C6A75E]' : 'border-white/20 text-[#7A7A7A] hover:bg-white/5'}`}
                                >
                                    Phase 2
                                </button>
                            </div>

                            <div className="hidden md:block w-px h-8 bg-white/10" />

                            <a
                                href={effectiveDetails.xlsx}
                                download
                                className="inline-flex items-center gap-4 text-[#C6A75E] hover:text-white transition-colors group"
                            >
                                <FileText className="w-5 h-5" />
                                <span className="text-[10px] tracking-[4px] font-bold uppercase border-b border-[#C6A75E]/30 pb-1 group-hover:border-[#C6A75E]">
                                    Download Measurement Sheet
                                </span>
                            </a>
                        </div>
                    )}

                </div>
            </div>
        );
    };

    const renderLocationTab = () => {
        const loc = project.technicalDetails?.location;
        if (!loc) return renderPlaceholder("Location details not available");

        const connectivityItems = loc.connectivity || (project as any).connectivity || [];

        return (
            <div className="space-y-16">
                <div className="mb-4">
                    <p className="text-[#C6A75E] text-sm tracking-[4px] uppercase font-black">Minutes From Everywhere</p>
                    <div className="w-20 h-1 bg-[#C6A75E] opacity-50 mt-4" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {/* Category Cards */}
                    {connectivityItems.map((cat: any, idx: number) => (
                        <div
                            key={idx}
                            className="bg-[#161618] border border-white/5 rounded-3xl p-8 flex flex-col gap-6 hover:border-[#C6A75E]/30 transition-all duration-500 shadow-2xl group/card"
                        >
                            <div className="flex items-center gap-4">
                                <div className="w-1.5 h-10 bg-[#C6A75E] rounded-full group-hover/card:scale-y-110 transition-transform duration-500" />
                                <h4 className="text-white text-xs font-black tracking-[2px] uppercase leading-tight">
                                    {cat.category}
                                </h4>
                            </div>

                            <div className="space-y-4 max-h-[400px] overflow-y-auto custom-scrollbar pr-3">
                                {cat.items.map((itemStr: string, i: number) => {
                                    const parts = itemStr.split('–');
                                    return (
                                        <div key={i} className="flex flex-col gap-1.5 py-3 border-b border-white/5 last:border-0 hover:bg-white/[0.02] transition-colors rounded-lg px-2 -mx-2">
                                            <span className="text-[13px] text-[#F5F5F5] font-serif italic tracking-wide">
                                                {parts[0].trim()}
                                            </span>
                                            {parts[1] && (
                                                <span className="text-[10px] text-[#C6A75E] font-black tracking-[1px] uppercase opacity-60">
                                                    — {parts[1].trim()}
                                                </span>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    ))}

                    {/* Live Interactive Map - Spanning middle of 2nd row */}
                    <div className="lg:col-span-2 bg-[#161618] border border-white/5 rounded-3xl overflow-hidden shadow-2xl group/map-frame relative min-h-[400px]">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3799.30396452818!2d82.8027259!3d17.8946575!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTfCsDUzJzQwLjgiTiA4MsKwNDgnMDkuOCJF!5e0!3m2!1sen!2sin!4v1710156576000!5m2!1sen!2sin"
                            className="w-full h-full group-hover/map-frame:opacity-100 transition-all duration-1000"
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                        />
                        <div className="absolute inset-0 pointer-events-none border-[12px] border-[#161618] rounded-3xl" />
                        <div className="absolute top-6 left-6 pointer-events-none">
                            <div className="bg-black/80 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 flex items-center gap-2">
                                <div className="w-2 h-2 rounded-full bg-[#C6A75E] animate-pulse" />
                                <span className="text-white text-[9px] font-black tracking-[2px] uppercase">Project Location Context</span>
                            </div>
                        </div>
                    </div>

                    {/* 8th Slot: Maps & Scanner */}
                    <div className="bg-[#161618] border border-[#C6A75E]/40 rounded-3xl p-8 flex flex-col justify-center items-center gap-8 shadow-2xl relative overflow-hidden group/map">
                        <div className="absolute inset-0 bg-gradient-to-br from-[#C6A75E]/10 via-transparent to-transparent opacity-50" />

                        <div className="flex flex-col items-center gap-6 relative z-10 w-full">
                            <div className="text-center space-y-2">
                                <span className="text-[#C6A75E] text-[10px] font-black tracking-[4px] uppercase">Navigation Hub</span>
                                <h5 className="text-white text-lg font-serif italic">Seamless Directions</h5>
                            </div>

                            <a
                                href={loc.googleMapsUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-full inline-flex items-center justify-center gap-4 text-black text-[11px] font-black tracking-[4px] uppercase bg-[#C6A75E] py-5 rounded-2xl shadow-[0_10px_40px_rgba(198,167,94,0.3)] hover:bg-white transition-all transform hover:-translate-y-1"
                            >
                                Open Google Maps
                                <Route className="w-4 h-4" />
                            </a>

                            <div className="flex flex-col items-center gap-4 p-6 w-full rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-2xl">
                                <div className="w-24 h-24 bg-white p-2 rounded-xl shadow-[0_10px_30px_rgba(255,255,255,0.1)]">
                                    <img
                                        src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(loc.googleMapsUrl || `https://maps.google.com?q=${project.location}`)}`}
                                        className="w-full h-full grayscale hover:grayscale-0 transition-all duration-700"
                                        alt="Navigation QR"
                                    />
                                </div>
                                <div className="space-y-1 text-center">
                                    <span className="text-white/60 text-[9px] font-black tracking-[2px] uppercase block">Scan for Navigation</span>
                                    <span className="text-[#C6A75E]/40 text-[8px] font-medium tracking-[1px] uppercase block">Instant Mobile Routing</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );
    };

    const renderPdfTab = (type: 'sitelayout' | 'ebroucher') => {
        const details = project.technicalDetails?.[type];

        // Multi-phase PDF support for sitelayout
        const isSiteLayout = type === 'sitelayout';
        let currentPdf = details?.pdf;
        let currentFullPdf = details?.pdf;

        // Use type casting to access sitelayout specific properties safely
        const siteDetails = isSiteLayout ? details as (typeof project.technicalDetails & { sitelayout: any })['sitelayout'] : null;

        if (siteDetails && (siteDetails.phase1Pdf || siteDetails.phase2Pdf)) {
            if (activePhase === 'Phase 1') {
                currentPdf = siteDetails.phase1Pdf;
                currentFullPdf = siteDetails.phase1FullPdf || siteDetails.phase1Pdf;
            } else {
                currentPdf = siteDetails.phase2Pdf;
                currentFullPdf = siteDetails.phase2FullPdf || siteDetails.phase2Pdf;
            }
        }

        if (!currentPdf) {
            return renderPlaceholder(type === 'sitelayout' ? "No site layout available" : "No e-brochure available");
        }

        return (
            <div className="w-full space-y-12">
                <div className="flex flex-col md:flex-row items-center justify-between gap-8 border-b border-white/5 pb-10">
                    <div className="space-y-4 text-center md:text-left">
                        <span className="text-[#C6A75E] tracking-[6px] text-[10px] font-bold uppercase">
                            {isSiteLayout ? 'Official Layout Blueprint' : 'Project Showcase'}
                        </span>
                        <h3 className="text-4xl text-white font-serif italic">{details?.title || (isSiteLayout ? 'Site Layout Plan' : 'Digital Brochure')}</h3>
                    </div>

                    {/* Consolidated Phase & VMRDA Switch for Site Layout */}
                    {isSiteLayout && siteDetails && (
                        <div className="flex flex-wrap md:flex-nowrap bg-[#0B0B0D] p-1.5 rounded-xl border border-white/5 shadow-2xl items-center gap-2">
                            {(['Phase 1', 'Phase 2'] as const).map((phase) => (
                                <button
                                    key={phase}
                                    onClick={() => {
                                        setActivePhase(phase);
                                        setShowVmrdaInIframe(false);
                                    }}
                                    className={`min-w-[160px] py-4 rounded-lg text-[10px] tracking-[4px] uppercase font-black transition-all duration-500 ${activePhase === phase && !showVmrdaInIframe
                                        ? 'bg-[#C6A75E] text-black shadow-lg scale-105'
                                        : 'text-[white] hover:text-[#C6A75E]'
                                        }`}
                                >
                                    {phase}
                                </button>
                            ))}
                            {siteDetails.vmrdaPdf && (
                                <button
                                    onClick={() => {
                                        setShowVmrdaInIframe(true);
                                    }}
                                    className={`min-w-[160px] py-4 rounded-lg text-[10px] tracking-[4px] uppercase font-black transition-all duration-500 ${showVmrdaInIframe
                                        ? 'bg-[#C6A75E] text-black shadow-lg scale-105'
                                        : 'text-[white] hover:text-[#C6A75E]'
                                        }`}
                                >
                                    VMRDA Approved
                                </button>
                            )}

                            <div className="h-8 w-px bg-white/10 mx-2 hidden md:block" />

                            {!showVmrdaInIframe && (
                                <button
                                    onClick={() => setRotation(prev => (prev + 90) % 360)}
                                    className="px-6 py-4 rounded-lg bg-white/5 border border-white/10 text-[#C6A75E] hover:bg-[#C6A75E] hover:text-black transition-all shadow-xl flex items-center gap-3 group"
                                    title="Rotate View"
                                >
                                    <RotateCw className={`w-4 h-4 transition-transform duration-500`} style={{ transform: `rotate(${rotation}deg)` }} />
                                    <span className="text-[10px] tracking-[4px] uppercase font-black">
                                        Rotate
                                    </span>
                                </button>
                            )}

                            <a
                                href={showVmrdaInIframe ? (siteDetails?.vmrdaPdf || currentPdf) : currentFullPdf}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="min-w-[160px] py-4 rounded-lg bg-white/5 border border-white/10 text-white text-[10px] tracking-[4px] uppercase font-black text-center hover:bg-white/10 transition-all shadow-xl"
                            >
                                Preview & Download
                            </a>
                        </div>
                    )}

                    {!isSiteLayout && details?.pdf && (
                        <a
                            href={details.pdf}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-10 py-5 bg-[#C6A75E] text-black border border-[#C6A75E] text-[10px] tracking-[4px] uppercase font-bold hover:bg-white transition-all shadow-xl"
                        >
                            Preview & Download Brochure
                        </a>
                    )}
                </div>
                <div className="w-full h-[800px] rounded-3xl overflow-hidden border border-[#C6A75E]/10 shadow-3xl bg-black relative flex items-center justify-center">
                    <iframe
                        src={`${showVmrdaInIframe ? (siteDetails?.vmrdaPdf || currentPdf) + '#page=1&scrollbar=0&navpanes=0&toolbar=0' : currentPdf + '#scrollbar=0&navpanes=0&toolbar=0'}`}
                        className="w-full h-full contrast-125 transition-all duration-700 origin-center"
                        style={{
                            transform: `rotate(${rotation}deg)`,
                            width: rotation % 180 !== 0 ? '800px' : '100%',
                            height: rotation % 180 !== 0 ? '100%' : '100%',
                        }}
                        key={`${type}-${activePhase}-${showVmrdaInIframe}`}
                        title="Document Viewer"
                    />
                    <div className="absolute inset-0 pointer-events-none border-[20px] border-[#161618] rounded-3xl" />
                </div>
            </div >
        );
    };

    const renderWipTab = () => {
        const wip = project.technicalDetails?.wip;
        const media = wip?.media || [];

        const filteredMedia = media.filter(m => {
            if (wipFilter === 'All') return true;
            if (wipFilter === 'Images') return m.type === 'image';
            if (wipFilter === 'Videos') return m.type === 'video' || m.type === 'youtube';
            return true;
        });

        if (media.length === 0) {
            return renderPlaceholder("No construction updates available");
        }

        return (
            <div className="space-y-12">
                <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                    <div className="space-y-4 text-center md:text-left">
                        <h3 className="text-4xl text-white font-serif italic">Development <span className="text-[#C6A75E]">Pulse</span></h3>
                        <p className="text-[#7A7A7A] text-sm font-light tracking-wide">Real-time visibility into your future home's milestones.</p>
                    </div>
                    <div className="flex bg-[#0B0B0D] p-1.5 rounded-full border border-white/5">
                        {(['All', 'Images', 'Videos'] as const).map((filter) => (
                            <button
                                key={filter}
                                onClick={() => setWipFilter(filter)}
                                className={`px-8 py-3 rounded-full text-[9px]tracking-[3px]uppercase font-black transition-all duration-500 ${wipFilter === filter
                                    ? 'bg-[#C6A75E] text-black shadow-lg'
                                    : 'text-[#7A7A7A] hover:text-[#C6A75E]'
                                    }`}
                            >
                                {filter}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredMedia.map((m, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            whileHover={{ y: -10 }}
                            className="group relative aspect-[4/3] rounded-3xl overflow-hidden border border-white/5 bg-black shadow-xl"
                        >
                            {m.type === 'youtube' ? (
                                <iframe src={m.src} className="w-full h-full" allowFullScreen title={m.caption} />
                            ) : m.type === 'video' ? (
                                <video src={m.src} className="w-full h-full object-cover" controls />
                            ) : (
                                <img src={m.src} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000" alt={m.caption} />
                            )}
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60 pointer-events-none" />
                            <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between pointer-events-none">
                                <span className="bg-black/60 backdrop-blur-md px-4 py-2 rounded-full text-[8px] tracking-[4px] text-[#C6A75E] font-black uppercase border border-white/10">
                                    {m.caption}
                                </span>
                                {(m.type === 'video' || m.type === 'youtube') && <Play className="w-4 h-4 text-[#C6A75E] fill-current" />}
                            </div>
                        </motion.div>
                    ))}
                    {filteredMedia.length === 0 && (
                        <div className="col-span-full py-20 text-center text-[#7A7A7A] font-serif italic">No {wipFilter.toLowerCase()} found in update logs.</div>
                    )}
                </div>

                {wip?.list && wip.list.length > 0 && (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-12 border-t border-white/5">
                        {wip.list.map((item, i) => (
                            <div key={i} className="flex items-center gap-6 bg-white/[0.02] p-8 rounded-[2rem] border border-white/5 hover:border-[#C6A75E]/20 transition-all">
                                <div className="w-10 h-10 rounded-full bg-[#C6A75E]/10 flex items-center justify-center text-[#C6A75E] shrink-0">
                                    <ShieldCheck className="w-5 h-5" />
                                </div>
                                <span className="text-[#B5B5B5] text-sm font-medium tracking-wide">{item}</span>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        );
    };

    return (
        <section className="py-32 px-8 relative overflow-hidden bg-[#111113]">
            <div className="absolute inset-4 border border-[#C6A75E]/5 rounded-[3.5rem] pointer-events-none" />

            <div className="max-w-[1440px] mx-auto relative z-10">
                {/* 1. LAYERED TAB NAVIGATION - Forced to single row */}
                <div className="flex flex-nowrap items-center justify-start md:justify-center gap-1 mb-24 bg-[#161618]/80 backdrop-blur-xl border border-[#C6A75E]/20 p-3 rounded-2xl shadow-3xl overflow-x-auto no-scrollbar">
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`flex items-center gap-1 px-6 md: px-5 py-4 rounded-xl transition-all duration-700 text-[10px]tracking-[4px]uppercase font-black font-serif whitespace-nowrap shrink-0 ${activeTab === tab.id
                                ? 'bg-[#C6A75E] text-black shadow-[0_15px_30px_rgba(198,167,94,0.3)] scale-105'
                                : 'text-[white] hover:text-[#C6A75E] hover:bg-white/5'
                                }`}
                        >
                            <span className={`${activeTab === tab.id ? 'opacity-100' : 'opacity-40 group-hover:opacity-100 transition-opacity'}`}>
                                {tab.icon}
                            </span>
                            {tab.label}
                        </button>
                    ))}
                </div>

                {/* 2. DYNAMIC CONTENT AREA */}
                <div className="min-h-[600px] bg-[#161618] border border-white/5 p-10 lg:p-20 rounded-[3rem] shadow-[0_40px_100px_rgba(0,0,0,0.5)]">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeTab}
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -30 }}
                            transition={{ duration: 0.8, ease: "circOut" }}
                        >
                            {activeTab === 'location' ? renderLocationTab() :
                                activeTab === 'sitelayout' ? renderPdfTab('sitelayout') :
                                    activeTab === 'ebroucher' ? renderPdfTab('ebroucher') :
                                        activeTab === 'wip' ? renderWipTab() :
                                            renderStandardTab()}
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>
        </section>
    );
};
