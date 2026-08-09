// ============================================
// Disease Detection Module
// ============================================

const diseaseDatabase = {
    lateBlight: {
        name: "Late Blight",
        nameHi: "लेट ब्लाइट",
        severity: "high",
        affectedCrops: ["potato", "tomato"],
        description: "Late blight is a potentially devastating disease of potato and tomato, caused by the fungus-like organism Phytophthora infestans. It can destroy entire fields in a matter of days under favorable conditions.",
        descriptionHi: "लेट ब्लाइट आलू और टमाटर का एक संभावित विनाशकारी रोग है, जो फफूंद जैसे जीव Phytophthora infestans के कारण होता है।",
        symptoms: [
            "Water-soaked spots on leaves",
            "White fungal growth on leaf undersides",
            "Dark brown to black lesions on stems",
            "Soft, dark rot on tubers/fruits",
            "Rapid plant death in severe cases"
        ],
        symptomsHi: [
            "पत्तियों पर पानी से भरे धब्बे",
            "पत्तियों के नीचे सफेद कवक वृद्धि",
            "तनों पर गहरा भूरा से काले घाव",
            "कंद/फल पर मुलायम, गहरा सड़ना",
            "गंभीर मामलों में तेजी से पौधे की मृत्यु"
        ],
        treatment: [
            "Apply fungicides containing chlorothalonil or mancozeb",
            "Use copper-based sprays for organic farming",
            "Remove and destroy infected plant material",
            "Apply preventive sprays before rainy season",
            "Use resistant varieties when available"
        ],
        treatmentHi: [
            "क्लोरोथैलोनिल या मैंकोजेब युक्त कवकनाशी का प्रयोग करें",
            "जैविक खेती के लिए तांबा आधारित स्प्रे का उपयोग करें",
            "संक्रमित पौधे की सामग्री को हटाएं और नष्ट करें",
            "बारिश के मौसम से पहले निवारक छिड़काव करें",
            "उपलब्ध होने पर प्रतिरोधी किस्मों का उपयोग करें"
        ],
        prevention: [
            "Ensure good air circulation between plants",
            "Avoid overhead irrigation",
            "Rotate crops every 2-3 years",
            "Plant certified disease-free seed",
            "Monitor weather conditions regularly"
        ],
        preventionHi: [
            "पौधों के बीच अच्छे वायु परिसंचरण सुनिश्चित करें",
            "ऊपर से सिंचाई से बचें",
            "हर 2-3 साल में फसल चक्र करें",
            "प्रमाणित रोग-मुक्त बीज लगाएं",
            "नियमित रूप से मौसम की स्थिति की निगरानी करें"
        ]
    },
    powderyMildew: {
        name: "Powdery Mildew",
        nameHi: "पाउडरी मिल्ड्यू",
        severity: "moderate",
        affectedCrops: ["wheat", "rice", "grapes", "cucumber"],
        description: "Powdery mildew is a fungal disease that affects a wide range of plants. It appears as white to gray powdery spots on leaves, stems, and flowers.",
        descriptionHi: "पाउडरी मिल्ड्यू एक कवक रोग है जो कई प्रकार के पौधों को प्रभावित करता है। यह पत्तियों, तनों और फूलों पर सफेद से भूरे पाउडर जैसे धब्बे के रूप में दिखाई देता है।",
        symptoms: [
            "White powdery coating on leaves",
            "Stunted growth of affected plants",
            "Yellowing and curling of leaves",
            "Premature leaf drop",
            "Reduced fruit quality and yield"
        ],
        symptomsHi: [
            "पत्तियों पर सफेद पाउडर जैसी परत",
            "प्रभावित पौधों का अवरुद्ध विकास",
            "पत्तियों का पीला पड़ना और मुड़ना",
            "समय से पहले पत्ते गिरना",
            "फल की गुणवत्ता और उपज में कमी"
        ],
        treatment: [
            "Apply sulfur-based fungicides",
            "Use neem oil spray (organic option)",
            "Apply potassium bicarbonate solutions",
            "Remove severely infected plant parts",
            "Use systemic fungicides for severe infections"
        ],
        treatmentHi: [
            "गंधक आधारित कवकनाशी का प्रयोग करें",
            "नीम तेल स्प्रे का उपयोग करें (जैविक विकल्प)",
            "पोटेशियम बाइकार्बोनेट समाधान लागू करें",
            "गंभीर रूप से संक्रमित पौधे के हिस्सों को हटाएं",
            "गंभीर संक्रमण के लिए प्रणालीगत कवकनाशी का उपयोग करें"
        ],
        prevention: [
            "Choose resistant varieties",
            "Ensure proper plant spacing",
            "Prune to improve air circulation",
            "Avoid excessive nitrogen fertilization",
            "Apply preventive fungicides during high humidity"
        ],
        preventionHi: [
            "प्रतिरोधी किस्में चुनें",
            "उचित पौधे की दूरी सुनिश्चित करें",
            "वायु परिसंचरण में सुधार के लिए छंटाई करें",
            "अत्यधिक नाइट्रोजन उर्वरक से बचें",
            "उच्च आर्द्रता के दौरान निवारक कवकनाशी लागू करें"
        ]
    },
    bacterialSpot: {
        name: "Bacterial Leaf Spot",
        nameHi: "बैक्टीरियल लीफ स्पॉट",
        severity: "moderate",
        affectedCrops: ["tomato", "pepper", "lettuce"],
        description: "Bacterial leaf spot is caused by various bacteria and affects many vegetable crops. It causes spots on leaves that can lead to defoliation and reduced yield.",
        descriptionHi: "बैक्टीरियल लीफ स्पॉट विभिन्न बैक्टीरिया के कारण होता है और कई सब्जी फसलों को प्रभावित करता है।",
        symptoms: [
            "Small, dark, water-soaked spots on leaves",
            "Spots may have yellow halos",
            "Leaf yellowing and dropping",
            "Spots on stems and fruits",
            "Premature defoliation in severe cases"
        ],
        symptomsHi: [
            "पत्तियों पर छोटे, गहरे, पानी से भरे धब्बे",
            "धब्बों के चारों ओर पीले घेरे हो सकते हैं",
            "पत्तियों का पीला पड़ना और गिरना",
            "तनों और फलों पर धब्बे",
            "गंभीर मामलों में समय से पहले पत्ते गिरना"
        ],
        treatment: [
            "Apply copper-based bactericides",
            "Use streptomycin sprays for severe infections",
            "Remove and destroy infected plant debris",
            "Apply protective sprays after rain",
            "Use seed treatments before planting"
        ],
        treatmentHi: [
            "तांबा आधारित जीवाणुनाशक लागू करें",
            "गंभीर संक्रमण के लिए स्ट्रेप्टोमाइसिन स्प्रे का उपयोग करें",
            "संक्रमित पौधे के मलबे को हटाएं और नष्ट करें",
            "बारिश के बाद सुरक्षात्मक स्प्रे लागू करें",
            "रोपण से पहले बीज उपचार का उपयोग करें"
        ],
        prevention: [
            "Use disease-free seed and transplants",
            "Practice crop rotation",
            "Avoid overhead watering",
            "Disinfect tools and equipment",
            "Maintain proper plant nutrition"
        ],
        preventionHi: [
            "रोग-मुक्त बीज और रोपाई का उपयोग करें",
            "फसल चक्र का अभ्यास करें",
            "ऊपर से पानी देने से बचें",
            "उपकरण और मशीनरी को कीटाणुरहित करें",
            "उचित पौधे के पोषण बनाए रखें"
        ]
    },
    rust: {
        name: "Rust Disease",
        nameHi: "रस्ट रोग",
        severity: "moderate",
        affectedCrops: ["wheat", "rice", "beans", "corn"],
        description: "Rust is a fungal disease that causes orange, yellow, or brown pustules on leaves, stems, and grains. It can significantly reduce crop yields.",
        descriptionHi: "रस्ट एक कवक रोग है जो पत्तियों, तनों और अनाज पर नारंगी, पीले या भूरे फोड़े पैदा करता है।",
        symptoms: [
            "Orange, yellow, or brown pustules on leaves",
            "Reddish-brown spores on leaf surfaces",
            "Premature leaf drying and death",
            "Reduced grain filling",
            "Stunted plant growth"
        ],
        symptomsHi: [
            "पत्तियों पर नारंगी, पीले या भूरे फोड़े",
            "पत्ती की सतह पर लाल-भूरे बीजाणु",
            "समय से पहले पत्तियों का सूखना और मृत्यु",
            "दाने भरने में कमी",
            "पौधे की वृद्धि में अवरोध"
        ],
        treatment: [
            "Apply triazole-based fungicides",
            "Use propiconazole sprays",
            "Remove and destroy infected plant material",
            "Apply sulfur dust for organic farming",
            "Use resistant varieties"
        ],
        treatmentHi: [
            "ट्रायाज़ोल-आधारित कवकनाशी लागू करें",
            "प्रोपिकोनाज़ोल स्प्रे का उपयोग करें",
            "संक्रमित पौधे की सामग्री को हटाएं और नष्ट करें",
            "जैविक खेती के लिए गंधक धूल का प्रयोग करें",
            "प्रतिरोधी किस्मों का उपयोग करें"
        ],
        prevention: [
            "Plant resistant varieties",
            "Monitor fields regularly",
            "Practice crop rotation",
            "Maintain proper plant nutrition",
            "Apply preventive fungicides during rust-prone periods"
        ],
        preventionHi: [
            "प्रतिरोधी किस्में लगाएं",
            "नियमित रूप से खेतों की निगरानी करें",
            "फसल चक्र का अभ्यास करें",
            "उचित पौधे का पोषण बनाए रखें",
            "रस्ट-प्रवण अवधि के दौरान निवारक कवकनाशी लागू करें"
        ]
    },
    mosaicVirus: {
        name: "Mosaic Virus",
        nameHi: "मोज़ेक वायरस",
        severity: "high",
        affectedCrops: ["tomato", "pepper", "cucumber", "tobacco"],
        description: "Mosaic virus causes a distinctive mottled pattern of light and dark green on leaves. It is spread by insects and can significantly reduce yields.",
        descriptionHi: "मोज़ेक वायरस पत्तियों पर हल्के और गहरे हरे रंग का एक विशिष्ट मोज़ेक पैटर्न बनाता है।",
        symptoms: [
            "Mottled light and dark green pattern on leaves",
            "Stunted plant growth",
            "Leaf distortion and curling",
            "Reduced fruit size and quality",
            "Yellowing of older leaves"
        ],
        symptomsHi: [
            "पत्तियों पर हल्के और गहरे हरे रंग का मोज़ेक पैटर्न",
            "पौधे की वृद्धि में अवरोध",
            "पत्तियों का विकृत होना और मुड़ना",
            "फल के आकार और गुणवत्ता में कमी",
            "पुरानी पत्तियों का पीला पड़ना"
        ],
        treatment: [
            "Remove and destroy infected plants immediately",
            "Control insect vectors (aphids, whiteflies)",
            "Use virus-free seed and transplants",
            "Apply insecticidal soaps for vector control",
            "Use reflective mulches to repel insects"
        ],
        treatmentHi: [
            "तुरंत संक्रमित पौधों को हटाएं और नष्ट करें",
            "कीट वाहकों (माहू, सफेद मक्खी) को नियंत्रित करें",
            "वायरस-मुक्त बीज और रोपाई का उपयोग करें",
            "वाहक नियंत्रण के लिए कीटनाशक साबुन लागू करें",
            "कीटों को भगाने के लिए परावर्तक मल्च का उपयोग करें"
        ],
        prevention: [
            "Use virus-resistant varieties",
            "Control aphids and other insect vectors",
            "Remove weed hosts around fields",
            "Disinfect tools between plants",
            "Practice good sanitation"
        ],
        preventionHi: [
            "वायरस-प्रतिरोधी किस्मों का उपयोग करें",
            "माहू और अन्य कीट वाहकों को नियंत्रित करें",
            "खेतों के आसपास खरपतवार मेजबानों को हटाएं",
            "पौधों के बीच उपकरणों को कीटाणुरहित करें",
            "अच्छी स्वच्छता का अभ्यास करें"
        ]
    }
};

class DiseaseDetector {
    constructor() {
        this.diseases = diseaseDatabase;
    }

    analyzeImage(file) {
        return new Promise((resolve) => {
            setTimeout(() => {
                const diseaseKeys = Object.keys(this.diseases);
                const randomIndex = Math.floor(Math.random() * diseaseKeys.length);
                const disease = this.diseases[diseaseKeys[randomIndex]];
                
                resolve({
                    success: true,
                    disease: disease,
                    confidence: Math.floor(Math.random() * 20) + 75
                });
            }, 2000);
        });
    }

    getDiseaseByName(name) {
        return Object.values(this.diseases).find(
            d => d.name.toLowerCase() === name.toLowerCase() ||
                 d.nameHi === name
        );
    }

    getDiseasesByCrop(crop) {
        return Object.values(this.diseases).filter(
            d => d.affectedCrops.includes(crop.toLowerCase())
        );
    }
}

window.diseaseDetector = new DiseaseDetector();
