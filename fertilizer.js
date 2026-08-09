// ============================================
// Fertilizer Module
// ============================================

const cropData = {
    rice: {
        name: "Rice",
        nameHi: "चावल",
        nutrients: {
            clay: { nitrogen: 120, phosphorus: 60, potassium: 40 },
            sandy: { nitrogen: 140, phosphorus: 70, potassium: 50 },
            loamy: { nitrogen: 120, phosphorus: 60, potassium: 40 },
            silt: { nitrogen: 130, phosphorus: 65, potassium: 45 },
            peat: { nitrogen: 110, phosphorus: 55, potassium: 35 }
        },
        products: [
            { name: "Urea (46-0-0)", nutrient: "N", amount: "260 kg/ha" },
            { name: "DAP (18-46-0)", nutrient: "P", amount: "130 kg/ha" },
            { name: "MOP (0-0-60)", nutrient: "K", amount: "67 kg/ha" }
        ],
        guide: [
            "Apply 50% N at transplanting, 25% at tillering, 25% at panicle initiation",
            "Apply full dose of P and K at transplanting",
            "Use ZnSO4 (25 kg/ha) as basal application",
            "Maintain standing water for 2-3 days after urea application"
        ]
    },
    wheat: {
        name: "Wheat",
        nameHi: "गेहूं",
        nutrients: {
            clay: { nitrogen: 120, phosphorus: 60, potassium: 30 },
            sandy: { nitrogen: 140, phosphorus: 70, potassium: 40 },
            loamy: { nitrogen: 120, phosphorus: 60, potassium: 30 },
            silt: { nitrogen: 130, phosphorus: 65, potassium: 35 },
            peat: { nitrogen: 110, phosphorus: 55, potassium: 25 }
        },
        products: [
            { name: "Urea (46-0-0)", nutrient: "N", amount: "260 kg/ha" },
            { name: "DAP (18-46-0)", nutrient: "P", amount: "130 kg/ha" },
            { name: "MOP (0-0-60)", nutrient: "K", amount: "50 kg/ha" }
        ],
        guide: [
            "Apply 1/3 N as basal, 1/3 at first irrigation, 1/3 at second irrigation",
            "Apply full P and K at sowing time",
            "Use Zinc Sulphate (25 kg/ha) if deficiency observed",
            "Last N dose should be applied before booting stage"
        ]
    },
    maize: {
        name: "Maize",
        nameHi: "मक्का",
        nutrients: {
            clay: { nitrogen: 150, phosphorus: 70, potassium: 50 },
            sandy: { nitrogen: 180, phosphorus: 80, potassium: 60 },
            loamy: { nitrogen: 150, phosphorus: 70, potassium: 50 },
            silt: { nitrogen: 160, phosphorus: 75, potassium: 55 },
            peat: { nitrogen: 140, phosphorus: 65, potassium: 45 }
        },
        products: [
            { name: "Urea (46-0-0)", nutrient: "N", amount: "325 kg/ha" },
            { name: "DAP (18-46-0)", nutrient: "P", amount: "152 kg/ha" },
            { name: "MOP (0-0-60)", nutrient: "K", amount: "83 kg/ha" }
        ],
        guide: [
            "Apply 1/3 N and full P, K at sowing",
            "Apply 1/3 N at knee-high stage",
            "Apply 1/3 N at tasseling stage",
            "Apply Zinc Sulphate (25 kg/ha) as basal"
        ]
    },
    cotton: {
        name: "Cotton",
        nameHi: "कपास",
        nutrients: {
            clay: { nitrogen: 120, phosphorus: 60, potassium: 60 },
            sandy: { nitrogen: 150, phosphorus: 70, potassium: 70 },
            loamy: { nitrogen: 120, phosphorus: 60, potassium: 60 },
            silt: { nitrogen: 130, phosphorus: 65, potassium: 65 },
            peat: { nitrogen: 110, phosphorus: 55, potassium: 55 }
        },
        products: [
            { name: "Urea (46-0-0)", nutrient: "N", amount: "260 kg/ha" },
            { name: "SSP (0-16-0)", nutrient: "P", amount: "375 kg/ha" },
            { name: "MOP (0-0-60)", nutrient: "K", amount: "100 kg/ha" }
        ],
        guide: [
            "Apply 25% N and full P, K at sowing",
            "Apply 25% N at 30 DAS",
            "Apply 50% N at 60 DAS (square formation)",
            "Avoid excess nitrogen to prevent vegetative growth"
        ]
    },
    sugarcane: {
        name: "Sugarcane",
        nameHi: "गन्ना",
        nutrients: {
            clay: { nitrogen: 200, phosphorus: 80, potassium: 80 },
            sandy: { nitrogen: 250, phosphorus: 100, potassium: 100 },
            loamy: { nitrogen: 200, phosphorus: 80, potassium: 80 },
            silt: { nitrogen: 220, phosphorus: 90, potassium: 90 },
            peat: { nitrogen: 180, phosphorus: 70, potassium: 70 }
        },
        products: [
            { name: "Urea (46-0-0)", nutrient: "N", amount: "435 kg/ha" },
            { name: "SSP (0-16-0)", nutrient: "P", amount: "500 kg/ha" },
            { name: "MOP (0-0-60)", nutrient: "K", amount: "133 kg/ha" }
        ],
        guide: [
            "Apply 1/3 N at planting, 1/3 at 3 months, 1/3 at 6 months",
            "Apply full P and K at planting",
            "Apply during earthing up operations",
            "Use green manure crops for long-term fertility"
        ]
    },
    potato: {
        name: "Potato",
        nameHi: "आलू",
        nutrients: {
            clay: { nitrogen: 180, phosphorus: 80, potassium: 100 },
            sandy: { nitrogen: 220, phosphorus: 100, potassium: 120 },
            loamy: { nitrogen: 180, phosphorus: 80, potassium: 100 },
            silt: { nitrogen: 200, phosphorus: 90, potassium: 110 },
            peat: { nitrogen: 160, phosphorus: 70, potassium: 90 }
        },
        products: [
            { name: "Urea (46-0-0)", nutrient: "N", amount: "390 kg/ha" },
            { name: "SSP (0-16-0)", nutrient: "P", amount: "500 kg/ha" },
            { name: "MOP (0-0-60)", nutrient: "K", amount: "167 kg/ha" }
        ],
        guide: [
            "Apply 1/3 N at planting, 2/3 as top dressing at 30 and 45 DAS",
            "Apply full P at planting",
            "Apply 50% K at planting, 50% at earthing up",
            "Avoid Cl containing fertilizers (use Sulphate of Potash)"
        ]
    },
    tomato: {
        name: "Tomato",
        nameHi: "टमाटर",
        nutrients: {
            clay: { nitrogen: 150, phosphorus: 80, potassium: 100 },
            sandy: { nitrogen: 180, phosphorus: 100, potassium: 120 },
            loamy: { nitrogen: 150, phosphorus: 80, potassium: 100 },
            silt: { nitrogen: 160, phosphorus: 90, potassium: 110 },
            peat: { nitrogen: 140, phosphorus: 70, potassium: 90 }
        },
        products: [
            { name: "Urea (46-0-0)", nutrient: "N", amount: "325 kg/ha" },
            { name: "DAP (18-46-0)", nutrient: "P", amount: "174 kg/ha" },
            { name: "SOP (0-0-50)", nutrient: "K", amount: "200 kg/ha" }
        ],
        guide: [
            "Apply 1/3 N and full P at transplanting",
            "Apply 1/3 N at first flowering",
            "Apply 1/3 N at fruit setting",
            "High K requirement during fruit development"
        ]
    },
    onion: {
        name: "Onion",
        nameHi: "प्याज",
        nutrients: {
            clay: { nitrogen: 100, phosphorus: 50, potassium: 50 },
            sandy: { nitrogen: 120, phosphorus: 60, potassium: 60 },
            loamy: { nitrogen: 100, phosphorus: 50, potassium: 50 },
            silt: { nitrogen: 110, phosphorus: 55, potassium: 55 },
            peat: { nitrogen: 90, phosphorus: 45, potassium: 45 }
        },
        products: [
            { name: "Urea (46-0-0)", nutrient: "N", amount: "217 kg/ha" },
            { name: "DAP (18-46-0)", nutrient: "P", amount: "109 kg/ha" },
            { name: "MOP (0-0-60)", nutrient: "K", amount: "83 kg/ha" }
        ],
        guide: [
            "Apply 1/3 N at transplanting, 1/3 at 30 days, 1/3 at 60 days",
            "Apply full P and K at transplanting",
            "Stop nitrogen 2 weeks before harvest",
            "Sulphur application improves pungency"
        ]
    },
    soybean: {
        name: "Soybean",
        nameHi: "सोयाबीन",
        nutrients: {
            clay: { nitrogen: 30, phosphorus: 60, potassium: 40 },
            sandy: { nitrogen: 40, phosphorus: 70, potassium: 50 },
            loamy: { nitrogen: 30, phosphorus: 60, potassium: 40 },
            silt: { nitrogen: 35, phosphorus: 65, potassium: 45 },
            peat: { nitrogen: 25, phosphorus: 55, potassium: 35 }
        },
        products: [
            { name: "DAP (18-46-0)", nutrient: "P", amount: "130 kg/ha" },
            { name: "MOP (0-0-60)", nutrient: "K", amount: "67 kg/ha" },
            { name: "Rhizobium Inoculant", nutrient: "Bio", amount: "200 g/q seed" }
        ],
        guide: [
            "Apply full P and K at sowing",
            "Use Rhizobium inoculant for biological N fixation",
            "Apply 25 kg N/ha as starter dose only",
            "Avoid excess N as it inhibits nodulation"
        ]
    },
    groundnut: {
        name: "Groundnut",
        nameHi: "मूंगफली",
        nutrients: {
            clay: { nitrogen: 25, phosphorus: 50, potassium: 50 },
            sandy: { nitrogen: 30, phosphorus: 60, potassium: 60 },
            loamy: { nitrogen: 25, phosphorus: 50, potassium: 50 },
            silt: { nitrogen: 28, phosphorus: 55, potassium: 55 },
            peat: { nitrogen: 22, phosphorus: 45, potassium: 45 }
        },
        products: [
            { name: "DAP (18-46-0)", nutrient: "P", amount: "109 kg/ha" },
            { name: "MOP (0-0-60)", nutrient: "K", amount: "83 kg/ha" },
            { name: "Gypsum", nutrient: "Ca", amount: "250 kg/ha" }
        ],
        guide: [
            "Apply full P and K at sowing",
            "Apply Gypsum at pegging stage for calcium",
            "Apply 25 kg N/ha as starter dose",
            "UseRhizobium inoculant for better N fixation"
        ]
    }
};

class FertilizerCalculator {
    constructor() {
        this.crops = cropData;
    }

    calculate(cropType, soilType, area) {
        const crop = this.crops[cropType];
        if (!crop) {
            return { success: false, message: 'Crop not found' };
        }

        const baseNutrients = crop.nutrients[soilType] || crop.nutrients.loamy;

        const nutrients = {
            nitrogen: (baseNutrients.nitrogen * area / 1000).toFixed(1),
            phosphorus: (baseNutrients.phosphorus * area / 1000).toFixed(1),
            potassium: (baseNutrients.potassium * area / 1000).toFixed(1)
        };

        const products = crop.products.map(product => {
            let amount;
            if (product.nutrient === 'N') {
                amount = (parseFloat(nutrients.nitrogen) / 0.46).toFixed(0) + ' kg';
            } else if (product.nutrient === 'P') {
                amount = (parseFloat(nutrients.phosphorus) / 0.46).toFixed(0) + ' kg';
            } else if (product.nutrient === 'K') {
                amount = (parseFloat(nutrients.potassium) / 0.60).toFixed(0) + ' kg';
            } else {
                amount = product.amount;
            }
            return {
                name: product.name,
                amount: amount
            };
        });

        return {
            success: true,
            crop: crop.name,
            cropHi: crop.nameHi,
            soilType: soilType,
            area: area,
            nutrients: nutrients,
            products: products,
            guide: crop.guide
        };
    }

    getCropList() {
        return Object.entries(this.crops).map(([key, crop]) => ({
            id: key,
            name: crop.name,
            nameHi: crop.nameHi
        }));
    }

    getSoilTypes() {
        return [
            { id: 'clay', name: 'Clay', nameHi: 'चिकनी मिट्टी' },
            { id: 'sandy', name: 'Sandy', nameHi: 'रेतीली मिट्टी' },
            { id: 'loamy', name: 'Loamy', nameHi: 'दोमट मिट्टी' },
            { id: 'silt', name: 'Silt', nameHi: 'गाद वाली मिट्टी' },
            { id: 'peat', name: 'Peat', nameHi: 'पीट मिट्टी' }
        ];
    }
}

window.fertilizerCalculator = new FertilizerCalculator();
