/**
 * MEERA ASSOCIATES - UNLISTED SHARES DIRECTORY
 * Official Directory Sequence (#1 to #99)
 * Source: Official Meera Associates Directory
 * Official Directory • All trades subject to confirmation
 */

document.addEventListener('DOMContentLoaded', () => {
    // 99 UNLISTED COMPANIES DATA IN EXACT OFFICIAL PRICE LIST SEQUENCE
    const companiesData = [
        {
            id: 'pxil',
            seqNo: 1,
            name: 'Power Exchange India Limited (PXIL)',
            shortName: 'PXIL',
            isin: 'INE03N601010',
            category: 'Energy',
            industry: 'Electronic Platform for Power Trading',
            logo: 'assets/images/company-logos/power-exchange-india-limited-pxil.jpg',
            about: 'Meera Associates is a trusted broker and dealer of Power Exchange India Limited (PXIL) Unlisted Shares. Official Scrip #1 in the Official Directory with ISIN INE03N601010. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE03N601010', 'Official Scrip: #1', 'Sector: Energy'],
            overview: 'Institutional allocation and private equity facilitation for Power Exchange India Limited (PXIL), operating in the Electronic Platform for Power Trading sector. All trades subject to confirmation.'
        },
        {
            id: 'ncdex',
            seqNo: 2,
            name: 'National Commodity & Derivatives Exchange Ltd (NCDEX)',
            shortName: 'NCDEX',
            isin: 'INE127G01010',
            category: 'Financial Services',
            industry: 'Commodity Exchange & Derivatives',
            logo: 'assets/images/company-logos/national-commodity-and-derivatives-exchange-ltd-ncdex.jpg',
            about: 'Meera Associates is a trusted broker and dealer of National Commodity & Derivatives Exchange Ltd (NCDEX) Unlisted Shares. Official Scrip #2 in the Official Directory with ISIN INE127G01010. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE127G01010', 'Official Scrip: #2', 'Sector: Financial Services'],
            overview: 'Institutional allocation and private equity facilitation for National Commodity & Derivatives Exchange Ltd (NCDEX), operating in the Commodity Exchange & Derivatives sector. All trades subject to confirmation.'
        },
        {
            id: 'sterlite-electric',
            seqNo: 3,
            name: 'Sterlite Electric Ltd (Sterlite Power)',
            shortName: 'Sterlite Power',
            isin: 'INE110V01015',
            category: 'Energy',
            industry: 'Power Transmission Infrastructure',
            logo: 'assets/images/company-logos/sterlite-electric-ltd-sterlite-power.jpg',
            about: 'Meera Associates is a trusted broker and dealer of Sterlite Electric Ltd (Sterlite Power) Unlisted Shares. Official Scrip #3 in the Official Directory with ISIN INE110V01015. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE110V01015', 'Official Scrip: #3', 'Sector: Energy'],
            overview: 'Institutional allocation and private equity facilitation for Sterlite Electric Ltd (Sterlite Power), operating in the Power Transmission Infrastructure sector. All trades subject to confirmation.'
        },
        {
            id: 'nerl',
            seqNo: 4,
            name: 'National E-Repository Ltd (NeRL)',
            shortName: 'NeRL',
            isin: 'INE878X01013',
            category: 'Financial Services',
            industry: 'Electronic Warehouse Receipts',
            logo: 'assets/images/company-logos/national-e-repository-ltd-nerl.jpg',
            about: 'Meera Associates is a trusted broker and dealer of National E-Repository Ltd (NeRL) Unlisted Shares. Official Scrip #4 in the Official Directory with ISIN INE878X01013. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE878X01013', 'Official Scrip: #4', 'Sector: Financial Services'],
            overview: 'Institutional allocation and private equity facilitation for National E-Repository Ltd (NeRL), operating in the Electronic Warehouse Receipts sector. All trades subject to confirmation.'
        },
        {
            id: 'anugraha',
            seqNo: 5,
            name: 'Anugraha Valve Casting Ltd',
            shortName: 'Anugraha Valve',
            isin: 'INE629Z01015',
            category: 'Manufacturing',
            industry: 'Industrial Valve Castings & Steel Foundries',
            logo: 'assets/images/company-logos/anugraha-valve-casting-ltd.jpg',
            about: 'Meera Associates is a trusted broker and dealer of Anugraha Valve Casting Ltd Unlisted Shares. Official Scrip #5 in the Official Directory with ISIN INE629Z01015. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE629Z01015', 'Official Scrip: #5', 'Sector: Manufacturing'],
            overview: 'Institutional allocation and private equity facilitation for Anugraha Valve Casting Ltd, operating in the Industrial Valve Castings & Steel Foundries sector. All trades subject to confirmation.'
        },
        {
            id: 'esl-steel',
            seqNo: 6,
            name: 'ESL Steel Ltd',
            shortName: 'ESL Steel',
            isin: 'INE481K01021',
            category: 'Manufacturing',
            industry: 'Integrated Blast Furnace Steel & Billets',
            logo: 'assets/images/company-logos/esl-steel-ltd.jpg',
            about: 'Meera Associates is a trusted broker and dealer of ESL Steel Ltd Unlisted Shares. Official Scrip #6 in the Official Directory with ISIN INE481K01021. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE481K01021', 'Official Scrip: #6', 'Sector: Manufacturing'],
            overview: 'Institutional allocation and private equity facilitation for ESL Steel Ltd, operating in the Integrated Blast Furnace Steel & Billets sector. All trades subject to confirmation.'
        },
        {
            id: 'rrp-s4e',
            seqNo: 7,
            name: 'RRP S4E Innovation',
            shortName: 'RRP S4E',
            isin: 'INE09FT01019',
            category: 'Technology',
            industry: 'Military Electro-Optics & Night Vision',
            logo: 'assets/images/company-logos/rrp-s4e-innovation.jpg',
            about: 'Meera Associates is a trusted broker and dealer of RRP S4E Innovation Unlisted Shares. Official Scrip #7 in the Official Directory with ISIN INE09FT01019. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE09FT01019', 'Official Scrip: #7', 'Sector: Technology'],
            overview: 'Institutional allocation and private equity facilitation for RRP S4E Innovation, operating in the Military Electro-Optics & Night Vision sector. All trades subject to confirmation.'
        },
        {
            id: 'goodluck-defence',
            seqNo: 8,
            name: 'Good Luck Defence & Aerospace Ltd',
            shortName: 'Goodluck Defence',
            isin: 'INE0S7401019',
            category: 'Manufacturing',
            industry: 'Defense Forgings & Missile Components',
            logo: 'assets/images/company-logos/good-luck-defence-and-aerospace-ltd.jpg',
            about: 'Meera Associates is a trusted broker and dealer of Good Luck Defence & Aerospace Ltd Unlisted Shares. Official Scrip #8 in the Official Directory with ISIN INE0S7401019. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE0S7401019', 'Official Scrip: #8', 'Sector: Manufacturing'],
            overview: 'Institutional allocation and private equity facilitation for Good Luck Defence & Aerospace Ltd, operating in the Defense Forgings & Missile Components sector. All trades subject to confirmation.'
        },
        {
            id: 'rite-water',
            seqNo: 9,
            name: 'Rite Water Solutions (India) Limited',
            shortName: 'Rite Water',
            isin: 'INE235Q01028',
            category: 'Infrastructure',
            industry: 'Rural Drinking Water & Electrodialysis',
            logo: 'assets/images/company-logos/rite-water-solutions-india-limited.jpg',
            about: 'Meera Associates is a trusted broker and dealer of Rite Water Solutions (India) Limited Unlisted Shares. Official Scrip #9 in the Official Directory with ISIN INE235Q01028. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE235Q01028', 'Official Scrip: #9', 'Sector: Infrastructure'],
            overview: 'Institutional allocation and private equity facilitation for Rite Water Solutions (India) Limited, operating in the Rural Drinking Water & Electrodialysis sector. All trades subject to confirmation.'
        },
        {
            id: 'pharmed',
            seqNo: 10,
            name: 'Pharmed Limited',
            shortName: 'Pharmed',
            isin: 'INE0EEI01017',
            category: 'Healthcare',
            industry: 'Pharmaceuticals & Specialty Formulations',
            logo: 'assets/images/company-logos/pharmed-limited.jpg',
            about: 'Meera Associates is a trusted broker and dealer of Pharmed Limited Unlisted Shares. Official Scrip #10 in the Official Directory with ISIN INE0EEI01017. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE0EEI01017', 'Official Scrip: #10', 'Sector: Healthcare'],
            overview: 'Institutional allocation and private equity facilitation for Pharmed Limited, operating in the Pharmaceuticals & Specialty Formulations sector. All trades subject to confirmation.'
        },
        {
            id: 'greenzo',
            seqNo: 11,
            name: 'Greenzo Energy India Ltd',
            shortName: 'Greenzo Energy',
            isin: 'INE0OA401013',
            category: 'Energy',
            industry: 'Hydrogen Electrolyzers & Solar EPC',
            logo: 'assets/images/company-logos/greenzo-energy-india-ltd.jpg',
            about: 'Meera Associates is a trusted broker and dealer of Greenzo Energy India Ltd Unlisted Shares. Official Scrip #11 in the Official Directory with ISIN INE0OA401013. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE0OA401013', 'Official Scrip: #11', 'Sector: Energy'],
            overview: 'Institutional allocation and private equity facilitation for Greenzo Energy India Ltd, operating in the Hydrogen Electrolyzers & Solar EPC sector. All trades subject to confirmation.'
        },
        {
            id: 'incred-capital',
            seqNo: 12,
            name: 'InCred Capital Financial Services Ltd',
            shortName: 'InCred Capital',
            isin: 'INE01WI01014',
            category: 'Financial Services',
            industry: 'Investment Banking, Wealth & Equities',
            logo: 'assets/images/company-logos/incred-capital-financial-services-ltd.jpg',
            about: 'Meera Associates is a trusted broker and dealer of InCred Capital Financial Services Ltd Unlisted Shares. Official Scrip #12 in the Official Directory with ISIN INE01WI01014. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE01WI01014', 'Official Scrip: #12', 'Sector: Financial Services'],
            overview: 'Institutional allocation and private equity facilitation for InCred Capital Financial Services Ltd, operating in the Investment Banking, Wealth & Equities sector. All trades subject to confirmation.'
        },
        {
            id: 'msei',
            seqNo: 13,
            name: 'Metropolitan Stock Exchange of India Ltd (MSE)',
            shortName: 'MSEI',
            isin: 'INE312K01010',
            category: 'Financial Services',
            industry: 'Stock & Derivatives Exchange',
            logo: 'assets/images/company-logos/metropolitan-stock-exchange-of-india-ltd-mse.jpg',
            about: 'Meera Associates is a trusted broker and dealer of Metropolitan Stock Exchange of India Ltd (MSE) Unlisted Shares. Official Scrip #13 in the Official Directory with ISIN INE312K01010. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE312K01010', 'Official Scrip: #13', 'Sector: Financial Services'],
            overview: 'Institutional allocation and private equity facilitation for Metropolitan Stock Exchange of India Ltd (MSE), operating in the Stock & Derivatives Exchange sector. All trades subject to confirmation.'
        },
        {
            id: 'motilal-oswal-hf',
            seqNo: 14,
            name: 'Motilal Oswal Home Finance Ltd',
            shortName: 'Motilal Oswal HF',
            isin: 'INE658R01011',
            category: 'Financial Services',
            industry: 'Housing Finance & Mortgage Loans',
            logo: 'assets/images/company-logos/motilal-oswal-home-finance-ltd.jpg',
            about: 'Meera Associates is a trusted broker and dealer of Motilal Oswal Home Finance Ltd Unlisted Shares. Official Scrip #14 in the Official Directory with ISIN INE658R01011. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE658R01011', 'Official Scrip: #14', 'Sector: Financial Services'],
            overview: 'Institutional allocation and private equity facilitation for Motilal Oswal Home Finance Ltd, operating in the Housing Finance & Mortgage Loans sector. All trades subject to confirmation.'
        },
        {
            id: 'apollo-green',
            seqNo: 15,
            name: 'Apollo Green Energy Ltd',
            shortName: 'Apollo Green Energy',
            isin: 'INE838A01015',
            category: 'Energy',
            industry: 'Renewable Energy, Infrastructure & EPC',
            logo: 'assets/images/company-logos/apollo-green-energy-ltd.jpg',
            about: 'Meera Associates is a trusted broker and dealer of Apollo Green Energy Ltd Unlisted Shares. Official Scrip #15 in the Official Directory with ISIN INE838A01015. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE838A01015', 'Official Scrip: #15', 'Sector: Energy'],
            overview: 'Institutional allocation and private equity facilitation for Apollo Green Energy Ltd, operating in the Renewable Energy, Infrastructure & EPC sector. All trades subject to confirmation.'
        },
        {
            id: 'hpx',
            seqNo: 16,
            name: 'Hindustan Power Exchange Ltd (HPX)',
            shortName: 'HPX',
            isin: 'INE07WD01012',
            category: 'Energy',
            industry: 'Power Trading & Electricity Exchange',
            logo: 'assets/images/company-logos/hindustan-power-exchange-ltd-hpx.jpg',
            about: 'Meera Associates is a trusted broker and dealer of Hindustan Power Exchange Ltd (HPX) Unlisted Shares. Official Scrip #16 in the Official Directory with ISIN INE07WD01012. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE07WD01012', 'Official Scrip: #16', 'Sector: Energy'],
            overview: 'Institutional allocation and private equity facilitation for Hindustan Power Exchange Ltd (HPX), operating in the Power Trading & Electricity Exchange sector. All trades subject to confirmation.'
        },
        {
            id: 'goa-shipyard',
            seqNo: 17,
            name: 'Goa Shipyard Ltd',
            shortName: 'Goa Shipyard',
            isin: 'INE178Z01013',
            category: 'Manufacturing',
            industry: 'Defense Shipbuilding & Maritime Engineering',
            logo: 'assets/images/company-logos/goa-shipyard-ltd.jpg',
            about: 'Meera Associates is a trusted broker and dealer of Goa Shipyard Ltd Unlisted Shares. Official Scrip #17 in the Official Directory with ISIN INE178Z01013. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE178Z01013', 'Official Scrip: #17', 'Sector: Manufacturing'],
            overview: 'Institutional allocation and private equity facilitation for Goa Shipyard Ltd, operating in the Defense Shipbuilding & Maritime Engineering sector. All trades subject to confirmation.'
        },
        {
            id: 'sterlite-grid-5',
            seqNo: 18,
            name: 'Sterlite Grid 5 Ltd',
            shortName: 'Sterlite Grid 5',
            isin: 'INE03QT01027',
            category: 'Infrastructure',
            industry: 'Power Transmission Grid Projects',
            logo: 'assets/images/company-logos/sterlite-grid-5-ltd.jpg',
            about: 'Meera Associates is a trusted broker and dealer of Sterlite Grid 5 Ltd Unlisted Shares. Official Scrip #18 in the Official Directory with ISIN INE03QT01027. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE03QT01027', 'Official Scrip: #18', 'Sector: Infrastructure'],
            overview: 'Institutional allocation and private equity facilitation for Sterlite Grid 5 Ltd, operating in the Power Transmission Grid Projects sector. All trades subject to confirmation.'
        },
        {
            id: 'trl-krosaki',
            seqNo: 19,
            name: 'TRL Krosaki Refractories Ltd',
            shortName: 'TRL Krosaki',
            isin: 'INE012L01014',
            category: 'Manufacturing',
            industry: 'Refractories for Steel & Glass Industries',
            logo: 'assets/images/company-logos/trl-krosaki-refractories-ltd.jpg',
            about: 'Meera Associates is a trusted broker and dealer of TRL Krosaki Refractories Ltd Unlisted Shares. Official Scrip #19 in the Official Directory with ISIN INE012L01014. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE012L01014', 'Official Scrip: #19', 'Sector: Manufacturing'],
            overview: 'Institutional allocation and private equity facilitation for TRL Krosaki Refractories Ltd, operating in the Refractories for Steel & Glass Industries sector. All trades subject to confirmation.'
        },
        {
            id: 'hella-infra',
            seqNo: 20,
            name: 'Hella Infra Market (Infra.Market)',
            shortName: 'Infra.Market',
            isin: 'INE06E501010',
            category: 'Infrastructure',
            industry: 'B2B Construction Supply & Concrete Materials',
            logo: 'assets/images/company-logos/hella-infra-market-infra-market.jpg',
            about: 'Meera Associates is a trusted broker and dealer of Hella Infra Market (Infra.Market) Unlisted Shares. Official Scrip #20 in the Official Directory with ISIN INE06E501010. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE06E501010', 'Official Scrip: #20', 'Sector: Infrastructure'],
            overview: 'Institutional allocation and private equity facilitation for Hella Infra Market (Infra.Market), operating in the B2B Construction Supply & Concrete Materials sector. All trades subject to confirmation.'
        },
        {
            id: 'rapido',
            seqNo: 21,
            name: 'Rapido',
            shortName: 'Rapido',
            isin: 'INE0Q0K01019',
            category: 'Technology',
            industry: 'Mobility, Ride-Hailing & Logistics Platform',
            logo: 'assets/images/company-logos/rapido.jpg',
            about: 'Meera Associates is a trusted broker and dealer of Rapido Unlisted Shares. Official Scrip #21 in the Official Directory with ISIN INE0Q0K01019. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE0Q0K01019', 'Official Scrip: #21', 'Sector: Technology'],
            overview: 'Institutional allocation and private equity facilitation for Rapido, operating in the Mobility, Ride-Hailing & Logistics Platform sector. All trades subject to confirmation.'
        },
        {
            id: 'ppfas',
            seqNo: 22,
            name: 'Parag Parikh Financial Advisory Services Ltd (PPFAS)',
            shortName: 'PPFAS',
            isin: 'INE0FGC01012',
            category: 'Financial Services',
            industry: 'Asset Management & Financial Advisory',
            logo: 'assets/images/company-logos/parag-parikh-financial-advisory-services-ltd-ppfas.jpg',
            about: 'Meera Associates is a trusted broker and dealer of Parag Parikh Financial Advisory Services Ltd (PPFAS) Unlisted Shares. Official Scrip #22 in the Official Directory with ISIN INE0FGC01012. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE0FGC01012', 'Official Scrip: #22', 'Sector: Financial Services'],
            overview: 'Institutional allocation and private equity facilitation for Parag Parikh Financial Advisory Services Ltd (PPFAS), operating in the Asset Management & Financial Advisory sector. All trades subject to confirmation.'
        },
        {
            id: 'indofil',
            seqNo: 23,
            name: 'Indofil Industries Ltd',
            shortName: 'Indofil',
            isin: 'INE071I01016',
            category: 'Manufacturing',
            industry: 'Agrochemicals & Crop Protection',
            logo: 'assets/images/company-logos/indofil-industries-ltd.jpg',
            about: 'Meera Associates is a trusted broker and dealer of Indofil Industries Ltd Unlisted Shares. Official Scrip #23 in the Official Directory with ISIN INE071I01016. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE071I01016', 'Official Scrip: #23', 'Sector: Manufacturing'],
            overview: 'Institutional allocation and private equity facilitation for Indofil Industries Ltd, operating in the Agrochemicals & Crop Protection sector. All trades subject to confirmation.'
        },
        {
            id: 'polymatech',
            seqNo: 24,
            name: 'Polymatech Electronics Ltd',
            shortName: 'Polymatech',
            isin: 'INE0OLN01011',
            category: 'Technology',
            industry: 'Semiconductor Chip Design & Opto-Packaging',
            logo: 'assets/images/company-logos/polymatech-electronics-ltd.jpg',
            about: 'Meera Associates is a trusted broker and dealer of Polymatech Electronics Ltd Unlisted Shares. Official Scrip #24 in the Official Directory with ISIN INE0OLN01011. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE0OLN01011', 'Official Scrip: #24', 'Sector: Technology'],
            overview: 'Institutional allocation and private equity facilitation for Polymatech Electronics Ltd, operating in the Semiconductor Chip Design & Opto-Packaging sector. All trades subject to confirmation.'
        },
        {
            id: 'taparia-tools',
            seqNo: 25,
            name: 'Taparia Tools Ltd',
            shortName: 'Taparia Tools',
            isin: 'INE614R01014',
            category: 'Manufacturing',
            industry: 'Precision Hand Tools, Pliers & Wrenches',
            logo: 'assets/images/company-logos/taparia-tools-ltd.jpg',
            about: 'Meera Associates is a trusted broker and dealer of Taparia Tools Ltd Unlisted Shares. Official Scrip #25 in the Official Directory with ISIN INE614R01014. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE614R01014', 'Official Scrip: #25', 'Sector: Manufacturing'],
            overview: 'Institutional allocation and private equity facilitation for Taparia Tools Ltd, operating in the Precision Hand Tools, Pliers & Wrenches sector. All trades subject to confirmation.'
        },
        {
            id: 'pharmeasy',
            seqNo: 27,
            name: 'PharmEasy (API Holdings Pvt Ltd)',
            shortName: 'PharmEasy',
            isin: 'INE0DJ201029',
            category: 'Healthcare',
            industry: 'Digital Healthcare & Online Pharmacy',
            logo: 'assets/images/company-logos/pharmeasy-api-holdings-pvt-ltd.jpg',
            about: 'Meera Associates is a trusted broker and dealer of PharmEasy (API Holdings Pvt Ltd) Unlisted Shares. Official Scrip #27 in the Official Directory with ISIN INE0DJ201029. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE0DJ201029', 'Official Scrip: #27', 'Sector: Healthcare'],
            overview: 'Institutional allocation and private equity facilitation for PharmEasy (API Holdings Pvt Ltd), operating in the Digital Healthcare & Online Pharmacy sector. All trades subject to confirmation.'
        },
        {
            id: 'nayara-energy',
            seqNo: 28,
            name: 'Nayara Energy Ltd',
            shortName: 'Nayara Energy',
            isin: 'INE011A01019',
            category: 'Energy',
            industry: 'Oil Refining & Fuel Retail',
            logo: 'assets/images/company-logos/nayara-energy-ltd.jpg',
            about: 'Meera Associates is a trusted broker and dealer of Nayara Energy Ltd Unlisted Shares. Official Scrip #28 in the Official Directory with ISIN INE011A01019. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE011A01019', 'Official Scrip: #28', 'Sector: Energy'],
            overview: 'Institutional allocation and private equity facilitation for Nayara Energy Ltd, operating in the Oil Refining & Fuel Retail sector. All trades subject to confirmation.'
        },
        {
            id: 'igx',
            seqNo: 29,
            name: 'Indian Gas Exchange Ltd (IGX)',
            shortName: 'IGX',
            isin: 'INE0BI301012',
            category: 'Energy',
            industry: 'Natural Gas Hub & Automated Exchange',
            logo: 'assets/images/company-logos/indian-gas-exchange-ltd-igx.jpg',
            about: 'Meera Associates is a trusted broker and dealer of Indian Gas Exchange Ltd (IGX) Unlisted Shares. Official Scrip #29 in the Official Directory with ISIN INE0BI301012. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE0BI301012', 'Official Scrip: #29', 'Sector: Energy'],
            overview: 'Institutional allocation and private equity facilitation for Indian Gas Exchange Ltd (IGX), operating in the Natural Gas Hub & Automated Exchange sector. All trades subject to confirmation.'
        },
        {
            id: 'care-health',
            seqNo: 30,
            name: 'Care Health Insurance Ltd',
            shortName: 'Care Health',
            isin: 'INE119J01011',
            category: 'Financial Services',
            industry: 'Health Insurance & Underwriting',
            logo: 'assets/images/company-logos/care-health-insurance-ltd.jpg',
            about: 'Meera Associates is a trusted broker and dealer of Care Health Insurance Ltd Unlisted Shares. Official Scrip #30 in the Official Directory with ISIN INE119J01011. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE119J01011', 'Official Scrip: #30', 'Sector: Financial Services'],
            overview: 'Institutional allocation and private equity facilitation for Care Health Insurance Ltd, operating in the Health Insurance & Underwriting sector. All trades subject to confirmation.'
        },
        {
            id: 'hero-fincorp',
            seqNo: 31,
            name: 'Hero FinCorp Ltd',
            shortName: 'Hero FinCorp',
            isin: 'INE957N01016',
            category: 'Financial Services',
            industry: 'Retail Lending, MSME Loans & NBFC',
            logo: 'assets/images/company-logos/hero-fincorp-ltd.jpg',
            about: 'Meera Associates is a trusted broker and dealer of Hero FinCorp Ltd Unlisted Shares. Official Scrip #31 in the Official Directory with ISIN INE957N01016. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE957N01016', 'Official Scrip: #31', 'Sector: Financial Services'],
            overview: 'Institutional allocation and private equity facilitation for Hero FinCorp Ltd, operating in the Retail Lending, MSME Loans & NBFC sector. All trades subject to confirmation.'
        },
        {
            id: 'mohan-meakin',
            seqNo: 32,
            name: 'Mohan Meakin Ltd (Breweries)',
            shortName: 'Mohan Meakin',
            isin: 'INE136D01018',
            category: 'Consumer',
            industry: 'Heritage Alcoholic Beverages & Juices',
            logo: 'assets/images/company-logos/mohan-meakin-ltd-breweries.jpg',
            about: 'Meera Associates is a trusted broker and dealer of Mohan Meakin Ltd (Breweries) Unlisted Shares. Official Scrip #32 in the Official Directory with ISIN INE136D01018. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE136D01018', 'Official Scrip: #32', 'Sector: Consumer'],
            overview: 'Institutional allocation and private equity facilitation for Mohan Meakin Ltd (Breweries), operating in the Heritage Alcoholic Beverages & Juices sector. All trades subject to confirmation.'
        },
        {
            id: 'frick-india',
            seqNo: 33,
            name: 'Frick India Ltd',
            shortName: 'Frick India',
            isin: 'INE499C01012',
            category: 'Manufacturing',
            industry: 'Industrial Refrigeration Equipment',
            logo: 'assets/images/company-logos/frick-india-ltd.jpg',
            about: 'Meera Associates is a trusted broker and dealer of Frick India Ltd Unlisted Shares. Official Scrip #33 in the Official Directory with ISIN INE499C01012. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE499C01012', 'Official Scrip: #33', 'Sector: Manufacturing'],
            overview: 'Institutional allocation and private equity facilitation for Frick India Ltd, operating in the Industrial Refrigeration Equipment sector. All trades subject to confirmation.'
        },
        {
            id: 'hdfc-securities',
            seqNo: 34,
            name: 'HDFC Securities Pvt. Ltd.',
            shortName: 'HDFC Securities',
            isin: 'INE700G01014',
            category: 'Financial Services',
            industry: 'Equity Broking & Wealth Distribution',
            logo: 'assets/images/company-logos/hdfc-securities-pvt-ltd.jpg',
            about: 'Meera Associates is a trusted broker and dealer of HDFC Securities Pvt. Ltd. Unlisted Shares. Official Scrip #34 in the Official Directory with ISIN INE700G01014. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE700G01014', 'Official Scrip: #34', 'Sector: Financial Services'],
            overview: 'Institutional allocation and private equity facilitation for HDFC Securities Pvt. Ltd., operating in the Equity Broking & Wealth Distribution sector. All trades subject to confirmation.'
        },
        {
            id: 'shakti-infra',
            seqNo: 35,
            name: 'Shakti Infra Pvt. Ltd',
            shortName: 'Shakti Infra',
            isin: 'INE1CNX01019',
            category: 'Infrastructure',
            industry: 'Engineering, Procurement & Construction',
            logo: 'assets/images/company-logos/shakti-infra-pvt-ltd.jpg',
            about: 'Meera Associates is a trusted broker and dealer of Shakti Infra Pvt. Ltd Unlisted Shares. Official Scrip #35 in the Official Directory with ISIN INE1CNX01019. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE1CNX01019', 'Official Scrip: #35', 'Sector: Infrastructure'],
            overview: 'Institutional allocation and private equity facilitation for Shakti Infra Pvt. Ltd, operating in the Engineering, Procurement & Construction sector. All trades subject to confirmation.'
        },
        {
            id: 'ncl-buildtek',
            seqNo: 36,
            name: 'NCL Buildtek Ltd',
            shortName: 'NCL Buildtek',
            isin: 'INE243S01010',
            category: 'Manufacturing',
            industry: 'UPVC Windows, Doors & Construction Materials',
            logo: 'assets/images/company-logos/ncl-buildtek-ltd.jpg',
            about: 'Meera Associates is a trusted broker and dealer of NCL Buildtek Ltd Unlisted Shares. Official Scrip #36 in the Official Directory with ISIN INE243S01010. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE243S01010', 'Official Scrip: #36', 'Sector: Manufacturing'],
            overview: 'Institutional allocation and private equity facilitation for NCL Buildtek Ltd, operating in the UPVC Windows, Doors & Construction Materials sector. All trades subject to confirmation.'
        },
        {
            id: 'csk',
            seqNo: 37,
            name: 'Chennai Super Kings Cricket Ltd (CSK)',
            shortName: 'CSK',
            isin: 'INE852S01026',
            category: 'Consumer',
            industry: 'Sports Entertainment & IPL Franchise',
            logo: 'assets/images/company-logos/chennai-super-kings-cricket-ltd-csk.jpg',
            about: 'Meera Associates is a trusted broker and dealer of Chennai Super Kings Cricket Ltd (CSK) Unlisted Shares. Official Scrip #37 in the Official Directory with ISIN INE852S01026. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE852S01026', 'Official Scrip: #37', 'Sector: Consumer'],
            overview: 'Institutional allocation and private equity facilitation for Chennai Super Kings Cricket Ltd (CSK), operating in the Sports Entertainment & IPL Franchise sector. All trades subject to confirmation.'
        },
        {
            id: 'bira91',
            seqNo: 38,
            name: 'B9 Bira Beverages Private Limited',
            shortName: 'Bira 91',
            isin: 'INE833U01014',
            category: 'Consumer',
            industry: 'Craft Beer Brands & Modern FMCG',
            logo: 'assets/images/company-logos/b9-bira-beverages-private-limited.jpg',
            about: 'Meera Associates is a trusted broker and dealer of B9 Bira Beverages Private Limited Unlisted Shares. Official Scrip #38 in the Official Directory with ISIN INE833U01014. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE833U01014', 'Official Scrip: #38', 'Sector: Consumer'],
            overview: 'Institutional allocation and private equity facilitation for B9 Bira Beverages Private Limited, operating in the Craft Beer Brands & Modern FMCG sector. All trades subject to confirmation.'
        },
        {
            id: 'merino',
            seqNo: 39,
            name: 'Merino Industries Ltd',
            shortName: 'Merino',
            isin: 'INE662B01017',
            category: 'Manufacturing',
            industry: 'Decorative High-Pressure Laminates',
            logo: 'assets/images/company-logos/merino-industries-ltd.jpg',
            about: 'Meera Associates is a trusted broker and dealer of Merino Industries Ltd Unlisted Shares. Official Scrip #39 in the Official Directory with ISIN INE662B01017. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE662B01017', 'Official Scrip: #39', 'Sector: Manufacturing'],
            overview: 'Institutional allocation and private equity facilitation for Merino Industries Ltd, operating in the Decorative High-Pressure Laminates sector. All trades subject to confirmation.'
        },
        {
            id: 'mkcl',
            seqNo: 40,
            name: 'Maharashtra Knowledge Corporation Limited (MKCL)',
            shortName: 'MKCL',
            isin: 'INE03KR01016',
            category: 'Technology',
            industry: 'Educational Frameworks & E-Governance',
            logo: 'assets/images/company-logos/maharashtra-knowledge-corporation-limited-mkcl.jpg',
            about: 'Meera Associates is a trusted broker and dealer of Maharashtra Knowledge Corporation Limited (MKCL) Unlisted Shares. Official Scrip #40 in the Official Directory with ISIN INE03KR01016. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE03KR01016', 'Official Scrip: #40', 'Sector: Technology'],
            overview: 'Institutional allocation and private equity facilitation for Maharashtra Knowledge Corporation Limited (MKCL), operating in the Educational Frameworks & E-Governance sector. All trades subject to confirmation.'
        },
        {
            id: 'capgemini',
            seqNo: 41,
            name: 'Capgemini Technology Services India Ltd',
            shortName: 'Capgemini India',
            isin: 'INE177B01032',
            category: 'Technology',
            industry: 'Global IT Services & Cloud Modernization',
            logo: 'assets/images/company-logos/capgemini-technology-services-india-ltd.jpg',
            about: 'Meera Associates is a trusted broker and dealer of Capgemini Technology Services India Ltd Unlisted Shares. Official Scrip #41 in the Official Directory with ISIN INE177B01032. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE177B01032', 'Official Scrip: #41', 'Sector: Technology'],
            overview: 'Institutional allocation and private equity facilitation for Capgemini Technology Services India Ltd, operating in the Global IT Services & Cloud Modernization sector. All trades subject to confirmation.'
        },
        {
            id: 'cial',
            seqNo: 42,
            name: 'Cochin International Airport Ltd (CIAL)',
            shortName: 'CIAL',
            isin: 'INE02KH01019',
            category: 'Infrastructure',
            industry: 'Airport Operations & 100% Solar Power',
            logo: 'assets/images/company-logos/cochin-international-airport-ltd-cial.webp',
            about: 'Meera Associates is a trusted broker and dealer of Cochin International Airport Ltd (CIAL) Unlisted Shares. Official Scrip #42 in the Official Directory with ISIN INE02KH01019. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE02KH01019', 'Official Scrip: #42', 'Sector: Infrastructure'],
            overview: 'Institutional allocation and private equity facilitation for Cochin International Airport Ltd (CIAL), operating in the Airport Operations & 100% Solar Power sector. All trades subject to confirmation.'
        },
        {
            id: 'midland-micro',
            seqNo: 43,
            name: 'Midland Microfinance Ltd',
            shortName: 'Midland Microfinance',
            isin: 'INE884Q01015',
            category: 'Financial Services',
            industry: 'Microfinance Institution',
            logo: 'assets/images/company-logos/midland-microfinance-ltd.jpg',
            about: 'Meera Associates is a trusted broker and dealer of Midland Microfinance Ltd Unlisted Shares. Official Scrip #43 in the Official Directory with ISIN INE884Q01015. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE884Q01015', 'Official Scrip: #43', 'Sector: Financial Services'],
            overview: 'Institutional allocation and private equity facilitation for Midland Microfinance Ltd, operating in the Microfinance Institution sector. All trades subject to confirmation.'
        },
        {
            id: 'utkarsh-core',
            seqNo: 44,
            name: 'Utkarsh Core Invest',
            shortName: 'Utkarsh Core',
            isin: 'INE396P01012',
            category: 'Financial Services',
            industry: 'Banking Holding Company for Utkarsh SFB',
            logo: 'assets/images/company-logos/utkarsh-core-invest.jpg',
            about: 'Meera Associates is a trusted broker and dealer of Utkarsh Core Invest Unlisted Shares. Official Scrip #44 in the Official Directory with ISIN INE396P01012. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE396P01012', 'Official Scrip: #44', 'Sector: Financial Services'],
            overview: 'Institutional allocation and private equity facilitation for Utkarsh Core Invest, operating in the Banking Holding Company for Utkarsh SFB sector. All trades subject to confirmation.'
        },
        {
            id: 'indian-potash',
            seqNo: 45,
            name: 'Indian Potash Ltd',
            shortName: 'Indian Potash',
            isin: 'INE863S01015',
            category: 'Manufacturing',
            industry: 'Potassic Fertilizers & Agricultural Minerals',
            logo: 'assets/images/company-logos/indian-potash-ltd.jpg',
            about: 'Meera Associates is a trusted broker and dealer of Indian Potash Ltd Unlisted Shares. Official Scrip #45 in the Official Directory with ISIN INE863S01015. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE863S01015', 'Official Scrip: #45', 'Sector: Manufacturing'],
            overview: 'Institutional allocation and private equity facilitation for Indian Potash Ltd, operating in the Potassic Fertilizers & Agricultural Minerals sector. All trades subject to confirmation.'
        },
        {
            id: 'versuni',
            seqNo: 46,
            name: 'Versuni',
            shortName: 'Versuni',
            isin: 'INE0FO801019',
            category: 'Consumer',
            industry: 'Domestic Small Appliances & Kitchen Care',
            logo: 'assets/images/company-logos/versuni.jpg',
            about: 'Meera Associates is a trusted broker and dealer of Versuni Unlisted Shares. Official Scrip #46 in the Official Directory with ISIN INE0FO801019. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE0FO801019', 'Official Scrip: #46', 'Sector: Consumer'],
            overview: 'Institutional allocation and private equity facilitation for Versuni, operating in the Domestic Small Appliances & Kitchen Care sector. All trades subject to confirmation.'
        },
        {
            id: 'assam-carbon',
            seqNo: 47,
            name: 'Assam Carbon Products Ltd',
            shortName: 'Assam Carbon',
            isin: 'INE496C01018',
            category: 'Manufacturing',
            industry: 'Carbon Brushes & Mechanical Carbon',
            logo: 'assets/images/company-logos/assam-carbon-products-ltd.webp',
            about: 'Meera Associates is a trusted broker and dealer of Assam Carbon Products Ltd Unlisted Shares. Official Scrip #47 in the Official Directory with ISIN INE496C01018. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE496C01018', 'Official Scrip: #47', 'Sector: Manufacturing'],
            overview: 'Institutional allocation and private equity facilitation for Assam Carbon Products Ltd, operating in the Carbon Brushes & Mechanical Carbon sector. All trades subject to confirmation.'
        },
        {
            id: 'goodluck-green',
            seqNo: 48,
            name: 'Goodluck Green Energy Limited',
            shortName: 'Goodluck Green',
            isin: 'INE14Z701011',
            category: 'Energy',
            industry: 'Solar Energy & Renewable Infrastructure',
            logo: 'assets/images/company-logos/goodluck-green-energy-limited.jpg',
            about: 'Meera Associates is a trusted broker and dealer of Goodluck Green Energy Limited Unlisted Shares. Official Scrip #48 in the Official Directory with ISIN INE14Z701011. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE14Z701011', 'Official Scrip: #48', 'Sector: Energy'],
            overview: 'Institutional allocation and private equity facilitation for Goodluck Green Energy Limited, operating in the Solar Energy & Renewable Infrastructure sector. All trades subject to confirmation.'
        },
        {
            id: 'milton-cycle',
            seqNo: 49,
            name: 'Milton Cycle Industries Limited',
            shortName: 'Milton Cycle',
            isin: 'INE03IE01018',
            category: 'Consumer',
            industry: 'Bicycles & Mobility Manufacturing',
            logo: 'assets/images/company-logos/milton-cycle-industries-limited.jpg',
            about: 'Meera Associates is a trusted broker and dealer of Milton Cycle Industries Limited Unlisted Shares. Official Scrip #49 in the Official Directory with ISIN INE03IE01018. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE03IE01018', 'Official Scrip: #49', 'Sector: Consumer'],
            overview: 'Institutional allocation and private equity facilitation for Milton Cycle Industries Limited, operating in the Bicycles & Mobility Manufacturing sector. All trades subject to confirmation.'
        },
        {
            id: 'schneider-electric',
            seqNo: 50,
            name: 'Schneider Electric President Systems Limited',
            shortName: 'Schneider Electric',
            isin: 'INE155D01018',
            category: 'Technology',
            industry: 'Electrical Racks, Enclosures & Power Systems',
            logo: 'assets/images/company-logos/schneider-electric-president-systems-limited.jpg',
            about: 'Meera Associates is a trusted broker and dealer of Schneider Electric President Systems Limited Unlisted Shares. Official Scrip #50 in the Official Directory with ISIN INE155D01018. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE155D01018', 'Official Scrip: #50', 'Sector: Technology'],
            overview: 'Institutional allocation and private equity facilitation for Schneider Electric President Systems Limited, operating in the Electrical Racks, Enclosures & Power Systems sector. All trades subject to confirmation.'
        },
        {
            id: 'elofic',
            seqNo: 51,
            name: 'Elofic Industries Ltd',
            shortName: 'Elofic Industries',
            isin: 'INE02YY01015',
            category: 'Manufacturing',
            industry: 'Automotive & Industrial Filter Manufacturing',
            logo: 'assets/images/company-logos/elofic-industries-ltd.jpg',
            about: 'Meera Associates is a trusted broker and dealer of Elofic Industries Ltd Unlisted Shares. Official Scrip #51 in the Official Directory with ISIN INE02YY01015. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE02YY01015', 'Official Scrip: #51', 'Sector: Manufacturing'],
            overview: 'Institutional allocation and private equity facilitation for Elofic Industries Ltd, operating in the Automotive & Industrial Filter Manufacturing sector. All trades subject to confirmation.'
        },
        {
            id: 'hella-lighting',
            seqNo: 52,
            name: 'Hella India Lighting Limited',
            shortName: 'Hella India Lighting',
            isin: 'INE431D01013',
            category: 'Manufacturing',
            industry: 'Automotive Lighting & Electronics',
            logo: 'assets/images/company-logos/hella-india-lighting-limited.jpg',
            about: 'Meera Associates is a trusted broker and dealer of Hella India Lighting Limited Unlisted Shares. Official Scrip #52 in the Official Directory with ISIN INE431D01013. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE431D01013', 'Official Scrip: #52', 'Sector: Manufacturing'],
            overview: 'Institutional allocation and private equity facilitation for Hella India Lighting Limited, operating in the Automotive Lighting & Electronics sector. All trades subject to confirmation.'
        },
        {
            id: 'india-carbon',
            seqNo: 53,
            name: 'India Carbon Limited',
            shortName: 'India Carbon',
            isin: 'INE743B01015',
            category: 'Manufacturing',
            industry: 'Calcined Petroleum Coke & Carbon Products',
            logo: 'assets/images/company-logos/india-carbon-limited.jpg',
            about: 'Meera Associates is a trusted broker and dealer of India Carbon Limited Unlisted Shares. Official Scrip #53 in the Official Directory with ISIN INE743B01015. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE743B01015', 'Official Scrip: #53', 'Sector: Manufacturing'],
            overview: 'Institutional allocation and private equity facilitation for India Carbon Limited, operating in the Calcined Petroleum Coke & Carbon Products sector. All trades subject to confirmation.'
        },
        {
            id: 'philips-india',
            seqNo: 54,
            name: 'Philips India Ltd',
            shortName: 'Philips India',
            isin: 'INE319A01016',
            category: 'Consumer',
            industry: 'Health Technology & Personal Care',
            logo: 'assets/images/company-logos/philips-india-ltd.jpg',
            about: 'Meera Associates is a trusted broker and dealer of Philips India Ltd Unlisted Shares. Official Scrip #54 in the Official Directory with ISIN INE319A01016. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE319A01016', 'Official Scrip: #54', 'Sector: Consumer'],
            overview: 'Institutional allocation and private equity facilitation for Philips India Ltd, operating in the Health Technology & Personal Care sector. All trades subject to confirmation.'
        },
        {
            id: 'icl-fincorp',
            seqNo: 55,
            name: 'ICL Fincorp Limited',
            shortName: 'ICL Fincorp',
            isin: 'INE01CY01013',
            category: 'Financial Services',
            industry: 'Non-Banking Financial Corporation',
            logo: 'assets/images/company-logos/icl-fincorp-limited.jpg',
            about: 'Meera Associates is a trusted broker and dealer of ICL Fincorp Limited Unlisted Shares. Official Scrip #55 in the Official Directory with ISIN INE01CY01013. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE01CY01013', 'Official Scrip: #55', 'Sector: Financial Services'],
            overview: 'Institutional allocation and private equity facilitation for ICL Fincorp Limited, operating in the Non-Banking Financial Corporation sector. All trades subject to confirmation.'
        },
        {
            id: 'martin-harris',
            seqNo: 56,
            name: 'Martin and Harris Laboratories Ltd',
            shortName: 'Martin & Harris',
            isin: 'INE03VV01015',
            category: 'Healthcare',
            industry: 'Pharmaceutical Formulations & Healthcare',
            logo: 'assets/images/company-logos/martin-and-harris-laboratories-ltd.jpg',
            about: 'Meera Associates is a trusted broker and dealer of Martin and Harris Laboratories Ltd Unlisted Shares. Official Scrip #56 in the Official Directory with ISIN INE03VV01015. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE03VV01015', 'Official Scrip: #56', 'Sector: Healthcare'],
            overview: 'Institutional allocation and private equity facilitation for Martin and Harris Laboratories Ltd, operating in the Pharmaceutical Formulations & Healthcare sector. All trades subject to confirmation.'
        },
        {
            id: 'rrp-electronics',
            seqNo: 57,
            name: 'RRP Electronics Limited',
            shortName: 'RRP Electronics',
            isin: 'INE0UJK01018',
            category: 'Technology',
            industry: 'Semiconductors (OSAT & Fabrication)',
            logo: 'assets/images/company-logos/rrp-electronics-limited.jpg',
            about: 'Meera Associates is a trusted broker and dealer of RRP Electronics Limited Unlisted Shares. Official Scrip #57 in the Official Directory with ISIN INE0UJK01018. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE0UJK01018', 'Official Scrip: #57', 'Sector: Technology'],
            overview: 'Institutional allocation and private equity facilitation for RRP Electronics Limited, operating in the Semiconductors (OSAT & Fabrication) sector. All trades subject to confirmation.'
        },
        {
            id: 'signify',
            seqNo: 58,
            name: 'Signify Innovation India Ltd',
            shortName: 'Signify India',
            isin: 'INE045U01015',
            category: 'Consumer',
            industry: 'Professional & Consumer LED Lighting',
            logo: 'assets/images/company-logos/signify-innovation-india-ltd.jpg',
            about: 'Meera Associates is a trusted broker and dealer of Signify Innovation India Ltd Unlisted Shares. Official Scrip #58 in the Official Directory with ISIN INE045U01015. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE045U01015', 'Official Scrip: #58', 'Sector: Consumer'],
            overview: 'Institutional allocation and private equity facilitation for Signify Innovation India Ltd, operating in the Professional & Consumer LED Lighting sector. All trades subject to confirmation.'
        },
        {
            id: 'gh2-solar',
            seqNo: 60,
            name: 'GH2 Solar Ltd',
            shortName: 'GH2 Solar',
            isin: 'INE1FAE01019',
            category: 'Energy',
            industry: 'Ground-Mounted Solar Farms & Green Energy',
            logo: 'assets/images/company-logos/gh2-solar-ltd.jpg',
            about: 'Meera Associates is a trusted broker and dealer of GH2 Solar Ltd Unlisted Shares. Official Scrip #60 in the Official Directory with ISIN INE1FAE01019. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE1FAE01019', 'Official Scrip: #60', 'Sector: Energy'],
            overview: 'Institutional allocation and private equity facilitation for GH2 Solar Ltd, operating in the Ground-Mounted Solar Farms & Green Energy sector. All trades subject to confirmation.'
        },
        {
            id: 'san-eng',
            seqNo: 61,
            name: 'SAN Engineering & Locomotive Co. Limited',
            shortName: 'SAN Engineering',
            isin: 'INE031H01012',
            category: 'Manufacturing',
            industry: 'Industrial Locomotives & Power Transmission',
            logo: 'assets/images/company-logos/san-engineering-and-locomotive-co-limited.jpg',
            about: 'Meera Associates is a trusted broker and dealer of SAN Engineering & Locomotive Co. Limited Unlisted Shares. Official Scrip #61 in the Official Directory with ISIN INE031H01012. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE031H01012', 'Official Scrip: #61', 'Sector: Manufacturing'],
            overview: 'Institutional allocation and private equity facilitation for SAN Engineering & Locomotive Co. Limited, operating in the Industrial Locomotives & Power Transmission sector. All trades subject to confirmation.'
        },
        {
            id: 'fino-paytech',
            seqNo: 62,
            name: 'Fino Pay Tech Ltd',
            shortName: 'Fino Paytech',
            isin: 'INE511I01011',
            category: 'Financial Services',
            industry: 'Biometric Banking Tech & Payment Services',
            logo: 'assets/images/company-logos/fino-pay-tech-ltd.jpg',
            about: 'Meera Associates is a trusted broker and dealer of Fino Pay Tech Ltd Unlisted Shares. Official Scrip #62 in the Official Directory with ISIN INE511I01011. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE511I01011', 'Official Scrip: #62', 'Sector: Financial Services'],
            overview: 'Institutional allocation and private equity facilitation for Fino Pay Tech Ltd, operating in the Biometric Banking Tech & Payment Services sector. All trades subject to confirmation.'
        },
        {
            id: 'ramaraju-mills',
            seqNo: 63,
            name: 'Ramaraju Surgical Cotton Mills Limited',
            shortName: 'Ramaraju Surgical',
            isin: 'INE328E01027',
            category: 'Healthcare',
            industry: 'Surgical Dressings & Textile Manufacturing',
            logo: 'assets/images/company-logos/ramaraju-surgical-cotton-mills-limited.jpg',
            about: 'Meera Associates is a trusted broker and dealer of Ramaraju Surgical Cotton Mills Limited Unlisted Shares. Official Scrip #63 in the Official Directory with ISIN INE328E01027. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE328E01027', 'Official Scrip: #63', 'Sector: Healthcare'],
            overview: 'Institutional allocation and private equity facilitation for Ramaraju Surgical Cotton Mills Limited, operating in the Surgical Dressings & Textile Manufacturing sector. All trades subject to confirmation.'
        },
        {
            id: 'roop-ultrasonix',
            seqNo: 64,
            name: 'Roop Ultrasonix Ltd',
            shortName: 'Roop Ultrasonix',
            isin: 'INE01QU01011',
            category: 'Manufacturing',
            industry: 'Ultrasonic Welding & Cleaning Equipment',
            logo: 'assets/images/company-logos/roop-ultrasonix-ltd.jpg',
            about: 'Meera Associates is a trusted broker and dealer of Roop Ultrasonix Ltd Unlisted Shares. Official Scrip #64 in the Official Directory with ISIN INE01QU01011. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE01QU01011', 'Official Scrip: #64', 'Sector: Manufacturing'],
            overview: 'Institutional allocation and private equity facilitation for Roop Ultrasonix Ltd, operating in the Ultrasonic Welding & Cleaning Equipment sector. All trades subject to confirmation.'
        },
        {
            id: 'sri-vishnu-shankar',
            seqNo: 65,
            name: 'Sri Vishnu Shankar Mill Limited',
            shortName: 'Sri Vishnu Shankar',
            isin: 'INE365Z01016',
            category: 'Manufacturing',
            industry: 'Textiles & Industrial Yarns',
            logo: 'assets/images/company-logos/sri-vishnu-shankar-mill-limited.jpg',
            about: 'Meera Associates is a trusted broker and dealer of Sri Vishnu Shankar Mill Limited Unlisted Shares. Official Scrip #65 in the Official Directory with ISIN INE365Z01016. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE365Z01016', 'Official Scrip: #65', 'Sector: Manufacturing'],
            overview: 'Institutional allocation and private equity facilitation for Sri Vishnu Shankar Mill Limited, operating in the Textiles & Industrial Yarns sector. All trades subject to confirmation.'
        },
        {
            id: 'mil-industries',
            seqNo: 66,
            name: 'MIL Industries Limited',
            shortName: 'MIL Industries',
            isin: 'INE651L01019',
            category: 'Manufacturing',
            industry: 'Industrial Rubber & Anti-Corrosion Linings',
            logo: 'assets/images/company-logos/mil-industries-limited.jpg',
            about: 'Meera Associates is a trusted broker and dealer of MIL Industries Limited Unlisted Shares. Official Scrip #66 in the Official Directory with ISIN INE651L01019. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE651L01019', 'Official Scrip: #66', 'Sector: Manufacturing'],
            overview: 'Institutional allocation and private equity facilitation for MIL Industries Limited, operating in the Industrial Rubber & Anti-Corrosion Linings sector. All trades subject to confirmation.'
        },
        {
            id: 'lava-intl',
            seqNo: 67,
            name: 'Lava International Ltd',
            shortName: 'Lava',
            isin: 'INE745X01022',
            category: 'Technology',
            industry: 'Smartphone Hardware & EMS Manufacturing',
            logo: 'assets/images/company-logos/lava-international-ltd.jpg',
            about: 'Meera Associates is a trusted broker and dealer of Lava International Ltd Unlisted Shares. Official Scrip #67 in the Official Directory with ISIN INE745X01022. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE745X01022', 'Official Scrip: #67', 'Sector: Technology'],
            overview: 'Institutional allocation and private equity facilitation for Lava International Ltd, operating in the Smartphone Hardware & EMS Manufacturing sector. All trades subject to confirmation.'
        },
        {
            id: 'hicks-thermometers',
            seqNo: 68,
            name: 'Hicks Thermometers (India) Ltd',
            shortName: 'Hicks Thermometers',
            isin: 'INE923S01017',
            category: 'Healthcare',
            industry: 'Medical Devices & Healthcare Instruments',
            logo: 'assets/images/company-logos/hicks-thermometers-india-ltd.jpg',
            about: 'Meera Associates is a trusted broker and dealer of Hicks Thermometers (India) Ltd Unlisted Shares. Official Scrip #68 in the Official Directory with ISIN INE923S01017. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE923S01017', 'Official Scrip: #68', 'Sector: Healthcare'],
            overview: 'Institutional allocation and private equity facilitation for Hicks Thermometers (India) Ltd, operating in the Medical Devices & Healthcare Instruments sector. All trades subject to confirmation.'
        },
        {
            id: 'cs-electric',
            seqNo: 70,
            name: 'C&S Electric Limited',
            shortName: 'C&S Electric',
            isin: 'INE052F01012',
            category: 'Manufacturing',
            industry: 'Industrial Power Distribution & Switchgear',
            logo: 'assets/images/company-logos/c-and-s-electric-limited.jpg',
            about: 'Meera Associates is a trusted broker and dealer of C&S Electric Limited Unlisted Shares. Official Scrip #70 in the Official Directory with ISIN INE052F01012. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE052F01012', 'Official Scrip: #70', 'Sector: Manufacturing'],
            overview: 'Institutional allocation and private equity facilitation for C&S Electric Limited, operating in the Industrial Power Distribution & Switchgear sector. All trades subject to confirmation.'
        },
        {
            id: 'empire-spices',
            seqNo: 71,
            name: 'Empire Spices & Foods Limited',
            shortName: 'Empire Spices',
            isin: 'INE041101010',
            category: 'Consumer',
            industry: 'Spices & Packaged Food Manufacturing',
            logo: 'assets/images/company-logos/empire-spices-and-foods-limited.jpg',
            about: 'Meera Associates is a trusted broker and dealer of Empire Spices & Foods Limited Unlisted Shares. Official Scrip #71 in the Official Directory with ISIN INE041101010. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE041101010', 'Official Scrip: #71', 'Sector: Consumer'],
            overview: 'Institutional allocation and private equity facilitation for Empire Spices & Foods Limited, operating in the Spices & Packaged Food Manufacturing sector. All trades subject to confirmation.'
        },
        {
            id: 'inox-leasing',
            seqNo: 72,
            name: 'Inox Leasing & Finance Ltd',
            shortName: 'Inox Leasing',
            isin: 'INE608E01014',
            category: 'Financial Services',
            industry: 'Investment Holding & Financial Operations',
            logo: 'assets/images/company-logos/inox-leasing-and-finance-ltd.jpg',
            about: 'Meera Associates is a trusted broker and dealer of Inox Leasing & Finance Ltd Unlisted Shares. Official Scrip #72 in the Official Directory with ISIN INE608E01014. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE608E01014', 'Official Scrip: #72', 'Sector: Financial Services'],
            overview: 'Institutional allocation and private equity facilitation for Inox Leasing & Finance Ltd, operating in the Investment Holding & Financial Operations sector. All trades subject to confirmation.'
        },
        {
            id: 'kannur-airport',
            seqNo: 73,
            name: 'Kannur International Airport Ltd',
            shortName: 'Kannur Airport',
            isin: 'INE02Y401013',
            category: 'Infrastructure',
            industry: 'Greenfield International Airport Terminal',
            logo: 'assets/images/company-logos/kannur-international-airport-ltd.jpg',
            about: 'Meera Associates is a trusted broker and dealer of Kannur International Airport Ltd Unlisted Shares. Official Scrip #73 in the Official Directory with ISIN INE02Y401013. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE02Y401013', 'Official Scrip: #73', 'Sector: Infrastructure'],
            overview: 'Institutional allocation and private equity facilitation for Kannur International Airport Ltd, operating in the Greenfield International Airport Terminal sector. All trades subject to confirmation.'
        },
        {
            id: 'mohindra-fasteners',
            seqNo: 74,
            name: 'Mohindra Fasteners Limited',
            shortName: 'Mohindra Fasteners',
            isin: 'INE705H01011',
            category: 'Manufacturing',
            industry: 'Precision Fasteners & Machine Parts',
            logo: 'assets/images/company-logos/mohindra-fasteners-limited.jpg',
            about: 'Meera Associates is a trusted broker and dealer of Mohindra Fasteners Limited Unlisted Shares. Official Scrip #74 in the Official Directory with ISIN INE705H01011. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE705H01011', 'Official Scrip: #74', 'Sector: Manufacturing'],
            overview: 'Institutional allocation and private equity facilitation for Mohindra Fasteners Limited, operating in the Precision Fasteners & Machine Parts sector. All trades subject to confirmation.'
        },
        {
            id: 'digvijay-finlease',
            seqNo: 75,
            name: 'Digvijay Finlease Ltd',
            shortName: 'Digvijay Finlease',
            isin: 'INE01US01017',
            category: 'Financial Services',
            industry: 'Financial Services & NBFC Investments',
            logo: 'assets/images/company-logos/digvijay-finlease-ltd.jpg',
            about: 'Meera Associates is a trusted broker and dealer of Digvijay Finlease Ltd Unlisted Shares. Official Scrip #75 in the Official Directory with ISIN INE01US01017. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE01US01017', 'Official Scrip: #75', 'Sector: Financial Services'],
            overview: 'Institutional allocation and private equity facilitation for Digvijay Finlease Ltd, operating in the Financial Services & NBFC Investments sector. All trades subject to confirmation.'
        },
        {
            id: 'zepto',
            seqNo: 76,
            name: 'Zepto Ltd',
            shortName: 'Zepto',
            isin: 'INE143401029',
            category: 'Technology',
            industry: 'Quick-Commerce & Dark-Store Logistics',
            logo: 'assets/images/company-logos/zepto-ltd.jpg',
            about: 'Meera Associates is a trusted broker and dealer of Zepto Ltd Unlisted Shares. Official Scrip #76 in the Official Directory with ISIN INE143401029. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE143401029', 'Official Scrip: #76', 'Sector: Technology'],
            overview: 'Institutional allocation and private equity facilitation for Zepto Ltd, operating in the Quick-Commerce & Dark-Store Logistics sector. All trades subject to confirmation.'
        },
        {
            id: 'boat',
            seqNo: 77,
            name: 'Imagine Marketing Limited (boAt)',
            shortName: 'boAt',
            isin: 'INE03AV01027',
            category: 'Consumer',
            industry: 'Earwear, Smartwatches & Lifestyle Audio',
            logo: 'assets/images/company-logos/imagine-marketing-limited-boat.jpg',
            about: 'Meera Associates is a trusted broker and dealer of Imagine Marketing Limited (boAt) Unlisted Shares. Official Scrip #77 in the Official Directory with ISIN INE03AV01027. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE03AV01027', 'Official Scrip: #77', 'Sector: Consumer'],
            overview: 'Institutional allocation and private equity facilitation for Imagine Marketing Limited (boAt), operating in the Earwear, Smartwatches & Lifestyle Audio sector. All trades subject to confirmation.'
        },
        {
            id: 'matrix-gas',
            seqNo: 78,
            name: 'Matrix Gas & Renewables Ltd',
            shortName: 'Matrix Gas',
            isin: 'INE0PO201010',
            category: 'Energy',
            industry: 'Natural Gas, Green Hydrogen & Renewables',
            logo: 'assets/images/company-logos/matrix-gas-and-renewables-ltd.jpg',
            about: 'Meera Associates is a trusted broker and dealer of Matrix Gas & Renewables Ltd Unlisted Shares. Official Scrip #78 in the Official Directory with ISIN INE0PO201010. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE0PO201010', 'Official Scrip: #78', 'Sector: Energy'],
            overview: 'Institutional allocation and private equity facilitation for Matrix Gas & Renewables Ltd, operating in the Natural Gas, Green Hydrogen & Renewables sector. All trades subject to confirmation.'
        },
        {
            id: 'onix-renewable',
            seqNo: 79,
            name: 'Onix Renewable Ltd',
            shortName: 'Onix Renewable',
            isin: 'INE0TG701015',
            category: 'Energy',
            industry: 'Wind, Solar IPP & Renewable Generation',
            logo: 'assets/images/company-logos/onix-renewable-ltd.jpg',
            about: 'Meera Associates is a trusted broker and dealer of Onix Renewable Ltd Unlisted Shares. Official Scrip #79 in the Official Directory with ISIN INE0TG701015. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE0TG701015', 'Official Scrip: #79', 'Sector: Energy'],
            overview: 'Institutional allocation and private equity facilitation for Onix Renewable Ltd, operating in the Wind, Solar IPP & Renewable Generation sector. All trades subject to confirmation.'
        },
        {
            id: 'big-basket',
            seqNo: 80,
            name: 'BigBasket Enterprises Ltd',
            shortName: 'BigBasket',
            isin: 'INE058T01010',
            category: 'Consumer',
            industry: 'Online Grocery & E-Commerce Retail',
            logo: 'assets/images/company-logos/bigbasket-enterprises-ltd.jpg',
            about: 'Meera Associates is a trusted broker and dealer of BigBasket Enterprises Ltd Unlisted Shares. Official Scrip #80 in the Official Directory with ISIN INE058T01010. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE058T01010', 'Official Scrip: #80', 'Sector: Consumer'],
            overview: 'Institutional allocation and private equity facilitation for BigBasket Enterprises Ltd, operating in the Online Grocery & E-Commerce Retail sector. All trades subject to confirmation.'
        },
        {
            id: 'alternicq',
            seqNo: 81,
            name: 'Alternicq Ltd',
            shortName: 'Alternicq',
            isin: 'INE435H01023',
            category: 'Manufacturing',
            industry: 'Industrial & Plastic Packaging Solutions',
            logo: 'assets/images/company-logos/alternicq-ltd.jpg',
            about: 'Meera Associates is a trusted broker and dealer of Alternicq Ltd Unlisted Shares. Official Scrip #81 in the Official Directory with ISIN INE435H01023. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE435H01023', 'Official Scrip: #81', 'Sector: Manufacturing'],
            overview: 'Institutional allocation and private equity facilitation for Alternicq Ltd, operating in the Industrial & Plastic Packaging Solutions sector. All trades subject to confirmation.'
        },
        {
            id: 'ring-plus-aqua',
            seqNo: 82,
            name: 'Ring Plus Aqua Limited',
            shortName: 'Ring Plus Aqua',
            isin: 'INE093H01012',
            category: 'Manufacturing',
            industry: 'Precision Automotive Gears & Bearings',
            logo: 'assets/images/company-logos/ring-plus-aqua-limited.jpg',
            about: 'Meera Associates is a trusted broker and dealer of Ring Plus Aqua Limited Unlisted Shares. Official Scrip #82 in the Official Directory with ISIN INE093H01012. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE093H01012', 'Official Scrip: #82', 'Sector: Manufacturing'],
            overview: 'Institutional allocation and private equity facilitation for Ring Plus Aqua Limited, operating in the Precision Automotive Gears & Bearings sector. All trades subject to confirmation.'
        },
        {
            id: 'carrier-aircon',
            seqNo: 83,
            name: 'Carrier Aircon & Refrigeration Ltd',
            shortName: 'Carrier',
            isin: 'INE040I01011',
            category: 'Consumer',
            industry: 'HVAC, Air Conditioning & Cold Chain',
            logo: 'assets/images/company-logos/carrier-aircon-and-refrigeration-ltd.jpg',
            about: 'Meera Associates is a trusted broker and dealer of Carrier Aircon & Refrigeration Ltd Unlisted Shares. Official Scrip #83 in the Official Directory with ISIN INE040I01011. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE040I01011', 'Official Scrip: #83', 'Sector: Consumer'],
            overview: 'Institutional allocation and private equity facilitation for Carrier Aircon & Refrigeration Ltd, operating in the HVAC, Air Conditioning & Cold Chain sector. All trades subject to confirmation.'
        },
        {
            id: 'bvg-india',
            seqNo: 84,
            name: 'BVG India Limited',
            shortName: 'BVG India',
            isin: 'INE257H01021',
            category: 'Infrastructure',
            industry: 'Integrated Facility & Emergency Services',
            logo: 'assets/images/company-logos/bvg-india-limited.jpg',
            about: 'Meera Associates is a trusted broker and dealer of BVG India Limited Unlisted Shares. Official Scrip #84 in the Official Directory with ISIN INE257H01021. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE257H01021', 'Official Scrip: #84', 'Sector: Infrastructure'],
            overview: 'Institutional allocation and private equity facilitation for BVG India Limited, operating in the Integrated Facility & Emergency Services sector. All trades subject to confirmation.'
        },
        {
            id: 'muthoot-fincorp',
            seqNo: 85,
            name: 'Muthoot Fincorp Ltd',
            shortName: 'Muthoot Fincorp',
            isin: 'INE549K01025',
            category: 'Financial Services',
            industry: 'Gold Loans & Inclusive Retail Lending',
            logo: 'assets/images/company-logos/muthoot-fincorp-ltd.jpg',
            about: 'Meera Associates is a trusted broker and dealer of Muthoot Fincorp Ltd Unlisted Shares. Official Scrip #85 in the Official Directory with ISIN INE549K01025. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE549K01025', 'Official Scrip: #85', 'Sector: Financial Services'],
            overview: 'Institutional allocation and private equity facilitation for Muthoot Fincorp Ltd, operating in the Gold Loans & Inclusive Retail Lending sector. All trades subject to confirmation.'
        },
        {
            id: 'sunday-proptech',
            seqNo: 86,
            name: 'Sunday Proptech Limited',
            shortName: 'Sunday Proptech',
            isin: 'INE1DBV01024',
            category: 'Technology',
            industry: 'Digital Real Estate Tech Platforms',
            logo: 'assets/images/company-logos/sunday-proptech-limited.jpg',
            about: 'Meera Associates is a trusted broker and dealer of Sunday Proptech Limited Unlisted Shares. Official Scrip #86 in the Official Directory with ISIN INE1DBV01024. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE1DBV01024', 'Official Scrip: #86', 'Sector: Technology'],
            overview: 'Institutional allocation and private equity facilitation for Sunday Proptech Limited, operating in the Digital Real Estate Tech Platforms sector. All trades subject to confirmation.'
        },
        {
            id: 'india-gold',
            seqNo: 87,
            name: 'India Gold Metaverse Ltd',
            shortName: 'India Gold',
            isin: 'INE0TC001022',
            category: 'Technology',
            industry: 'Digital Gold Bullion & Web3 Registry',
            logo: 'assets/images/company-logos/india-gold-metaverse-ltd.jpg',
            about: 'Meera Associates is a trusted broker and dealer of India Gold Metaverse Ltd Unlisted Shares. Official Scrip #87 in the Official Directory with ISIN INE0TC001022. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE0TC001022', 'Official Scrip: #87', 'Sector: Technology'],
            overview: 'Institutional allocation and private equity facilitation for India Gold Metaverse Ltd, operating in the Digital Gold Bullion & Web3 Registry sector. All trades subject to confirmation.'
        },
        {
            id: 'honeywell-electrical',
            seqNo: 88,
            name: 'Honeywell Electrical Devices & Systems India Ltd',
            shortName: 'Honeywell Electrical',
            isin: 'INE848Y01014',
            category: 'Manufacturing',
            industry: 'Electrical Wiring Devices & Automation',
            logo: 'assets/images/company-logos/honeywell-electrical-devices-and-systems-india-ltd.jpg',
            about: 'Meera Associates is a trusted broker and dealer of Honeywell Electrical Devices & Systems India Ltd Unlisted Shares. Official Scrip #88 in the Official Directory with ISIN INE848Y01014. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE848Y01014', 'Official Scrip: #88', 'Sector: Manufacturing'],
            overview: 'Institutional allocation and private equity facilitation for Honeywell Electrical Devices & Systems India Ltd, operating in the Electrical Wiring Devices & Automation sector. All trades subject to confirmation.'
        },
        {
            id: 'kineco',
            seqNo: 89,
            name: 'Kineco Ltd',
            shortName: 'Kineco',
            isin: 'INE139Y01018',
            category: 'Manufacturing',
            industry: 'Advanced Composites, Rail & Aerospace',
            logo: 'assets/images/company-logos/kineco-ltd.jpg',
            about: 'Meera Associates is a trusted broker and dealer of Kineco Ltd Unlisted Shares. Official Scrip #89 in the Official Directory with ISIN INE139Y01018. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE139Y01018', 'Official Scrip: #89', 'Sector: Manufacturing'],
            overview: 'Institutional allocation and private equity facilitation for Kineco Ltd, operating in the Advanced Composites, Rail & Aerospace sector. All trades subject to confirmation.'
        },
        {
            id: 'ask-investment',
            seqNo: 90,
            name: 'ASK Investment Managers Ltd',
            shortName: 'ASK Investment',
            isin: 'INE925L01025',
            category: 'Financial Services',
            industry: 'Discretionary PMS & Asset Management',
            logo: 'assets/images/company-logos/ask-investment-managers-ltd.jpg',
            about: 'Meera Associates is a trusted broker and dealer of ASK Investment Managers Ltd Unlisted Shares. Official Scrip #90 in the Official Directory with ISIN INE925L01025. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE925L01025', 'Official Scrip: #90', 'Sector: Financial Services'],
            overview: 'Institutional allocation and private equity facilitation for ASK Investment Managers Ltd, operating in the Discretionary PMS & Asset Management sector. All trades subject to confirmation.'
        },
        {
            id: 'royalcare',
            seqNo: 91,
            name: 'Royalcare Super Speciality Hospital Limited',
            shortName: 'Royal Care',
            isin: 'INE02C801010',
            category: 'Healthcare',
            industry: 'Tertiary Care Hospital & Cardiology Centers',
            logo: 'assets/images/company-logos/royalcare-super-speciality-hospital-limited.jpg',
            about: 'Meera Associates is a trusted broker and dealer of Royalcare Super Speciality Hospital Limited Unlisted Shares. Official Scrip #91 in the Official Directory with ISIN INE02C801010. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE02C801010', 'Official Scrip: #91', 'Sector: Healthcare'],
            overview: 'Institutional allocation and private equity facilitation for Royalcare Super Speciality Hospital Limited, operating in the Tertiary Care Hospital & Cardiology Centers sector. All trades subject to confirmation.'
        },
        {
            id: 'furlenco',
            seqNo: 92,
            name: 'House of Kieraya Limited (Furlenco)',
            shortName: 'Furlenco',
            isin: 'INE467V01019',
            category: 'Consumer',
            industry: 'Furniture Rental & Lifestyle Re-Commerce',
            logo: 'assets/images/company-logos/house-of-kieraya-limited-furlenco.jpg',
            about: 'Meera Associates is a trusted broker and dealer of House of Kieraya Limited (Furlenco) Unlisted Shares. Official Scrip #92 in the Official Directory with ISIN INE467V01019. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE467V01019', 'Official Scrip: #92', 'Sector: Consumer'],
            overview: 'Institutional allocation and private equity facilitation for House of Kieraya Limited (Furlenco), operating in the Furniture Rental & Lifestyle Re-Commerce sector. All trades subject to confirmation.'
        },
        {
            id: 'jupiter-intl',
            seqNo: 93,
            name: 'Jupiter International Limited',
            shortName: 'Jupiter International',
            isin: 'INE467C01027',
            category: 'Energy',
            industry: 'Solar Cells & Renewable Energy Manufacturing',
            logo: 'assets/images/company-logos/jupiter-international-limited.jpg',
            about: 'Meera Associates is a trusted broker and dealer of Jupiter International Limited Unlisted Shares. Official Scrip #93 in the Official Directory with ISIN INE467C01027. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE467C01027', 'Official Scrip: #93', 'Sector: Energy'],
            overview: 'Institutional allocation and private equity facilitation for Jupiter International Limited, operating in the Solar Cells & Renewable Energy Manufacturing sector. All trades subject to confirmation.'
        },
        {
            id: 'axles-india',
            seqNo: 94,
            name: 'Axles India Limited',
            shortName: 'Axles India',
            isin: 'INE701C01011',
            category: 'Manufacturing',
            industry: 'Drive Axle Housings & Automotive Components',
            logo: 'assets/images/company-logos/axles-india-limited.jpg',
            about: 'Meera Associates is a trusted broker and dealer of Axles India Limited Unlisted Shares. Official Scrip #94 in the Official Directory with ISIN INE701C01011. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE701C01011', 'Official Scrip: #94', 'Sector: Manufacturing'],
            overview: 'Institutional allocation and private equity facilitation for Axles India Limited, operating in the Drive Axle Housings & Automotive Components sector. All trades subject to confirmation.'
        },
        {
            id: 'prisma-global',
            seqNo: 95,
            name: 'Prisma Global Limited (Prisma AI)',
            shortName: 'Prisma AI',
            isin: 'INE0B2O01014',
            category: 'Technology',
            industry: 'Computer Vision AI & Video Analytics',
            logo: 'assets/images/company-logos/prisma-global-limited-prisma-ai.jpg',
            about: 'Meera Associates is a trusted broker and dealer of Prisma Global Limited (Prisma AI) Unlisted Shares. Official Scrip #95 in the Official Directory with ISIN INE0B2O01014. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE0B2O01014', 'Official Scrip: #95', 'Sector: Technology'],
            overview: 'Institutional allocation and private equity facilitation for Prisma Global Limited (Prisma AI), operating in the Computer Vision AI & Video Analytics sector. All trades subject to confirmation.'
        },
        {
            id: 'veeda-clinical',
            seqNo: 96,
            name: 'Veeda Clinical Research Limited',
            shortName: 'Veeda Clinical',
            isin: 'INE01HQ01026',
            category: 'Healthcare',
            industry: 'Clinical CRO & Bioanalytical Trials',
            logo: 'assets/images/company-logos/veeda-clinical-research-limited.jpg',
            about: 'Meera Associates is a trusted broker and dealer of Veeda Clinical Research Limited Unlisted Shares. Official Scrip #96 in the Official Directory with ISIN INE01HQ01026. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE01HQ01026', 'Official Scrip: #96', 'Sector: Healthcare'],
            overview: 'Institutional allocation and private equity facilitation for Veeda Clinical Research Limited, operating in the Clinical CRO & Bioanalytical Trials sector. All trades subject to confirmation.'
        },
        {
            id: 'india-exposition',
            seqNo: 97,
            name: 'India Exposition Mart (IEML)',
            shortName: 'India Expo Mart',
            isin: 'INE01JH01021',
            category: 'Infrastructure',
            industry: 'MICE, International Trade Fair Infrastructure',
            logo: 'assets/images/company-logos/india-exposition-mart-ieml.jpg',
            about: 'Meera Associates is a trusted broker and dealer of India Exposition Mart (IEML) Unlisted Shares. Official Scrip #97 in the Official Directory with ISIN INE01JH01021. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE01JH01021', 'Official Scrip: #97', 'Sector: Infrastructure'],
            overview: 'Institutional allocation and private equity facilitation for India Exposition Mart (IEML), operating in the MICE, International Trade Fair Infrastructure sector. All trades subject to confirmation.'
        },
        {
            id: 'ikf-finance',
            seqNo: 98,
            name: 'IKF Finance Ltd',
            shortName: 'IKF Finance',
            isin: 'INE859C01033',
            category: 'Financial Services',
            industry: 'Commercial Vehicle Finance & MSME Loans',
            logo: 'assets/images/company-logos/ikf-finance-ltd.jpg',
            about: 'Meera Associates is a trusted broker and dealer of IKF Finance Ltd Unlisted Shares. Official Scrip #98 in the Official Directory with ISIN INE859C01033. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE859C01033', 'Official Scrip: #98', 'Sector: Financial Services'],
            overview: 'Institutional allocation and private equity facilitation for IKF Finance Ltd, operating in the Commercial Vehicle Finance & MSME Loans sector. All trades subject to confirmation.'
        },
        {
            id: 'ncl-holdings',
            seqNo: 99,
            name: 'NCL Holdings (A&S) Limited',
            shortName: 'NCL Holdings',
            isin: 'INE06DT01010',
            category: 'Infrastructure',
            industry: 'Investment Holding & Real Estate',
            logo: 'assets/images/company-logos/ncl-holdings-a-and-s-limited.jpg',
            about: 'Meera Associates is a trusted broker and dealer of NCL Holdings (A&S) Limited Unlisted Shares. Official Scrip #99 in the Official Directory with ISIN INE06DT01010. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE06DT01010', 'Official Scrip: #99', 'Sector: Infrastructure'],
            overview: 'Institutional allocation and private equity facilitation for NCL Holdings (A&S) Limited, operating in the Investment Holding & Real Estate sector. All trades subject to confirmation.'
        },
        {
            id: 'gfcl-ev',
            seqNo: 100,
            name: 'GFCL EV Products Limited',
            shortName: 'GFCL EV',
            isin: 'INE0KA501014',
            category: 'Energy',
            industry: 'EV Battery Materials & Fluoropolymers',
            logo: 'assets/images/company-logos/gfcl-ev-products-limited.jpg',
            about: 'Meera Associates is a trusted broker and dealer of GFCL EV Products Limited Unlisted Shares. Official Scrip #100 in the Official Directory with ISIN INE0KA501014. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE0KA501014', 'Official Scrip: #100', 'Sector: Energy'],
            overview: 'Leading Indian manufacturer of battery chemicals and advanced fluoropolymer materials for Lithium-ion batteries. Wholly owned subsidiary of Gujarat Fluorochemicals Limited (GFL) backed by a US$50 Million strategic investment from the International Finance Corporation (IFC).'
        },
        {
            id: 'manipal-housing',
            seqNo: 101,
            name: 'Manipal Housing Finance Syndicate Limited',
            shortName: 'Manipal Housing',
            isin: 'INE03Y801013',
            category: 'Financial Services',
            industry: 'Affordable Housing Mortgages & Term Loans',
            logo: 'assets/images/company-logos/manipal-housing-finance-syndicate-limited.jpg',
            about: 'Meera Associates is a trusted broker and dealer of Manipal Housing Finance Syndicate Limited Unlisted Shares. Official Scrip #101 in the Official Directory with ISIN INE03Y801013. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE03Y801013', 'Official Scrip: #101', 'Sector: Financial Services'],
            overview: 'Institutional allocation and private equity facilitation for Manipal Housing Finance Syndicate Limited, operating in the Affordable Housing Mortgages & Term Loans sector. All trades subject to confirmation.'
        },
        {
            id: '63sats',
            seqNo: 102,
            name: '63SATS Cybertech Limited',
            shortName: '63SATS',
            isin: 'INE1JOJ01011',
            category: 'Technology',
            industry: 'Enterprise Cybersecurity & Threat Defense',
            logo: 'assets/images/company-logos/63sats-cybertech-limited.jpg',
            about: 'Meera Associates is a trusted broker and dealer of 63SATS Cybertech Limited Unlisted Shares. Official Scrip #102 in the Official Directory with ISIN INE1JOJ01011. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE1JOJ01011', 'Official Scrip: #102', 'Sector: Technology'],
            overview: 'Institutional allocation and private equity facilitation for 63SATS Cybertech Limited, operating in the Enterprise Cybersecurity & Threat Defense sector. All trades subject to confirmation.'
        },
        {
            id: 'berar-finance',
            seqNo: 103,
            name: 'Berar Finance Limited',
            shortName: 'Berar Finance',
            isin: 'INE998Y01017',
            category: 'Financial Services',
            industry: 'Two-Wheeler Loans & Regional NBFC',
            logo: 'assets/images/company-logos/berar-finance-limited.jpg',
            about: 'Meera Associates is a trusted broker and dealer of Berar Finance Limited Unlisted Shares. Official Scrip #103 in the Official Directory with ISIN INE998Y01017. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE998Y01017', 'Official Scrip: #103', 'Sector: Financial Services'],
            overview: 'Institutional allocation and private equity facilitation for Berar Finance Limited, operating in the Two-Wheeler Loans & Regional NBFC sector. All trades subject to confirmation.'
        },
        {
            id: 'madhur-iron',
            seqNo: 104,
            name: 'Madhur Iron & Steel India Limited',
            shortName: 'Madhur Iron & Steel',
            isin: 'INE0TO301014',
            category: 'Manufacturing',
            industry: 'Structural Steel Manufacturing & Trading',
            logo: 'assets/images/company-logos/madhur-iron-and-steel-india-limited.jpg',
            about: 'Meera Associates is a trusted broker and dealer of Madhur Iron & Steel India Limited Unlisted Shares. Official Scrip #104 in the Official Directory with ISIN INE0TO301014. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE0TO301014', 'Official Scrip: #104', 'Sector: Manufacturing'],
            overview: 'Institutional allocation and private equity facilitation for Madhur Iron & Steel India Limited, operating in the Structural Steel Manufacturing & Trading sector. All trades subject to confirmation.'
        },
        {
            id: 'rkb-global',
            seqNo: 105,
            name: 'RKB Global Limited',
            shortName: 'RKB Global',
            isin: 'INE028W01017',
            category: 'Manufacturing',
            industry: 'Steel Trading, PEB Fabrication & Industrial Metals',
            logo: 'assets/images/company-logos/rkb-global-limited.jpg',
            about: 'Meera Associates is a trusted broker and dealer of RKB Global Limited Unlisted Shares. Official Scrip #105 in the Official Directory with ISIN INE028W01017. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE028W01017', 'Official Scrip: #105', 'Sector: Manufacturing'],
            overview: 'Institutional allocation and private equity facilitation for RKB Global Limited, operating in the Steel Trading, PEB Fabrication & Industrial Metals sector. All trades subject to confirmation.'
        },
        {
            id: 'prabhudas-lilladher',
            seqNo: 106,
            name: 'Prabhudas Lilladher Advisory Services Ltd (PL Capital)',
            shortName: 'PL Capital',
            isin: 'INE894K01025',
            category: 'Financial Services',
            industry: 'Institutional Equities, Wealth Management & PMS/AIF',
            logo: 'assets/images/company-logos/prabhudas-lilladher-advisory-services-ltd-pl-capital.jpg',
            about: 'Meera Associates is a trusted broker and dealer of Prabhudas Lilladher Advisory Services Ltd (PL Capital) Unlisted Shares. Official Scrip #106 in the Official Directory with ISIN INE894K01025. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE894K01025', 'Official Scrip: #106', 'Sector: Financial Services'],
            overview: 'Institutional allocation and private equity facilitation for Prabhudas Lilladher Advisory Services Ltd (PL Capital), operating in the Institutional Equities, Wealth Management & PMS/AIF sector. All trades subject to confirmation.'
        },
        {
            id: 'inox-neo',
            seqNo: 107,
            name: 'Inox Neo Energies Limited',
            shortName: 'Inox Neo Energies',
            isin: 'INE1G8T01014',
            category: 'Energy',
            industry: 'Renewable Energy IPP, Wind & Solar Hybrid',
            logo: 'assets/images/company-logos/inox-neo-energies-limited.jpg',
            about: 'Meera Associates is a trusted broker and dealer of Inox Neo Energies Limited Unlisted Shares. Official Scrip #107 in the Official Directory with ISIN INE1G8T01014. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE1G8T01014', 'Official Scrip: #107', 'Sector: Energy'],
            overview: 'Institutional allocation and private equity facilitation for Inox Neo Energies Limited, operating in the Renewable Energy IPP, Wind & Solar Hybrid sector. All trades subject to confirmation.'
        },
        {
            id: 'goldi-solar',
            seqNo: 108,
            name: 'Goldi Solar Limited',
            shortName: 'Goldi Solar',
            isin: 'INE191G01027',
            category: 'Energy',
            industry: 'Solar PV Module Manufacturing & Renewable EPC',
            logo: 'assets/images/company-logos/goldi-solar-limited.jpg',
            about: 'Meera Associates is a trusted broker and dealer of Goldi Solar Limited Unlisted Shares. Official Scrip #108 in the Official Directory with ISIN INE191G01027. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE191G01027', 'Official Scrip: #108', 'Sector: Energy'],
            overview: 'Institutional allocation and private equity facilitation for Goldi Solar Limited, operating in the Solar PV Module Manufacturing & Renewable EPC sector. All trades subject to confirmation.'
        },
        {
            id: 'sk-finance',
            seqNo: 109,
            name: 'SK Finance Limited',
            shortName: 'SK Finance',
            isin: 'INE124N01039',
            category: 'Financial Services',
            industry: 'Vehicle Financing & Secured MSME Lending',
            logo: 'assets/images/company-logos/sk-finance-limited.jpg',
            about: 'Meera Associates is a trusted broker and dealer of SK Finance Limited Unlisted Shares. Official Scrip #109 in the Official Directory with ISIN INE124N01039. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE124N01039', 'Official Scrip: #109', 'Sector: Financial Services'],
            overview: 'Institutional allocation and private equity facilitation for SK Finance Limited, operating in the Vehicle Financing & Secured MSME Lending sector. All trades subject to confirmation.'
        },
        {
            id: 'inox-air-products',
            seqNo: 110,
            name: 'Inox Air Products Limited',
            shortName: 'Inox Air Products',
            isin: 'INE321A01020',
            category: 'Manufacturing',
            industry: 'Industrial & Medical Gas Manufacturing',
            logo: 'assets/images/company-logos/inox-air-products-limited.jpg',
            about: 'Meera Associates is a trusted broker and dealer of Inox Air Products Limited Unlisted Shares. Official Scrip #110 in the Official Directory with ISIN INE321A01020. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE321A01020', 'Official Scrip: #110', 'Sector: Manufacturing'],
            overview: 'Institutional allocation and private equity facilitation for Inox Air Products Limited, operating in the Industrial & Medical Gas Manufacturing sector. All trades subject to confirmation.'
        },
        {
            id: 'jsr-dynamics',
            seqNo: 111,
            name: 'JSR Dynamics Limited',
            shortName: 'JSR Dynamics',
            isin: 'INE0JFD01014',
            category: 'Manufacturing',
            industry: 'Indigenous Guided Missiles & Defense Systems',
            logo: 'assets/images/company-logos/jsr-dynamics-limited.jpg',
            about: 'Meera Associates is a trusted broker and dealer of JSR Dynamics Limited Unlisted Shares. Official Scrip #111 in the Official Directory with ISIN INE0JFD01014. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE0JFD01014', 'Official Scrip: #111', 'Sector: Manufacturing'],
            overview: 'Institutional allocation and private equity facilitation for JSR Dynamics Limited, operating in the Indigenous Guided Missiles & Defense Systems sector. All trades subject to confirmation.'
        },
        {
            id: 'hindon-mercantile',
            seqNo: 112,
            name: 'Hindon Mercantile Limited',
            shortName: 'HML',
            isin: 'INE08GI01012',
            category: 'Financial Services',
            industry: 'Commercial Loans & Structured Credit',
            logo: 'assets/images/company-logos/hindon-mercantile-limited.jpg',
            about: 'Meera Associates is a trusted broker and dealer of Hindon Mercantile Limited Unlisted Shares. Official Scrip #112 in the Official Directory with ISIN INE08GI01012. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE08GI01012', 'Official Scrip: #112', 'Sector: Financial Services'],
            overview: 'Institutional allocation and private equity facilitation for Hindon Mercantile Limited, operating in the Commercial Loans & Structured Credit sector. All trades subject to confirmation.'
        },
        {
            id: 'insolare',
            seqNo: 113,
            name: 'InSolare Energy Limited',
            shortName: 'InSolare',
            isin: 'INE0TSJ01021',
            category: 'Energy',
            industry: 'Utility Solar Plants & Renewable EPC',
            logo: 'assets/images/company-logos/insolare-energy-limited.jpg',
            about: 'Meera Associates is a trusted broker and dealer of InSolare Energy Limited Unlisted Shares. Official Scrip #113 in the Official Directory with ISIN INE0TSJ01021. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE0TSJ01021', 'Official Scrip: #113', 'Sector: Energy'],
            overview: 'Institutional allocation and private equity facilitation for InSolare Energy Limited, operating in the Utility Solar Plants & Renewable EPC sector. All trades subject to confirmation.'
        },
        {
            id: 'garuda-aerospace',
            seqNo: 114,
            name: 'Garuda Aerospace Limited',
            shortName: 'Garuda Aerospace',
            isin: 'INE0REL01021',
            category: 'Technology',
            industry: 'Agricultural Drones & Defense UAVs',
            logo: 'assets/images/company-logos/garuda-aerospace-limited.jpg',
            about: 'Meera Associates is a trusted broker and dealer of Garuda Aerospace Limited Unlisted Shares. Official Scrip #114 in the Official Directory with ISIN INE0REL01021. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE0REL01021', 'Official Scrip: #114', 'Sector: Technology'],
            overview: 'Institutional allocation and private equity facilitation for Garuda Aerospace Limited, operating in the Agricultural Drones & Defense UAVs sector. All trades subject to confirmation.'
        },
        {
            id: 's3v-vascular',
            seqNo: 115,
            name: 'S3V Vascular Technologies Limited',
            shortName: 'S3V Vascular',
            isin: 'INE0HGT01012',
            category: 'Healthcare',
            industry: 'Interventional Medical Devices',
            logo: 'assets/images/company-logos/s3v-vascular-technologies-limited.jpg',
            about: 'Meera Associates is a trusted broker and dealer of S3V Vascular Technologies Limited Unlisted Shares. Official Scrip #115 in the Official Directory with ISIN INE0HGT01012. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE0HGT01012', 'Official Scrip: #115', 'Sector: Healthcare'],
            overview: 'Institutional allocation and private equity facilitation for S3V Vascular Technologies Limited, operating in the Interventional Medical Devices sector. All trades subject to confirmation.'
        },
        {
            id: 'mtandt-rentals',
            seqNo: 116,
            name: 'Mtandt Rentals Ltd',
            shortName: 'Mtandt Rentals',
            isin: 'INE0BC201010',
            category: 'Infrastructure',
            industry: 'Aerial Work Platforms & Equipment Rentals',
            logo: 'assets/images/company-logos/mtandt-rentals-ltd.jpg',
            about: 'Meera Associates is a trusted broker and dealer of Mtandt Rentals Ltd Unlisted Shares. Official Scrip #116 in the Official Directory with ISIN INE0BC201010. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE0BC201010', 'Official Scrip: #116', 'Sector: Infrastructure'],
            overview: 'Institutional allocation and private equity facilitation for Mtandt Rentals Ltd, operating in the Aerial Work Platforms & Equipment Rentals sector. All trades subject to confirmation.'
        },
        {
            id: 'indusind-general',
            seqNo: 117,
            name: 'IndusInd General Insurance Company Ltd',
            shortName: 'IndusInd General Insurance',
            isin: 'INE124D01014',
            category: 'Financial Services',
            industry: 'General Insurance Services',
            logo: 'assets/images/company-logos/indusind-general-insurance-company-ltd.jpg',
            about: 'Meera Associates is a trusted broker and dealer of IndusInd General Insurance Company Ltd Unlisted Shares. Official Scrip #117 in the Official Directory with ISIN INE124D01014. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE124D01014', 'Official Scrip: #117', 'Sector: Financial Services'],
            overview: 'Institutional allocation and private equity facilitation for IndusInd General Insurance Company Ltd, operating in the General Insurance Services sector. All trades subject to confirmation.'
        },
        {
            id: 'shaya-polymers',
            seqNo: 118,
            name: 'Shaya Polymers Ltd',
            shortName: 'Shaya Polymers',
            isin: 'INE0QHS01013',
            category: 'Manufacturing',
            industry: 'Polyurethane & Polymer Manufacturing',
            logo: 'assets/images/company-logos/shaya-polymers-ltd.jpg',
            about: 'Meera Associates is a trusted broker and dealer of Shaya Polymers Ltd Unlisted Shares. Official Scrip #118 in the Official Directory with ISIN INE0QHS01013. Trades facilitated via compliant off-market depository transfer.',
            highlights: ['ISIN: INE0QHS01013', 'Official Scrip: #118', 'Sector: Manufacturing'],
            overview: 'Institutional allocation and private equity facilitation for Shaya Polymers Ltd, operating in the Polyurethane & Polymer Manufacturing sector. All trades subject to confirmation.'
        }
    ];

    // Extended Unlisted Scrips Table Directory (deduplicated; excluded from blocks below)
    const rawTableScripsData = [
        { isin: 'INE130H01012', name: 'AB CORP LIMITED' },
        { isin: 'INE578E01019', name: 'APL METALS LIMITED' },
        { isin: 'INE907C01022', name: 'AUCKLAND INTERNATIONAL LTD' },
        { isin: 'INE944K01010', name: 'A V THOMAS AND COMPANY LTD' },
        { isin: 'INE229F01024', name: "BAGGRY'S INDIA LTD" },
        { isin: 'INE053B01019', name: 'BOSCH CHACHIES SYSTEMS INDIA LTD.' },
        { isin: 'INE227E01013', name: 'CAMAC COMMERCIAL COMPANY LIMITED' },
        { isin: 'INE229E01019', name: 'COSTAL ROADWAYS LTD' },
        { isin: 'INE200F01017', name: 'DALMIA REFRACTORIES LIMITED' },
        { isin: 'INE00H901015', name: 'DEYS MEDICAL STORES (MFG) LTD' },
        { isin: 'INE927X01018', name: 'ELCID INVESTMENTS LIMITED' },
        { isin: 'INE267F01024', name: 'ENGLISH INDIAN CLAYS LIMITED' },
        { isin: 'INE684E01015', name: 'EASTERN INVESTMENTS LIMITED' },
        { isin: 'INE527A01014', name: 'GKN DRIVELINE (INDIA) LIMITED' },
        { isin: 'INE678L01012', name: 'INDIAN COMMODITY EXCHANGE LTD.' },
        { isin: 'INE361G01015', name: 'J. K. INVESTO TRADE (INDIA) LIMITED' },
        { isin: 'INE493C01015', name: 'KUSUM INDUSTRIAL GASES LTD' },
        { isin: 'INE087D01013', name: 'MAHARAJA SHREE UMAID MILLS LIMITED' },
        { isin: 'INE0QWL01025', name: 'AITMC VENTURES LTD' },
        { isin: 'INE111G01014', name: 'JARDINE HENDERSON LIMITED' },
        { isin: 'INE353T01015', name: 'JOHN OAKEY & MOHAN LTD.' },
        { isin: 'INE0V2L01016', name: 'QUALITY ENVIRO ENGINEERS LIMITED' },
        { isin: 'INE0NLL01017', name: 'GYNOFEM HEALTHCARE AND PHARMACEUTICALS LIMITED' },
        { isin: 'INE0RYY01014', name: 'APOLLO FASHION INTERNATIONAL LIMITED' },
        { isin: 'INE075T01014', name: 'FLIPKART INDIA PRIVATE LIMITED' },
        { isin: 'INE0MDG01016', name: 'BLSX LIMITED' },
        { isin: 'INE06NN01012', name: 'DOWN TOWN HOSPITAL LIMITED' },
        { isin: 'INE404T01016', name: 'CREMICA FOOD INDUSTRIES LIMITED' },
        { isin: 'INE1VD201014', name: 'GAMMA ROTORS LIMITED' },
        { isin: 'INE0E4L01013', name: 'JAI MATA ENGINEERING LIMITED' },
        { isin: 'INE0JY501027', name: 'JAINAM BROKING LIMITED' },
        { isin: 'INE06DH01023', name: 'OFB TECH LIMITED' },
        { isin: 'INE0SE901014', name: 'INFOBAY AI LIMITED' },
        { isin: 'INE13V701016', name: 'COSMIC PV POWER LIMITED' },
        { isin: 'INE0HAD01019', name: 'EVERGREEN RECYCLEKARO (INDIA) LIMITED' },
        { isin: 'INE1GFM01019', name: 'EIFFIL WATER INFRA LTD' },
        { isin: 'INE495Y01014', name: 'PROYUGA ADVANCED TECH LTD' },
        { isin: 'INE0ZD001015', name: 'MACHINT SOLUTIONS LTD' },
        { isin: 'INE0K3N01021', name: 'ECOSURE PULPMOLDING TECH LTD' },
        { isin: 'INE0L7001038', name: 'ABSOLUTE PROJECTS INDIA LTD' },
        { isin: 'INE254X01017', name: 'EAST INDIA PHARMACEUTICAL WORKS LTD' },
        { isin: 'INE0PC101016', name: 'IMPERATIVE BUSINESS VENTURES LTD' },
        { isin: 'INE0U3P01016', name: 'BOOTES IMPEX TECH LTD' },
        { isin: 'INE03NO01017', name: 'MAYASHEEL RETAIL INDIA LIMITED' },
        { isin: 'INE215A01016', name: 'MERIND LIMITED' },
        { isin: 'INE976101016', name: 'NIDEC INDIA PRECISION TOOLS LTD..' },
        { isin: 'INE361N01011', name: 'PARRY AGRO' },
        { isin: 'INE057F01011', name: 'PNB FINANCE & INDUSTRIES LIMITED' },
        { isin: 'INE101F01017', name: 'PREMIER CRYOGENICS LTD' },
        { isin: 'INE08J501021', name: 'PAYMATE INDIA LIMITED' },
        { isin: 'INE308U01017', name: 'INKEL LIMITED' },
        { isin: 'INE01LF01013', name: 'ROOTS MULTICLEAN LIMITED' },
        { isin: 'INE826F01019', name: 'RYDAK SYNDICATE LIMITED' },
        { isin: 'INE038G01019', name: 'SAB MILLER INDIA LIMITED' },
        { isin: 'INE467K01012', name: 'SEA LORD CONTAINERS LIMITED' },
        { isin: 'INE569E01018', name: 'SICOM LIMITED' },
        { isin: 'INE528I01015', name: 'SPRAY ENGINEERING DEVICES LIMITED' },
        { isin: 'INE786V01012', name: 'S.M.I.L.E. MICROFINANCE LIMITED' },
        { isin: 'INE420F01011', name: 'T.STANES AND COMPANY LIMITED' },
        { isin: 'INE162M01015', name: 'CREDO ADVANCED CHEMICALS LTD' },
        { isin: 'INE0T0H01020', name: 'DELTA GALAXY ENGINEERING-SER-LTD' },
        { isin: 'INE00FO01027', name: 'VANAZ ENGINEERS LTD' },
        { isin: 'INE946D01010', name: 'THE HINDUSTAN TIMES LIMITED' },
        { isin: 'INE510I01013', name: 'THE CALCUTTA STOCK EXCHANGE LIMITED' },
        { isin: 'INE0U5I01016', name: 'SOLAR91 CLEANTECH LIMITED' },
        { isin: 'INE0JS401010', name: 'TICKER LIMITED' },
        { isin: 'INE0SRQ01020', name: 'YOGIJI DIGI LIMITED' },
        { isin: 'INE0G1R01014', name: 'SHRENI SHARES LIMITED' },
        { isin: 'INE1LPG01028', name: 'RENFRA ENERGY INDIA LIMITED' },
        { isin: 'INE142401012', name: 'HIMALAYAN HELI SERVICES LIMITED' },
        { isin: 'INE404C01012', name: 'AMOL MINECHEM LIMITED' },
        { isin: 'INE0H2L01014', name: 'CORE ENERGY SYSTEMS LIMITED' },
        { isin: 'INE0H1U01025', name: 'SUN DROPS ENERGIA LIMITED' },
        { isin: 'INE1BEQ01014', name: 'MAVERICK SIMULATION SOLUTIONS LIMITED' },
        { isin: 'INE0OUB01017', name: 'VIVRITI NEXT LIMITED' },
        { isin: 'INE0VL901028', name: 'SOLEOS ENERGY LTD' },
        { isin: 'INE1G0001017', name: 'AIRLIFE GASES LTD' },
        { isin: 'INE1NDM01010', name: 'HVR SOLAR LTD' },
        { isin: 'INE0T9101011', name: 'ADIANCE TECHNOLOGIES LTD' },
        { isin: 'INE0VWW01014', name: 'INVADE AGRO LIMITED' },
        { isin: 'INE2OKH01011', name: 'INVADE MILLS LIMITED' }
    ];

    // Deduplicate table scrips by ISIN and exclude any matching company from the blocks grid
    const tableIsinSet = new Set();
    const tableScripsData = [];
    rawTableScripsData.forEach(item => {
        const normIsin = (item.isin || '').trim().toUpperCase();
        if (normIsin && !tableIsinSet.has(normIsin)) {
            tableIsinSet.add(normIsin);
            tableScripsData.push({ isin: normIsin, name: item.name.trim() });
        }
    });

    const blockCompaniesData = companiesData.filter(comp => {
        const normIsin = (comp.isin || '').trim().toUpperCase();
        return !tableIsinSet.has(normIsin);
    });
    // DOM Elements
    const gridContainer = document.getElementById('company-grid');
    const tableWrap = document.getElementById('unlisted-scrips-table-wrap');
    const tableSearchInput = document.getElementById('table-search-input');
    const tableCounterDisplay = document.getElementById('table-counter');
    const tableNoResultsMsg = document.getElementById('table-no-results-msg');
    const searchInput = document.getElementById('company-search-input');
    const filterButtons = document.querySelectorAll('.filter-pill');
    const sortSelect = document.getElementById('company-sort-select');
    const counterDisplay = document.getElementById('company-counter');
    const noResultsMsg = document.getElementById('no-results-msg');

    // Modals
    const detailModal = document.getElementById('company-detail-modal');
    const detailModalClose = document.getElementById('detail-modal-close');
    const enquiryModal = document.getElementById('unlisted-enquiry-modal');
    const enquiryModalClose = document.getElementById('enquiry-modal-close');
    const enquiryForm = document.getElementById('unlisted-enquiry-form');
    const enquiryCompanyInput = document.getElementById('enquiry-company-name');
    const enquirySuccessMsg = document.getElementById('enquiry-success-message');
    const heroEnquireBtn = document.getElementById('hero-enquire-btn');
    const bannerEnquireBtn = document.getElementById('banner-enquire-btn');

    // State Variables
    let currentCategory = 'all';
    let currentSearchQuery = '';
    let currentSortOrder = 'default'; // Preserves exact official Price List sequence (#1 to #99)
    let tableSearchQuery = '';

    // Render Function
    function renderCompanies() {
        if (!gridContainer) return;

        // 1. Filter by Category (excluding scrips already displayed in the table below)
        let filtered = blockCompaniesData.filter(comp => {
            if (currentCategory === 'all') return true;
            return comp.category.toLowerCase() === currentCategory.toLowerCase();
        });

        // 2. Filter by Search Query
        if (currentSearchQuery.trim()) {
            const query = currentSearchQuery.toLowerCase().trim();
            filtered = filtered.filter(comp => {
                return comp.name.toLowerCase().includes(query) ||
                       comp.shortName.toLowerCase().includes(query) ||
                       comp.isin.toLowerCase().includes(query) ||
                       comp.industry.toLowerCase().includes(query) ||
                       comp.category.toLowerCase().includes(query) ||
                       String(comp.seqNo).includes(query);
            });
        }

        // 3. Sort
        filtered.sort((a, b) => {
            if (currentSortOrder === 'default') {
                return a.seqNo - b.seqNo; // Exact 1 to 99 sequence from Official Directory
            } else if (currentSortOrder === 'az') {
                return a.name.toLowerCase().localeCompare(b.name.toLowerCase());
            } else if (currentSortOrder === 'za') {
                return b.name.toLowerCase().localeCompare(a.name.toLowerCase());
            }
            return a.seqNo - b.seqNo;
        });

        // Update Counter
        if (counterDisplay) {
            counterDisplay.textContent = `Showing ${filtered.length} of ${blockCompaniesData.length} Companies`;
        }

        // Empty State
        if (filtered.length === 0) {
            gridContainer.innerHTML = '';
            if (noResultsMsg) noResultsMsg.style.display = 'block';
            return;
        } else {
            if (noResultsMsg) noResultsMsg.style.display = 'none';
        }

        // Render Cards
        gridContainer.innerHTML = filtered.map(comp => `
            <div class="company-card" data-id="${comp.id}">
                <div class="card-logo-container">
                    ${window.CompanyLogo ? window.CompanyLogo.renderHtml({ isin: comp.isin, id: comp.id, name: comp.name, variant: 'card', alt: comp.name + ' Official Logo' }) : `<img src="${comp.logo}" alt="${comp.name} Official Logo" class="company-logo-img company-logo-img--card" loading="lazy" decoding="async">`}
                </div>
                <div class="card-body">
                    <h3 class="company-card-name" title="${comp.name}">${comp.name}</h3>
                    <div class="card-meta-row">
                        <span class="card-isin-pill" title="ISIN Code"><span class="meta-label">ISIN:</span> ${comp.isin}</span>
                    </div>
                </div>
                <div class="card-actions">
                    <button type="button" class="btn-card-details" data-id="${comp.id}">VIEW DETAILS</button>
                </div>
            </div>
        `).join('');

        // Attach listeners
        attachCardListeners();
    }

    // Dedicated Script Profile Pages Mapping
    const companyScriptPages = {
        'greenzo': 'scripts/greenzoenergy/greenzoenergy.html',
        'incred-capital': 'scripts/incredcapital/incredcapital.html',
        'sterlite-electric': 'scripts/sterlitepower/sterlitepower.html',
        'pxil': 'scripts/pxil/pxil.html',
        'ncdex': 'scripts/ncdex/ncdex.html',
        'pharmed': 'scripts/pharmed/pharmed.html',
        'goa-shipyard': 'scripts/goashipyard/goashipyard.html',
        'rite-water': 'scripts/ritewater/ritewater.html',
        'anugraha': 'scripts/anugrahavalve/anugrahavalve.html',
        'gfcl-ev': 'scripts/gfclev/gfclev.html',
        'gfclev': 'scripts/gfclev/gfclev.html',
        'gfcl': 'scripts/gfclev/gfclev.html',
        'soleos': 'scripts/soleos/soleos.html',
        'soleos-energy': 'scripts/soleos/soleos.html',
        'proyuga': 'scripts/proyuga/proyuga.html',
        'proyug': 'scripts/proyuga/proyuga.html',
        'proyuga-advanced-tech': 'scripts/proyuga/proyuga.html',
        'eiffil-water': 'scripts/eiffilwater/eiffilwater.html',
        'eiffilwater': 'scripts/eiffilwater/eiffilwater.html',
        'insolare': 'scripts/insolare/insolare.html',
        'garuda-aerospace': 'scripts/garudaaerospace/garudaaerospace.html',
        'garuda': 'scripts/garudaaerospace/garudaaerospace.html',
        'hindon-mercantile': 'scripts/hindonmercantile/hindonmercantile.html',
        'hindon': 'scripts/hindonmercantile/hindonmercantile.html',
        'vivriti-next': 'scripts/vivritinext/vivritinext.html',
        'vivriti': 'scripts/vivritinext/vivritinext.html',
        'maverick': 'scripts/mavericksimulation/mavericksimulation.html',
        'maverick-simulation': 'scripts/mavericksimulation/mavericksimulation.html',
        'recyclekaro': 'scripts/recyclekaro/recyclekaro.html',
        'evergreen-recyclekaro': 'scripts/recyclekaro/recyclekaro.html',
        'cosmic-pv': 'scripts/cosmicpv/cosmicpv.html',
        'cosmicpv': 'scripts/cosmicpv/cosmicpv.html',
        'sundrops': 'scripts/sundropsenergia/sundropsenergia.html',
        'sundrops-energia': 'scripts/sundropsenergia/sundropsenergia.html',
        'ofbusiness': 'scripts/ofbusiness/ofbusiness.html',
        'ofb': 'scripts/ofbusiness/ofbusiness.html',
        'ofb-tech': 'scripts/ofbusiness/ofbusiness.html',
        'infobay': 'scripts/infobayai/infobayai.html',
        'infobay-ai': 'scripts/infobayai/infobayai.html',
        'sk-finance': 'scripts/skfinance/skfinance.html',
        'skfinance': 'scripts/skfinance/skfinance.html',
        'jsr-dynamics': 'scripts/jsrdynamics/jsrdynamics.html',
        'jsrdynamics': 'scripts/jsrdynamics/jsrdynamics.html',
        'inox-air-products': 'scripts/inoxairproducts/inoxairproducts.html',
        'inoxairproducts': 'scripts/inoxairproducts/inoxairproducts.html',
        'goldi-solar': 'scripts/goldisolar/goldisolar.html',
        'goldisolar': 'scripts/goldisolar/goldisolar.html',
        'rkb-global': 'scripts/rkbglobal/rkbglobal.html',
        'rkbglobal': 'scripts/rkbglobal/rkbglobal.html',
        'prabhudas-lilladher': 'scripts/plindia/plindia.html',
        'pl-capital': 'scripts/plindia/plindia.html',
        'plindia': 'scripts/plindia/plindia.html',
        'inox-neo': 'scripts/inoxneo/inoxneo.html',
        'inox-leasing': 'scripts/inoxleasing/inoxleasing.html',
        'inox-leasing-finance': 'scripts/inoxleasing/inoxleasing.html',
        'inoxleasing': 'scripts/inoxleasing/inoxleasing.html',
        'ilfl': 'scripts/inoxleasing/inoxleasing.html',
        'inox-neo-energies': 'scripts/inoxneo/inoxneo.html',
        'inoxneo': 'scripts/inoxneo/inoxneo.html',
        'hpx': 'scripts/hpx/hpx.html',
        'care-health': 'scripts/carehealth/carehealth.html',
        'carehealth': 'scripts/carehealth/carehealth.html',
        'msei': 'scripts/msei/msei.html',
        'mse': 'scripts/msei/msei.html',
        'indofil': 'scripts/indofil/indofil.html',
        'sterlite-grid-5': 'scripts/sterlitegrid5/sterlitegrid5.html',
        'sterlitegrid5': 'scripts/sterlitegrid5/sterlitegrid5.html',
        'nerl': 'scripts/nerl/nerl.html',
        'national-e-repository': 'scripts/nerl/nerl.html',
        'nayara-energy': 'scripts/nayaraenergy/nayaraenergy.html',
        'nayara': 'scripts/nayaraenergy/nayaraenergy.html',
        'nayaraenergy': 'scripts/nayaraenergy/nayaraenergy.html',
        'hdfc-securities': 'scripts/hdfcsecurities/hdfcsecurities.html',
        'hdfcsecurities': 'scripts/hdfcsecurities/hdfcsecurities.html',
        'hdfcsec': 'scripts/hdfcsecurities/hdfcsecurities.html',
        'motilal-oswal-hf': 'scripts/motilaloswalhf/motilaloswalhf.html',
        'motilal-oswal-home-finance': 'scripts/motilaloswalhf/motilaloswalhf.html',
        'motilaloswalhf': 'scripts/motilaloswalhf/motilaloswalhf.html',
        'mohf': 'scripts/motilaloswalhf/motilaloswalhf.html',
        'ppfas': 'scripts/ppfas/ppfas.html',
        'parag-parikh': 'scripts/ppfas/ppfas.html',
        'frick-india': 'scripts/frickindia/frickindia.html',
        'frick': 'scripts/frickindia/frickindia.html',
        'frickindia': 'scripts/frickindia/frickindia.html',
        'sunday-proptech': 'scripts/sundayproptech/sundayproptech.html',
        'sunday': 'scripts/sundayproptech/sundayproptech.html',
        'sundayproptech': 'scripts/sundayproptech/sundayproptech.html',
        'carrier-aircon': 'scripts/carrier/carrier.html',
        'carrier': 'scripts/carrier/carrier.html',
        'carrier-airconditioning': 'scripts/carrier/carrier.html',
        'cial': 'scripts/cial/cial.html',
        'cochin': 'scripts/cial/cial.html',
        'cochin-airport': 'scripts/cial/cial.html',
        'orbis': 'scripts/orbisfinancial/orbisfinancial.html',
        'orbis-financial': 'scripts/orbisfinancial/orbisfinancial.html',
        'orbisfinancial': 'scripts/orbisfinancial/orbisfinancial.html',
        'hero-fincorp': 'scripts/herofincorp/herofincorp.html',
        'herofincorp': 'scripts/herofincorp/herofincorp.html',
        'hero-fin-corp': 'scripts/herofincorp/herofincorp.html',
        'csk': 'scripts/csk/csk.html',
        'chennai-super-kings': 'scripts/csk/csk.html',
        'goodluck-defence': 'scripts/goodluckdefence/goodluckdefence.html',
        'goodluck': 'scripts/goodluckdefence/goodluckdefence.html',
        'goodluckdefence': 'scripts/goodluckdefence/goodluckdefence.html',
        'kineco': 'scripts/kineco/kineco.html',
        'kineco-limited': 'scripts/kineco/kineco.html',
        'kinecolimited': 'scripts/kineco/kineco.html',
        'zepto': 'scripts/zepto/zepto.html',
        'zepto-limited': 'scripts/zepto/zepto.html',
        'ask-investment': 'scripts/askinvestment/askinvestment.html',
        'askinvestment': 'scripts/askinvestment/askinvestment.html',
        'ask-investment-managers': 'scripts/askinvestment/askinvestment.html',
        'polymatech': 'scripts/polymatech/polymatech.html',
        'polymatech-electronics': 'scripts/polymatech/polymatech.html',
        'polymatech-electricals': 'scripts/polymatech/polymatech.html',
        'trl-krosaki': 'scripts/trlkrosaki/trlkrosaki.html',
        'trlkrosaki': 'scripts/trlkrosaki/trlkrosaki.html',
        'trl-krosaki-refractories': 'scripts/trlkrosaki/trlkrosaki.html',
        'mohan-meakin': 'scripts/mohanmeakin/mohanmeakin.html',
        'mohanmeakin': 'scripts/mohanmeakin/mohanmeakin.html',
        'jai-mata': 'scripts/jaimata/jaimata.html',
        'jaimata': 'scripts/jaimata/jaimata.html',
        'jmel': 'scripts/jaimata/jaimata.html',
        'jai-mata-engineering': 'scripts/jaimata/jaimata.html',
        'igx': 'scripts/igx/igx.html',
        'indian-gas-exchange': 'scripts/igx/igx.html',
        'esl-steel': 'scripts/eslsteel/eslsteel.html',
        'eslsteel': 'scripts/eslsteel/eslsteel.html',
        'esl-steel-limited': 'scripts/eslsteel/eslsteel.html',
        'electrosteel': 'scripts/eslsteel/eslsteel.html',
        'electrosteel-steels': 'scripts/eslsteel/eslsteel.html',
        'rrp-s4e': 'scripts/rrps4e/rrps4e.html',
        'rrps4e': 'scripts/rrps4e/rrps4e.html',
        'rrp-s4e-innovation': 'scripts/rrps4e/rrps4e.html',
        'apollo-green': 'scripts/apollogreen/apollogreen.html',
        'apollogreen': 'scripts/apollogreen/apollogreen.html',
        'apollo-green-energy': 'scripts/apollogreen/apollogreen.html',
        'hella-infra': 'scripts/hellainfra/hellainfra.html',
        'hellainfra': 'scripts/hellainfra/hellainfra.html',
        'infra-market': 'scripts/hellainfra/hellainfra.html',
        'hella-infra-market': 'scripts/hellainfra/hellainfra.html',
        'rapido': 'scripts/rapido/rapido.html',
        'roppen-transportation': 'scripts/rapido/rapido.html',
        'taparia-tools': 'scripts/tapariatools/tapariatools.html',
        'tapariatools': 'scripts/tapariatools/tapariatools.html',
        'taparia': 'scripts/tapariatools/tapariatools.html',
        'pharmeasy': 'scripts/apiholdings/apiholdings.html',
        'api-holdings': 'scripts/apiholdings/apiholdings.html',
        'apiholdings': 'scripts/apiholdings/apiholdings.html',
        'shaya-polymers': 'scripts/shayapolymers/shayapolymers.html',
        'shayapolymers': 'scripts/shayapolymers/shayapolymers.html',
        'shaya': 'scripts/shayapolymers/shayapolymers.html',
        'shakti-infra': 'scripts/shaktiinfra/shaktiinfra.html',
        'shaktiinfra': 'scripts/shaktiinfra/shaktiinfra.html',
        'ncl-buildtek': 'scripts/nclbuildtek/nclbuildtek.html',
        'nclbuildtek': 'scripts/nclbuildtek/nclbuildtek.html',
        'bira91': 'scripts/bira91/bira91.html',
        'merino': 'scripts/merino/merino.html',
        'mkcl': 'scripts/mkcl/mkcl.html',
        'capgemini': 'scripts/capgemini/capgemini.html',
        'midland-micro': 'scripts/midlandmicro/midlandmicro.html',
        'midlandmicro': 'scripts/midlandmicro/midlandmicro.html',
        'utkarsh-core': 'scripts/utkarshcore/utkarshcore.html',
        'utkarshcore': 'scripts/utkarshcore/utkarshcore.html',
        'indian-potash': 'scripts/indianpotash/indianpotash.html',
        'indianpotash': 'scripts/indianpotash/indianpotash.html',
        'versuni': 'scripts/versuni/versuni.html',
        'assam-carbon': 'scripts/assamcarbon/assamcarbon.html',
        'assamcarbon': 'scripts/assamcarbon/assamcarbon.html',
        'goodluck-green': 'scripts/goodluckgreen/goodluckgreen.html',
        'goodluckgreen': 'scripts/goodluckgreen/goodluckgreen.html',
        'milton-cycle': 'scripts/miltoncycle/miltoncycle.html',
        'miltoncycle': 'scripts/miltoncycle/miltoncycle.html',
        'schneider-electric': 'scripts/schneiderelectric/schneiderelectric.html',
        'schneiderelectric': 'scripts/schneiderelectric/schneiderelectric.html',
        'elofic': 'scripts/elofic/elofic.html',
        'hella-lighting': 'scripts/hellalighting/hellalighting.html',
        'hellalighting': 'scripts/hellalighting/hellalighting.html',
        'india-carbon': 'scripts/indiacarbon/indiacarbon.html',
        'indiacarbon': 'scripts/indiacarbon/indiacarbon.html',
        'philips-india': 'scripts/philipsindia/philipsindia.html',
        'philipsindia': 'scripts/philipsindia/philipsindia.html',
        'icl-fincorp': 'scripts/iclfincorp/iclfincorp.html',
        'iclfincorp': 'scripts/iclfincorp/iclfincorp.html',
        'martin-harris': 'scripts/martinharris/martinharris.html',
        'martinharris': 'scripts/martinharris/martinharris.html',
        'rrp-electronics': 'scripts/rrpelectronics/rrpelectronics.html',
        'rrpelectronics': 'scripts/rrpelectronics/rrpelectronics.html',
        'signify': 'scripts/signify/signify.html',
        'gh2-solar': 'scripts/gh2solar/gh2solar.html',
        'gh2solar': 'scripts/gh2solar/gh2solar.html',
        'san-eng': 'scripts/saneng/saneng.html',
        'saneng': 'scripts/saneng/saneng.html',
        'fino-paytech': 'scripts/finopaytech/finopaytech.html',
        'finopaytech': 'scripts/finopaytech/finopaytech.html',
        'ramaraju-mills': 'scripts/ramarajumills/ramarajumills.html',
        'ramarajumills': 'scripts/ramarajumills/ramarajumills.html',
        'roop-ultrasonix': 'scripts/roopultrasonix/roopultrasonix.html',
        'roopultrasonix': 'scripts/roopultrasonix/roopultrasonix.html',
        'sri-vishnu-shankar': 'scripts/srivishnushankar/srivishnushankar.html',
        'srivishnushankar': 'scripts/srivishnushankar/srivishnushankar.html',
        'mil-industries': 'scripts/milindustries/milindustries.html',
        'milindustries': 'scripts/milindustries/milindustries.html',
        'lava-intl': 'scripts/lavaintl/lavaintl.html',
        'lavaintl': 'scripts/lavaintl/lavaintl.html',
        'hicks-thermometers': 'scripts/hicksthermometers/hicksthermometers.html',
        'hicksthermometers': 'scripts/hicksthermometers/hicksthermometers.html',
        'cs-electric': 'scripts/cselectric/cselectric.html',
        'cselectric': 'scripts/cselectric/cselectric.html',
        'empire-spices': 'scripts/empirespices/empirespices.html',
        'empirespices': 'scripts/empirespices/empirespices.html',
        'kannur-airport': 'scripts/kannurairport/kannurairport.html',
        'kannurairport': 'scripts/kannurairport/kannurairport.html',
        'mohindra-fasteners': 'scripts/mohindrafasteners/mohindrafasteners.html',
        'mohindrafasteners': 'scripts/mohindrafasteners/mohindrafasteners.html',
        'digvijay-finlease': 'scripts/digvijayfinlease/digvijayfinlease.html',
        'digvijayfinlease': 'scripts/digvijayfinlease/digvijayfinlease.html',
        'boat': 'scripts/boat/boat.html',
        'matrix-gas': 'scripts/matrixgas/matrixgas.html',
        'matrixgas': 'scripts/matrixgas/matrixgas.html',
        'onix-renewable': 'scripts/onixrenewable/onixrenewable.html',
        'onixrenewable': 'scripts/onixrenewable/onixrenewable.html',
        'big-basket': 'scripts/bigbasket/bigbasket.html',
        'bigbasket': 'scripts/bigbasket/bigbasket.html',
        'alternicq': 'scripts/alternicq/alternicq.html',
        'ring-plus-aqua': 'scripts/ringplusaqua/ringplusaqua.html',
        'ringplusaqua': 'scripts/ringplusaqua/ringplusaqua.html',
        'bvg-india': 'scripts/bvgindia/bvgindia.html',
        'bvgindia': 'scripts/bvgindia/bvgindia.html',
        'muthoot-fincorp': 'scripts/muthootfincorp/muthootfincorp.html',
        'muthootfincorp': 'scripts/muthootfincorp/muthootfincorp.html',
        'india-gold': 'scripts/indiagold/indiagold.html',
        'indiagold': 'scripts/indiagold/indiagold.html',
        'honeywell-electrical': 'scripts/honeywellelectrical/honeywellelectrical.html',
        'honeywellelectrical': 'scripts/honeywellelectrical/honeywellelectrical.html',
        'royalcare': 'scripts/royalcare/royalcare.html',
        'furlenco': 'scripts/furlenco/furlenco.html',
        'jupiter-intl': 'scripts/jupiterintl/jupiterintl.html',
        'jupiterintl': 'scripts/jupiterintl/jupiterintl.html',
        'axles-india': 'scripts/axlesindia/axlesindia.html',
        'axlesindia': 'scripts/axlesindia/axlesindia.html',
        'prisma-global': 'scripts/prismaglobal/prismaglobal.html',
        'prismaglobal': 'scripts/prismaglobal/prismaglobal.html',
        'veeda-clinical': 'scripts/veedaclinical/veedaclinical.html',
        'veedaclinical': 'scripts/veedaclinical/veedaclinical.html',
        'india-exposition': 'scripts/indiaexposition/indiaexposition.html',
        'indiaexposition': 'scripts/indiaexposition/indiaexposition.html',
        'ikf-finance': 'scripts/ikffinance/ikffinance.html',
        'ikffinance': 'scripts/ikffinance/ikffinance.html',
        'ncl-holdings': 'scripts/nclholdings/nclholdings.html',
        'nclholdings': 'scripts/nclholdings/nclholdings.html',
        'manipal-housing': 'scripts/manipalhousing/manipalhousing.html',
        'manipalhousing': 'scripts/manipalhousing/manipalhousing.html',
        '63sats': 'scripts/63sats/63sats.html',
        'berar-finance': 'scripts/berarfinance/berarfinance.html',
        'berarfinance': 'scripts/berarfinance/berarfinance.html',
        'madhur-iron': 'scripts/madhuriron/madhuriron.html',
        'madhuriron': 'scripts/madhuriron/madhuriron.html',
        's3v-vascular': 'scripts/s3vvascular/s3vvascular.html',
        's3vvascular': 'scripts/s3vvascular/s3vvascular.html',
        'mtandt-rentals': 'scripts/mtandtrentals/mtandtrentals.html',
        'mtandtrentals': 'scripts/mtandtrentals/mtandtrentals.html',
        'indusind-general': 'scripts/indusindgeneral/indusindgeneral.html',
        'indusindgeneral': 'scripts/indusindgeneral/indusindgeneral.html'
    };

    // Map ISIN -> dedicated profile page (for both blocks and table scrips)
    const isinToScriptPage = {
        'INE0QHS01013': 'scripts/shayapolymers/shayapolymers.html',
        'INE838A01015': 'scripts/apollogreen/apollogreen.html',
        'INE06E501010': 'scripts/hellainfra/hellainfra.html',
        'INE0Q0K01019': 'scripts/rapido/rapido.html',
        'INE614R01014': 'scripts/tapariatools/tapariatools.html',
        'INE0DJ201029': 'scripts/apiholdings/apiholdings.html',
        'INE09FT01019': 'scripts/rrps4e/rrps4e.html',
        'INE481K01021': 'scripts/eslsteel/eslsteel.html',
        'INE0E4L01013': 'scripts/jaimata/jaimata.html',
        'INE06DH01023': 'scripts/ofbusiness/ofbusiness.html',
        'INE0SE901014': 'scripts/infobayai/infobayai.html',
        'INE13V701016': 'scripts/cosmicpv/cosmicpv.html',
        'INE0HAD01019': 'scripts/recyclekaro/recyclekaro.html',
        'INE1GFM01019': 'scripts/eiffilwater/eiffilwater.html',
        'INE495Y01014': 'scripts/proyuga/proyuga.html',
        'INE0H1U01025': 'scripts/sundropsenergia/sundropsenergia.html',
        'INE1BEQ01014': 'scripts/mavericksimulation/mavericksimulation.html',
        'INE0OUB01017': 'scripts/vivritinext/vivritinext.html',
        'INE0VL901028': 'scripts/soleos/soleos.html',
        'INE130H01012': 'scripts/abcorp/abcorp.html',
        'INE578E01019': 'scripts/aplmetals/aplmetals.html',
        'INE907C01022': 'scripts/aucklandinternational/aucklandinternational.html',
        'INE944K01010': 'scripts/avthomas/avthomas.html',
        'INE229F01024': 'scripts/bagrrysindia/bagrrysindia.html',
        'INE053B01019': 'scripts/boschchassissystems/boschchassissystems.html',
        'INE227E01013': 'scripts/camaccommercial/camaccommercial.html',
        'INE229E01019': 'scripts/coastalroadways/coastalroadways.html',
        'INE200F01017': 'scripts/dalmiabharatrefractories/dalmiabharatrefractories.html',
        'INE00H901015': 'scripts/deysmedical/deysmedical.html',
        'INE927X01018': 'scripts/elcidinvestments/elcidinvestments.html',
        'INE267F01024': 'scripts/englishindianclays/englishindianclays.html',
        'INE684E01015': 'scripts/easterninvestments/easterninvestments.html',
        'INE527A01014': 'scripts/gkndrivelineindia/gkndrivelineindia.html',
        'INE678L01012': 'scripts/indiancommodityexchange/indiancommodityexchange.html',
        'INE361G01015': 'scripts/jkinvestotrade/jkinvestotrade.html',
        'INE493C01015': 'scripts/kusumindustrialgases/kusumindustrialgases.html',
        'INE087D01013': 'scripts/maharajashreeumaidmills/maharajashreeumaidmills.html',
        'INE0QWL01025': 'scripts/aitmcventures/aitmcventures.html',
        'INE111G01014': 'scripts/jardinehenderson/jardinehenderson.html',
        'INE353T01015': 'scripts/johnoakeymohan/johnoakeymohan.html',
        'INE0V2L01016': 'scripts/qualityenviroengineers/qualityenviroengineers.html',
        'INE0NLL01017': 'scripts/gynofemhealthcare/gynofemhealthcare.html',
        'INE0RYY01014': 'scripts/apollofashioninternational/apollofashioninternational.html',
        'INE075T01014': 'scripts/flipkartindia/flipkartindia.html',
        'INE0MDG01016': 'scripts/blsx/blsx.html',
        'INE06NN01012': 'scripts/downtownhospital/downtownhospital.html',
        'INE404T01016': 'scripts/cremicafoodindustries/cremicafoodindustries.html',
        'INE1VD201014': 'scripts/gammarotors/gammarotors.html',
        'INE0JY501027': 'scripts/jainambroking/jainambroking.html',
        'INE0ZD001015': 'scripts/machintsolutions/machintsolutions.html',
        'INE0K3N01021': 'scripts/ecosurepulpmolding/ecosurepulpmolding.html',
        'INE0L7001038': 'scripts/absoluteprojectsindia/absoluteprojectsindia.html',
        'INE254X01017': 'scripts/eastindiapharmaceutical/eastindiapharmaceutical.html',
        'INE0PC101016': 'scripts/imperativebusinessventures/imperativebusinessventures.html',
        'INE0U3P01016': 'scripts/bootesimpextech/bootesimpextech.html',
        'INE03NO01017': 'scripts/mayasheelretailindia/mayasheelretailindia.html',
        'INE215A01016': 'scripts/merindlimited/merindlimited.html',
        'INE976101016': 'scripts/nidecindiaprecisiontools/nidecindiaprecisiontools.html',
        'INE361N01011': 'scripts/parryagroindustries/parryagroindustries.html',
        'INE057F01011': 'scripts/pnbfinanceandindustries/pnbfinanceandindustries.html',
        'INE101F01017': 'scripts/premiercryogenics/premiercryogenics.html',
        'INE08J501021': 'scripts/paymateindia/paymateindia.html',
        'INE308U01017': 'scripts/inkellimited/inkellimited.html',
        'INE01LF01013': 'scripts/rootsmulticlean/rootsmulticlean.html',
        'INE826F01019': 'scripts/rydaksyndicate/rydaksyndicate.html',
        'INE038G01019': 'scripts/sabmillerindia/sabmillerindia.html',
        'INE467K01012': 'scripts/sealordcontainers/sealordcontainers.html',
        'INE569E01018': 'scripts/sicomlimited/sicomlimited.html',
        'INE528I01015': 'scripts/sprayengineeringdevices/sprayengineeringdevices.html',
        'INE786V01012': 'scripts/smilemicrofinance/smilemicrofinance.html',
        'INE420F01011': 'scripts/tstanes/tstanes.html',
        'INE162M01015': 'scripts/credoadvancedchemicals/credoadvancedchemicals.html',
        'INE0T0H01020': 'scripts/deltagalaxyengineering/deltagalaxyengineering.html',
        'INE00FO01027': 'scripts/vanazengineers/vanazengineers.html',
        'INE946D01010': 'scripts/hindustantimes/hindustantimes.html',
        'INE510I01013': 'scripts/calcuttastockexchange/calcuttastockexchange.html',
        'INE0U5I01016': 'scripts/solar91cleantech/solar91cleantech.html',
        'INE0JS401010': 'scripts/tickerlimited/tickerlimited.html',
        'INE0SRQ01020': 'scripts/yogijidigi/yogijidigi.html',
        'INE0G1R01014': 'scripts/shrenishares/shrenishares.html',
        'INE1LPG01028': 'scripts/renfraenergy/renfraenergy.html',
        'INE142401012': 'scripts/himalayanheli/himalayanheli.html',
        'INE404C01012': 'scripts/amolminechem/amolminechem.html',
        'INE0H2L01014': 'scripts/coreenergysystems/coreenergysystems.html',
        'INE1G0001017': 'scripts/airlifegases/airlifegases.html',
        'INE1NDM01010': 'scripts/hvrsolar/hvrsolar.html',
        'INE0T9101011': 'scripts/adiancetechnologies/adiancetechnologies.html',
        'INE0VWW01014': 'scripts/invadeagro/invadeagro.html',
        'INE2OKH01011': 'scripts/invademills/invademills.html'
    };
    companiesData.forEach(comp => {
        if (companyScriptPages[comp.id] && comp.isin) {
            isinToScriptPage[comp.isin.trim().toUpperCase()] = companyScriptPages[comp.id];
        }
    });

    function escapeHtml(str) {
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    function renderTableScrips() {
        if (!tableWrap) return;

        const effectiveQuery = (tableSearchQuery || currentSearchQuery || '').trim().toLowerCase();
        const filtered = effectiveQuery
            ? tableScripsData.filter(item =>
                item.isin.toLowerCase().includes(effectiveQuery) ||
                item.name.toLowerCase().includes(effectiveQuery)
            )
            : tableScripsData;

        if (tableCounterDisplay) {
            tableCounterDisplay.textContent = `Showing ${filtered.length} of ${tableScripsData.length} Scrips`;
        }

        if (filtered.length === 0) {
            tableWrap.innerHTML = '';
            if (tableNoResultsMsg) tableNoResultsMsg.style.display = 'block';
            return;
        }
        if (tableNoResultsMsg) tableNoResultsMsg.style.display = 'none';

        const mid = Math.ceil(filtered.length / 2);
        const chunks = filtered.length > 1 ? [filtered.slice(0, mid), filtered.slice(mid)] : [filtered];

        tableWrap.innerHTML = chunks.map((chunk, chunkIdx) => {
            const startNum = chunkIdx === 0 ? 1 : mid + 1;
            const rowsHtml = chunk.map((item, idx) => {
                const sr = startNum + idx;
                const profileUrl = isinToScriptPage[item.isin];
                const safeName = escapeHtml(item.name);
                const safeIsin = escapeHtml(item.isin);
                const logoHtml = window.CompanyLogo
                    ? window.CompanyLogo.renderHtml({ isin: item.isin, name: item.name, variant: 'table', alt: item.name + ' Official Logo' })
                    : '';
                const nameCell = profileUrl
                    ? `<a href="${profileUrl}" class="table-company-link">${safeName}</a>`
                    : `<span class="table-company-name">${safeName}</span>`;
                const brandCell = logoHtml && !logoHtml.includes('company-logo-missing')
                    ? `<div class="table-company-brand"><span class="table-logo-thumb">${logoHtml}</span>${nameCell}</div>`
                    : nameCell;
                return `
                    <tr>
                        <td class="col-sr">${sr}</td>
                        <td class="col-isin"><span class="table-isin-code">${safeIsin}</span></td>
                        <td>${brandCell}</td>
                        <td class="col-action"><button type="button" class="btn-table-enquire" data-company="${safeName} (${safeIsin})">Enquire</button></td>
                    </tr>
                `;
            }).join('');

            return `
                <div class="unlisted-table-card">
                    <table class="unlisted-scrips-table" aria-label="Additional Unlisted Scrips ISIN Directory Part ${chunkIdx + 1}">
                        <thead>
                            <tr>
                                <th class="col-sr">#</th>
                                <th class="col-isin">ISIN No.</th>
                                <th>Company Name</th>
                                <th class="col-action">Action</th>
                            </tr>
                        </thead>
                        <tbody>${rowsHtml}</tbody>
                    </table>
                </div>
            `;
        }).join('');

        tableWrap.querySelectorAll('.btn-table-enquire').forEach(btn => {
            btn.addEventListener('click', () => {
                const companyLabel = btn.getAttribute('data-company');
                openEnquiryModal(companyLabel);
            });
        });

        if (typeof window.balanceDualTablePair === 'function') {
            window.balanceDualTablePair('#unlisted-scrips-table-wrap', '.unlisted-table-card', 1024);
        }
    }
    // Attach Click Handlers to Cards and Buttons
    function attachCardListeners() {
        const cards = gridContainer.querySelectorAll('.company-card');
        cards.forEach(card => {
            card.addEventListener('click', (e) => {
                if (e.target.classList.contains('btn-card-enquire')) return;
                const id = card.getAttribute('data-id');
                if (companyScriptPages[id]) {
                    window.location.href = companyScriptPages[id];
                    return;
                }
                const comp = companiesData.find(c => c.id === id);
                if (comp) openDetailModal(comp);
            });
        });

        const detailBtns = gridContainer.querySelectorAll('.btn-card-details');
        detailBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const id = btn.getAttribute('data-id');
                if (companyScriptPages[id]) {
                    window.location.href = companyScriptPages[id];
                    return;
                }
                const comp = companiesData.find(c => c.id === id);
                if (comp) openDetailModal(comp);
            });
        });

        const enquireBtns = gridContainer.querySelectorAll('.btn-card-enquire');
        enquireBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const companyName = btn.getAttribute('data-company');
                openEnquiryModal(companyName);
            });
        });
    }

    // Open Detail Modal
    function openDetailModal(comp) {
        if (!detailModal) return;

        const logoEl = document.getElementById('modal-detail-logo');
        if (logoEl) {
            logoEl.src = (window.CompanyLogo && window.CompanyLogo.getSrc({ isin: comp.isin, id: comp.id, name: comp.name })) || comp.logo;
            logoEl.alt = `${comp.name} Official Logo`;
            logoEl.onerror = () => { logoEl.src = 'assets/meera_associates_logo.png'; };
        }
        document.getElementById('modal-detail-name').textContent = `#${comp.seqNo} • ${comp.name}`;
        document.getElementById('modal-detail-industry').textContent = `${comp.industry} | ISIN: ${comp.isin}`;
        document.getElementById('modal-detail-category').textContent = comp.category;
        document.getElementById('modal-detail-about').textContent = comp.about;
        document.getElementById('modal-detail-overview').textContent = comp.overview;

        const highlightsList = document.getElementById('modal-detail-highlights');
        if (highlightsList && comp.highlights) {
            const cleanHighlights = comp.highlights.filter(h => !h.toLowerCase().includes('price') && !h.includes('₹'));
            highlightsList.innerHTML = cleanHighlights.map(h => `<li><span class="highlight-bullet">✓</span> ${h}</li>`).join('');
        }

        // Populate Company-Specific FAQs in Modal
        const faqsListEl = document.getElementById('modal-detail-faqs-list');
        if (faqsListEl) {
            const companyFaqs = [
                {
                    q: `How do I buy unlisted shares of ${comp.shortName}?`,
                    a: `Contact Meera Associates at <a href="tel:+918983388881" style="color: #0284c7; font-weight: 700;">+91 89833 88881</a>. We confirm current lot sizing and pricing, verify your KYC and Demat Client Master List (CML), and transfer the shares directly into your Demat account under ISIN <strong>${comp.isin}</strong> within 24 business hours.`
                },
                {
                    q: `Can I sell my existing ${comp.shortName} shares to Meera Associates?`,
                    a: `<strong>Yes, guaranteed same-day payout.</strong> Meera Associates buys existing ${comp.shortName} shares. Transfer the shares to our designated clearing Demat account via CDSL Easiest or NSDL, and funds are credited directly to your bank account via RTGS/NEFT on the exact same business day.`
                },
                {
                    q: `What is the official ISIN and Depository status of ${comp.shortName}?`,
                    a: `The official ISIN for ${comp.name} is <strong>${comp.isin}</strong>. The equity shares are fully dematerialized and eligible for custody across both NSDL and CDSL depositories.`
                },
                {
                    q: `Where will ${comp.shortName} shares reflect after purchase?`,
                    a: `After depository transfer, the shares appear under ISIN <strong>${comp.isin}</strong> in your existing broker Demat portfolio (Zerodha, Groww, Angel One, Upstox, HDFC, ICICI, etc.) and in your monthly NSDL/CDSL Consolidated Account Statement (CAS).`
                },
                {
                    q: `What happens if ${comp.shortName} executes an IPO?`,
                    a: `When the company files its DRHP and lists on the NSE or BSE, your pre-IPO Demat shares automatically transition into publicly traded listed shares under the designated listed ISIN, subject to SEBI's 6-month pre-IPO lock-in from commercial listing.`
                }
            ];

            faqsListEl.innerHTML = companyFaqs.map((faq, idx) => `
                <div class="modal-company-faq-item ${idx === 0 ? 'active' : ''}">
                    <button type="button" class="modal-company-faq-q" aria-expanded="${idx === 0}">
                        <span>${faq.q}</span>
                        <span class="modal-faq-arrow">▼</span>
                    </button>
                    <div class="modal-company-faq-a" style="${idx === 0 ? 'display: block;' : ''}">
                        <p style="margin: 0;">${faq.a}</p>
                    </div>
                </div>
            `).join('');

            // Attach accordion toggle to modal FAQ questions
            faqsListEl.querySelectorAll('.modal-company-faq-q').forEach(qBtn => {
                qBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    const item = qBtn.closest('.modal-company-faq-item');
                    const ans = item.querySelector('.modal-company-faq-a');
                    const isActive = item.classList.contains('active');
                    
                    item.classList.toggle('active', !isActive);
                    if (ans) {
                        ans.style.display = isActive ? 'none' : 'block';
                    }
                });
            });
        }

        const modalEnquireBtn = document.getElementById('modal-detail-enquire-btn');
        if (modalEnquireBtn) {
            modalEnquireBtn.onclick = () => {
                closeDetailModal();
                openEnquiryModal(comp.name);
            };
        }

        detailModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeDetailModal() {
        if (!detailModal) return;
        detailModal.classList.remove('active');
        document.body.style.overflow = '';
    }

    // Open Enquiry Modal
    function openEnquiryModal(companyName, defaultMessage) {
        if (!enquiryModal) return;

        if (enquirySuccessMsg) {
            enquirySuccessMsg.style.display = 'none';
        }
        if (enquiryForm) {
            enquiryForm.style.display = 'block';
            enquiryForm.reset();
            if (enquiryCompanyInput) {
                enquiryCompanyInput.value = companyName || 'Unlisted Shares Enquiry';
            }
            if (defaultMessage) {
                const messageInput = document.getElementById('enquiry-user-message');
                if (messageInput) messageInput.value = defaultMessage;
            }
        }

        enquiryModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeEnquiryModal() {
        if (!enquiryModal) return;
        enquiryModal.classList.remove('active');
        document.body.style.overflow = '';
    }

    // Search Input Listener
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            currentSearchQuery = e.target.value;
            renderCompanies();
            renderTableScrips();
        });
    }

    if (tableSearchInput) {
        tableSearchInput.addEventListener('input', (e) => {
            tableSearchQuery = e.target.value;
            renderTableScrips();
        });
    }

    // Filter Pills Listener
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentCategory = btn.getAttribute('data-category');
            renderCompanies();
        });
    });

    // Sort Dropdown Listener
    if (sortSelect) {
        sortSelect.addEventListener('change', (e) => {
            currentSortOrder = e.target.value;
            renderCompanies();
        });
    }

    // Modal Close Buttons & Backdrop Clicks
    if (detailModalClose) {
        detailModalClose.addEventListener('click', closeDetailModal);
    }
    if (detailModal) {
        detailModal.addEventListener('click', (e) => {
            if (e.target === detailModal) closeDetailModal();
        });
    }

    if (enquiryModalClose) {
        enquiryModalClose.addEventListener('click', closeEnquiryModal);
    }
    if (enquiryModal) {
        enquiryModal.addEventListener('click', (e) => {
            if (e.target === enquiryModal) closeEnquiryModal();
        });
    }

    // Close on Escape Key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeDetailModal();
            closeEnquiryModal();
        }
    });

    // Form Submission
    if (enquiryForm) {
        enquiryForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const submitBtn = enquiryForm.querySelector('.enquiry-submit-btn');
            const originalBtnHTML = submitBtn ? submitBtn.innerHTML : '';
            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.innerHTML = '<span>⏳ Sending Enquiry...</span>';
            }

            const company = (document.getElementById('enquiry-company-name')?.value || '').trim();
            const name = (document.getElementById('enquiry-user-name')?.value || '').trim();
            const mobile = (document.getElementById('enquiry-user-mobile')?.value || '').trim();
            const email = (document.getElementById('enquiry-user-email')?.value || '').trim();
            const quantity = (document.getElementById('enquiry-user-quantity')?.value || '').trim();
            const message = (document.getElementById('enquiry-user-message')?.value || '').trim();

            const payload = {
                _subject: `Unlisted Shares Allocation Enquiry: ${company || 'General'} - ${name}`,
                "Target Company": company,
                "Full Name": name,
                "Mobile Number": mobile,
                "Email Address": email,
                "Quantity / Requirement": quantity || 'Standard Lot',
                "Message Details": message,
                "Source Page": "Unlisted Shares Directory Modal",
                "Submission Time": new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
                _template: 'table',
                _captcha: 'false'
            };
            if (email) payload._replyto = email;

            try {
                await fetch('https://formsubmit.co/ajax/contact.meeraassociates@gmail.com', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json'
                    },
                    body: JSON.stringify(payload)
                });
            } catch (err) {
                console.warn('Enquiry form submission notice:', err);
            } finally {
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = originalBtnHTML;
                }
            }

            // Success Display
            if (enquiryForm) enquiryForm.style.display = 'none';
            if (enquirySuccessMsg) {
                enquirySuccessMsg.style.display = 'block';
            }
        });
    }

    // Hero & Banner Enquire Buttons
    if (heroEnquireBtn) {
        heroEnquireBtn.addEventListener('click', () => {
            openEnquiryModal('General Unlisted Shares Enquiry');
        });
    }

    if (bannerEnquireBtn) {
        bannerEnquireBtn.addEventListener('click', () => {
            openEnquiryModal('General Unlisted Shares Enquiry');
        });
    }

    // Initial Render
    renderCompanies();
    renderTableScrips();

    if (typeof window.balanceDualTablePair === 'function') {
        const rebalanceScripsTable = () => window.balanceDualTablePair('#unlisted-scrips-table-wrap', '.unlisted-table-card', 1024);
        if (document.fonts && document.fonts.ready) {
            document.fonts.ready.then(rebalanceScripsTable);
        }
        window.addEventListener('resize', rebalanceScripsTable);
    }

    // Check for incoming query params or hash to auto-open enquiry modal (e.g. from Services tab)
    function handleIncomingEnquiryRoute() {
        try {
            const urlParams = new URLSearchParams(window.location.search);
            const actionParam = (urlParams.get('action') || urlParams.get('type') || '').toLowerCase();
            const hash = (window.location.hash || '').toLowerCase();

            if (actionParam === 'buy' || hash === '#inquire-buy' || hash === '#buy') {
                setTimeout(() => {
                    openEnquiryModal('Buy Pre-IPO & Unlisted Shares Desk', 'Looking to buy unlisted shares. Please share current availability, lot sizes, and pricing.');
                }, 200);
            } else if (actionParam === 'sell' || hash === '#inquire-sell' || hash === '#sell') {
                setTimeout(() => {
                    openEnquiryModal('Sell Unlisted Shares Desk', 'Looking to liquidate unlisted shares holdings. Please share current market valuation quote and off-market settlement process.');
                }, 200);
            } else if (hash === '#enquire' || actionParam === 'enquire') {
                setTimeout(() => {
                    openEnquiryModal('General Unlisted Shares Enquiry');
                }, 200);
            }
        } catch (e) {
            console.error('Error handling route params:', e);
        }
    }

    handleIncomingEnquiryRoute();
    window.addEventListener('hashchange', handleIncomingEnquiryRoute);
});
