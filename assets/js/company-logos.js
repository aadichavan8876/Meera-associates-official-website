/**
 * MEERA ASSOCIATES - REUSABLE COMPANY LOGO COMPONENT & REGISTRY
 * Original company logos extracted directly from https://www.meeraassociates.co.in/unlisted-shares.html
 * Stored under /assets/images/company-logos/
 */
(function (global) {
    'use strict';

    const COMPANY_LOGOS_BY_ISIN = {
    "INE03N601010": {
        "isin": "INE03N601010",
        "id": "pxil",
        "name": "Power Exchange India Limited (PXIL)",
        "path": "assets/images/company-logos/power-exchange-india-limited-pxil.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-139.jpg"
    },
    "INE127G01010": {
        "isin": "INE127G01010",
        "id": "ncdex",
        "name": "National Commodity & Derivatives Exchange Ltd (NCDEX)",
        "path": "assets/images/company-logos/national-commodity-and-derivatives-exchange-ltd-ncdex.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-119.jpg"
    },
    "INE110V01015": {
        "isin": "INE110V01015",
        "id": "sterlite-electric",
        "name": "Sterlite Electric Ltd (Sterlite Power)",
        "path": "assets/images/company-logos/sterlite-electric-ltd-sterlite-power.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-10.jpg"
    },
    "INE878X01013": {
        "isin": "INE878X01013",
        "id": "nerl",
        "name": "National E-Repository Ltd (NeRL)",
        "path": "assets/images/company-logos/national-e-repository-ltd-nerl.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-104.jpg"
    },
    "INE629Z01015": {
        "isin": "INE629Z01015",
        "id": "anugraha",
        "name": "Anugraha Valve Casting Ltd",
        "path": "assets/images/company-logos/anugraha-valve-casting-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-112.jpg"
    },
    "INE481K01021": {
        "isin": "INE481K01021",
        "id": "esl-steel",
        "name": "ESL Steel Ltd",
        "path": "assets/images/company-logos/esl-steel-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-186.jpg"
    },
    "INE09FT01019": {
        "isin": "INE09FT01019",
        "id": "rrp-s4e",
        "name": "RRP S4E Innovation",
        "path": "assets/images/company-logos/rrp-s4e-innovation.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-121.jpg"
    },
    "INE0S7401019": {
        "isin": "INE0S7401019",
        "id": "goodluck-defence",
        "name": "Good Luck Defence & Aerospace Ltd",
        "path": "assets/images/company-logos/good-luck-defence-and-aerospace-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-114.jpg"
    },
    "INE235Q01028": {
        "isin": "INE235Q01028",
        "id": "rite-water",
        "name": "Rite Water Solutions (India) Limited",
        "path": "assets/images/company-logos/rite-water-solutions-india-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-202.jpg"
    },
    "INE0EEI01017": {
        "isin": "INE0EEI01017",
        "id": "pharmed",
        "name": "Pharmed Limited",
        "path": "assets/images/company-logos/pharmed-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-108.jpg"
    },
    "INE0OA401013": {
        "isin": "INE0OA401013",
        "id": "greenzo",
        "name": "Greenzo Energy India Ltd",
        "path": "assets/images/company-logos/greenzo-energy-india-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-115.jpg"
    },
    "INE01WI01014": {
        "isin": "INE01WI01014",
        "id": "incred-capital",
        "name": "InCred Capital Financial Services Ltd",
        "path": "assets/images/company-logos/incred-capital-financial-services-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-201.jpg"
    },
    "INE312K01010": {
        "isin": "INE312K01010",
        "id": "msei",
        "name": "Metropolitan Stock Exchange of India Ltd (MSE)",
        "path": "assets/images/company-logos/metropolitan-stock-exchange-of-india-ltd-mse.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-91.jpg"
    },
    "INE658R01011": {
        "isin": "INE658R01011",
        "id": "motilal-oswal-hf",
        "name": "Motilal Oswal Home Finance Ltd",
        "path": "assets/images/company-logos/motilal-oswal-home-finance-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-131.jpg"
    },
    "INE838A01015": {
        "isin": "INE838A01015",
        "id": "apollo-green",
        "name": "Apollo Green Energy Ltd",
        "path": "assets/images/company-logos/apollo-green-energy-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-111.jpg"
    },
    "INE07WD01012": {
        "isin": "INE07WD01012",
        "id": "hpx",
        "name": "Hindustan Power Exchange Ltd (HPX)",
        "path": "assets/images/company-logos/hindustan-power-exchange-ltd-hpx.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-151.jpg"
    },
    "INE178Z01013": {
        "isin": "INE178Z01013",
        "id": "goa-shipyard",
        "name": "Goa Shipyard Ltd",
        "path": "assets/images/company-logos/goa-shipyard-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-154.jpg"
    },
    "INE03QT01027": {
        "isin": "INE03QT01027",
        "id": "sterlite-grid-5",
        "name": "Sterlite Grid 5 Ltd",
        "path": "assets/images/company-logos/sterlite-grid-5-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-124.jpg"
    },
    "INE012L01014": {
        "isin": "INE012L01014",
        "id": "trl-krosaki",
        "name": "TRL Krosaki Refractories Ltd",
        "path": "assets/images/company-logos/trl-krosaki-refractories-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-43.jpg"
    },
    "INE06E501010": {
        "isin": "INE06E501010",
        "id": "hella-infra",
        "name": "Hella Infra Market (Infra.Market)",
        "path": "assets/images/company-logos/hella-infra-market-infra-market.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/b1-2.jpg"
    },
    "INE0Q0K01019": {
        "isin": "INE0Q0K01019",
        "id": "rapido",
        "name": "Rapido",
        "path": "assets/images/company-logos/rapido.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-152.jpg"
    },
    "INE0FGC01012": {
        "isin": "INE0FGC01012",
        "id": "ppfas",
        "name": "Parag Parikh Financial Advisory Services Ltd (PPFAS)",
        "path": "assets/images/company-logos/parag-parikh-financial-advisory-services-ltd-ppfas.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-153.jpg"
    },
    "INE071I01016": {
        "isin": "INE071I01016",
        "id": "indofil",
        "name": "Indofil Industries Ltd",
        "path": "assets/images/company-logos/indofil-industries-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/b-4.jpg"
    },
    "INE0OLN01011": {
        "isin": "INE0OLN01011",
        "id": "polymatech",
        "name": "Polymatech Electronics Ltd",
        "path": "assets/images/company-logos/polymatech-electronics-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-109.jpg"
    },
    "INE614R01014": {
        "isin": "INE614R01014",
        "id": "taparia-tools",
        "name": "Taparia Tools Ltd",
        "path": "assets/images/company-logos/taparia-tools-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-125.jpg"
    },
    "INE0DJ201029": {
        "isin": "INE0DJ201029",
        "id": "pharmeasy",
        "name": "PharmEasy (API Holdings Pvt Ltd)",
        "path": "assets/images/company-logos/pharmeasy-api-holdings-pvt-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-25.jpg"
    },
    "INE011A01019": {
        "isin": "INE011A01019",
        "id": "nayara-energy",
        "name": "Nayara Energy Ltd",
        "path": "assets/images/company-logos/nayara-energy-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-28.jpg"
    },
    "INE0BI301012": {
        "isin": "INE0BI301012",
        "id": "igx",
        "name": "Indian Gas Exchange Ltd (IGX)",
        "path": "assets/images/company-logos/indian-gas-exchange-ltd-igx.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-199.jpg"
    },
    "INE119J01011": {
        "isin": "INE119J01011",
        "id": "care-health",
        "name": "Care Health Insurance Ltd",
        "path": "assets/images/company-logos/care-health-insurance-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-1.jpg"
    },
    "INE957N01016": {
        "isin": "INE957N01016",
        "id": "hero-fincorp",
        "name": "Hero FinCorp Ltd",
        "path": "assets/images/company-logos/hero-fincorp-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-9.jpg"
    },
    "INE136D01018": {
        "isin": "INE136D01018",
        "id": "mohan-meakin",
        "name": "Mohan Meakin Ltd (Breweries)",
        "path": "assets/images/company-logos/mohan-meakin-ltd-breweries.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-7.jpg"
    },
    "INE499C01012": {
        "isin": "INE499C01012",
        "id": "frick-india",
        "name": "Frick India Ltd",
        "path": "assets/images/company-logos/frick-india-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-65.jpg"
    },
    "INE700G01014": {
        "isin": "INE700G01014",
        "id": "hdfc-securities",
        "name": "HDFC Securities Pvt. Ltd.",
        "path": "assets/images/company-logos/hdfc-securities-pvt-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-13.jpg"
    },
    "INE1CNX01019": {
        "isin": "INE1CNX01019",
        "id": "shakti-infra",
        "name": "Shakti Infra Pvt. Ltd",
        "path": "assets/images/company-logos/shakti-infra-pvt-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-140.jpg"
    },
    "INE243S01010": {
        "isin": "INE243S01010",
        "id": "ncl-buildtek",
        "name": "NCL Buildtek Ltd",
        "path": "assets/images/company-logos/ncl-buildtek-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-23.jpg"
    },
    "INE852S01026": {
        "isin": "INE852S01026",
        "id": "csk",
        "name": "Chennai Super Kings Cricket Ltd (CSK)",
        "path": "assets/images/company-logos/chennai-super-kings-cricket-ltd-csk.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-14.jpg"
    },
    "INE833U01014": {
        "isin": "INE833U01014",
        "id": "bira91",
        "name": "B9 Bira Beverages Private Limited",
        "path": "assets/images/company-logos/b9-bira-beverages-private-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-16.jpg"
    },
    "INE662B01017": {
        "isin": "INE662B01017",
        "id": "merino",
        "name": "Merino Industries Ltd",
        "path": "assets/images/company-logos/merino-industries-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-6.jpg"
    },
    "INE03KR01016": {
        "isin": "INE03KR01016",
        "id": "mkcl",
        "name": "Maharashtra Knowledge Corporation Limited (MKCL)",
        "path": "assets/images/company-logos/maharashtra-knowledge-corporation-limited-mkcl.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-11.jpg"
    },
    "INE177B01032": {
        "isin": "INE177B01032",
        "id": "capgemini",
        "name": "Capgemini Technology Services India Ltd",
        "path": "assets/images/company-logos/capgemini-technology-services-india-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-12.jpg"
    },
    "INE02KH01019": {
        "isin": "INE02KH01019",
        "id": "cial",
        "name": "Cochin International Airport Ltd (CIAL)",
        "path": "assets/images/company-logos/cochin-international-airport-ltd-cial.webp",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-18.jpg"
    },
    "INE884Q01015": {
        "isin": "INE884Q01015",
        "id": "midland-micro",
        "name": "Midland Microfinance Ltd",
        "path": "assets/images/company-logos/midland-microfinance-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-40.jpg"
    },
    "INE396P01012": {
        "isin": "INE396P01012",
        "id": "utkarsh-core",
        "name": "Utkarsh Core Invest",
        "path": "assets/images/company-logos/utkarsh-core-invest.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-36.jpg"
    },
    "INE863S01015": {
        "isin": "INE863S01015",
        "id": "indian-potash",
        "name": "Indian Potash Ltd",
        "path": "assets/images/company-logos/indian-potash-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-20.jpg"
    },
    "INE0FO801019": {
        "isin": "INE0FO801019",
        "id": "versuni",
        "name": "Versuni",
        "path": "assets/images/company-logos/versuni.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-110.jpg"
    },
    "INE496C01018": {
        "isin": "INE496C01018",
        "id": "assam-carbon",
        "name": "Assam Carbon Products Ltd",
        "path": "assets/images/company-logos/assam-carbon-products-ltd.webp",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-29.jpg"
    },
    "INE14Z701011": {
        "isin": "INE14Z701011",
        "id": "goodluck-green",
        "name": "Goodluck Green Energy Limited",
        "path": "assets/images/company-logos/goodluck-green-energy-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-198.jpg"
    },
    "INE03IE01018": {
        "isin": "INE03IE01018",
        "id": "milton-cycle",
        "name": "Milton Cycle Industries Limited",
        "path": "assets/images/company-logos/milton-cycle-industries-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-64.jpg"
    },
    "INE155D01018": {
        "isin": "INE155D01018",
        "id": "schneider-electric",
        "name": "Schneider Electric President Systems Limited",
        "path": "assets/images/company-logos/schneider-electric-president-systems-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-101.jpg"
    },
    "INE02YY01015": {
        "isin": "INE02YY01015",
        "id": "elofic",
        "name": "Elofic Industries Ltd",
        "path": "assets/images/company-logos/elofic-industries-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-19.jpg"
    },
    "INE431D01013": {
        "isin": "INE431D01013",
        "id": "hella-lighting",
        "name": "Hella India Lighting Limited",
        "path": "assets/images/company-logos/hella-india-lighting-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-21.jpg"
    },
    "INE743B01015": {
        "isin": "INE743B01015",
        "id": "india-carbon",
        "name": "India Carbon Limited",
        "path": "assets/images/company-logos/india-carbon-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-22.jpg"
    },
    "INE319A01016": {
        "isin": "INE319A01016",
        "id": "philips-india",
        "name": "Philips India Ltd",
        "path": "assets/images/company-logos/philips-india-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-24.jpg"
    },
    "INE01CY01013": {
        "isin": "INE01CY01013",
        "id": "icl-fincorp",
        "name": "ICL Fincorp Limited",
        "path": "assets/images/company-logos/icl-fincorp-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-62.jpg"
    },
    "INE03VV01015": {
        "isin": "INE03VV01015",
        "id": "martin-harris",
        "name": "Martin and Harris Laboratories Ltd",
        "path": "assets/images/company-logos/martin-and-harris-laboratories-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-27.jpg"
    },
    "INE0UJK01018": {
        "isin": "INE0UJK01018",
        "id": "rrp-electronics",
        "name": "RRP Electronics Limited",
        "path": "assets/images/company-logos/rrp-electronics-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-169.jpg"
    },
    "INE045U01015": {
        "isin": "INE045U01015",
        "id": "signify",
        "name": "Signify Innovation India Ltd",
        "path": "assets/images/company-logos/signify-innovation-india-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-33.jpg"
    },
    "INE1FAE01019": {
        "isin": "INE1FAE01019",
        "id": "gh2-solar",
        "name": "GH2 Solar Ltd",
        "path": "assets/images/company-logos/gh2-solar-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/b2-2.jpg"
    },
    "INE031H01012": {
        "isin": "INE031H01012",
        "id": "san-eng",
        "name": "SAN Engineering & Locomotive Co. Limited",
        "path": "assets/images/company-logos/san-engineering-and-locomotive-co-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-34.jpg"
    },
    "INE511I01011": {
        "isin": "INE511I01011",
        "id": "fino-paytech",
        "name": "Fino Pay Tech Ltd",
        "path": "assets/images/company-logos/fino-pay-tech-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-63.jpg"
    },
    "INE328E01027": {
        "isin": "INE328E01027",
        "id": "ramaraju-mills",
        "name": "Ramaraju Surgical Cotton Mills Limited",
        "path": "assets/images/company-logos/ramaraju-surgical-cotton-mills-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-37.jpg"
    },
    "INE01QU01011": {
        "isin": "INE01QU01011",
        "id": "roop-ultrasonix",
        "name": "Roop Ultrasonix Ltd",
        "path": "assets/images/company-logos/roop-ultrasonix-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-38.jpg"
    },
    "INE365Z01016": {
        "isin": "INE365Z01016",
        "id": "sri-vishnu-shankar",
        "name": "Sri Vishnu Shankar Mill Limited",
        "path": "assets/images/company-logos/sri-vishnu-shankar-mill-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-39.jpg"
    },
    "INE651L01019": {
        "isin": "INE651L01019",
        "id": "mil-industries",
        "name": "MIL Industries Limited",
        "path": "assets/images/company-logos/mil-industries-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-41.jpg"
    },
    "INE745X01022": {
        "isin": "INE745X01022",
        "id": "lava-intl",
        "name": "Lava International Ltd",
        "path": "assets/images/company-logos/lava-international-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-42.jpg"
    },
    "INE923S01017": {
        "isin": "INE923S01017",
        "id": "hicks-thermometers",
        "name": "Hicks Thermometers (India) Ltd",
        "path": "assets/images/company-logos/hicks-thermometers-india-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-44.jpg"
    },
    "INE052F01012": {
        "isin": "INE052F01012",
        "id": "cs-electric",
        "name": "C&S Electric Limited",
        "path": "assets/images/company-logos/c-and-s-electric-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-46.jpg"
    },
    "INE041101010": {
        "isin": "INE041101010",
        "id": "empire-spices",
        "name": "Empire Spices & Foods Limited",
        "path": "assets/images/company-logos/empire-spices-and-foods-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-47.jpg"
    },
    "INE608E01014": {
        "isin": "INE608E01014",
        "id": "inox-leasing",
        "name": "Inox Leasing & Finance Ltd",
        "path": "assets/images/company-logos/inox-leasing-and-finance-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-48.jpg"
    },
    "INE02Y401013": {
        "isin": "INE02Y401013",
        "id": "kannur-airport",
        "name": "Kannur International Airport Ltd",
        "path": "assets/images/company-logos/kannur-international-airport-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-49.jpg"
    },
    "INE705H01011": {
        "isin": "INE705H01011",
        "id": "mohindra-fasteners",
        "name": "Mohindra Fasteners Limited",
        "path": "assets/images/company-logos/mohindra-fasteners-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-50.jpg"
    },
    "INE01US01017": {
        "isin": "INE01US01017",
        "id": "digvijay-finlease",
        "name": "Digvijay Finlease Ltd",
        "path": "assets/images/company-logos/digvijay-finlease-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-61.jpg"
    },
    "INE143401029": {
        "isin": "INE143401029",
        "id": "zepto",
        "name": "Zepto Ltd",
        "path": "assets/images/company-logos/zepto-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-168.jpg"
    },
    "INE03AV01027": {
        "isin": "INE03AV01027",
        "id": "boat",
        "name": "Imagine Marketing Limited (boAt)",
        "path": "assets/images/company-logos/imagine-marketing-limited-boat.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-117.jpg"
    },
    "INE0PO201010": {
        "isin": "INE0PO201010",
        "id": "matrix-gas",
        "name": "Matrix Gas & Renewables Ltd",
        "path": "assets/images/company-logos/matrix-gas-and-renewables-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-118.jpg"
    },
    "INE0TG701015": {
        "isin": "INE0TG701015",
        "id": "onix-renewable",
        "name": "Onix Renewable Ltd",
        "path": "assets/images/company-logos/onix-renewable-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-120.jpg"
    },
    "INE058T01010": {
        "isin": "INE058T01010",
        "id": "big-basket",
        "name": "BigBasket Enterprises Ltd",
        "path": "assets/images/company-logos/bigbasket-enterprises-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-141.jpg"
    },
    "INE435H01023": {
        "isin": "INE435H01023",
        "id": "alternicq",
        "name": "Alternicq Ltd",
        "path": "assets/images/company-logos/alternicq-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-229.jpg"
    },
    "INE093H01012": {
        "isin": "INE093H01012",
        "id": "ring-plus-aqua",
        "name": "Ring Plus Aqua Limited",
        "path": "assets/images/company-logos/ring-plus-aqua-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-133.jpg"
    },
    "INE040I01011": {
        "isin": "INE040I01011",
        "id": "carrier-aircon",
        "name": "Carrier Aircon & Refrigeration Ltd",
        "path": "assets/images/company-logos/carrier-aircon-and-refrigeration-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-76.jpg"
    },
    "INE257H01021": {
        "isin": "INE257H01021",
        "id": "bvg-india",
        "name": "BVG India Limited",
        "path": "assets/images/company-logos/bvg-india-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-74.jpg"
    },
    "INE549K01025": {
        "isin": "INE549K01025",
        "id": "muthoot-fincorp",
        "name": "Muthoot Fincorp Ltd",
        "path": "assets/images/company-logos/muthoot-fincorp-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-200.jpg"
    },
    "INE1DBV01024": {
        "isin": "INE1DBV01024",
        "id": "sunday-proptech",
        "name": "Sunday Proptech Limited",
        "path": "assets/images/company-logos/sunday-proptech-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-156.jpg"
    },
    "INE0TC001022": {
        "isin": "INE0TC001022",
        "id": "india-gold",
        "name": "India Gold Metaverse Ltd",
        "path": "assets/images/company-logos/india-gold-metaverse-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-155.jpg"
    },
    "INE848Y01014": {
        "isin": "INE848Y01014",
        "id": "honeywell-electrical",
        "name": "Honeywell Electrical Devices & Systems India Ltd",
        "path": "assets/images/company-logos/honeywell-electrical-devices-and-systems-india-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-157.jpg"
    },
    "INE139Y01018": {
        "isin": "INE139Y01018",
        "id": "kineco",
        "name": "Kineco Ltd",
        "path": "assets/images/company-logos/kineco-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-158.jpg"
    },
    "INE925L01025": {
        "isin": "INE925L01025",
        "id": "ask-investment",
        "name": "ASK Investment Managers Ltd",
        "path": "assets/images/company-logos/ask-investment-managers-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-159.jpg"
    },
    "INE02C801010": {
        "isin": "INE02C801010",
        "id": "royalcare",
        "name": "Royalcare Super Speciality Hospital Limited",
        "path": "assets/images/company-logos/royalcare-super-speciality-hospital-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-161.jpg"
    },
    "INE467V01019": {
        "isin": "INE467V01019",
        "id": "furlenco",
        "name": "House of Kieraya Limited (Furlenco)",
        "path": "assets/images/company-logos/house-of-kieraya-limited-furlenco.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-162.jpg"
    },
    "INE467C01027": {
        "isin": "INE467C01027",
        "id": "jupiter-intl",
        "name": "Jupiter International Limited",
        "path": "assets/images/company-logos/jupiter-international-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-164.jpg"
    },
    "INE701C01011": {
        "isin": "INE701C01011",
        "id": "axles-india",
        "name": "Axles India Limited",
        "path": "assets/images/company-logos/axles-india-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-70.jpg"
    },
    "INE0B2O01014": {
        "isin": "INE0B2O01014",
        "id": "prisma-global",
        "name": "Prisma Global Limited (Prisma AI)",
        "path": "assets/images/company-logos/prisma-global-limited-prisma-ai.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-167.jpg"
    },
    "INE01HQ01026": {
        "isin": "INE01HQ01026",
        "id": "veeda-clinical",
        "name": "Veeda Clinical Research Limited",
        "path": "assets/images/company-logos/veeda-clinical-research-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-175.jpg"
    },
    "INE01JH01021": {
        "isin": "INE01JH01021",
        "id": "india-exposition",
        "name": "India Exposition Mart (IEML)",
        "path": "assets/images/company-logos/india-exposition-mart-ieml.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-176.jpg"
    },
    "INE859C01033": {
        "isin": "INE859C01033",
        "id": "ikf-finance",
        "name": "IKF Finance Ltd",
        "path": "assets/images/company-logos/ikf-finance-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-174.jpg"
    },
    "INE06DT01010": {
        "isin": "INE06DT01010",
        "id": "ncl-holdings",
        "name": "NCL Holdings (A&S) Limited",
        "path": "assets/images/company-logos/ncl-holdings-a-and-s-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-171.jpg"
    },
    "INE0KA501014": {
        "isin": "INE0KA501014",
        "id": "gfcl-ev",
        "name": "GFCL EV Products Limited",
        "path": "assets/images/company-logos/gfcl-ev-products-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-181.jpg"
    },
    "INE03Y801013": {
        "isin": "INE03Y801013",
        "id": "manipal-housing",
        "name": "Manipal Housing Finance Syndicate Limited",
        "path": "assets/images/company-logos/manipal-housing-finance-syndicate-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-182.jpg"
    },
    "INE1JOJ01011": {
        "isin": "INE1JOJ01011",
        "id": "63sats",
        "name": "63SATS Cybertech Limited",
        "path": "assets/images/company-logos/63sats-cybertech-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-183.jpg"
    },
    "INE998Y01017": {
        "isin": "INE998Y01017",
        "id": "berar-finance",
        "name": "Berar Finance Limited",
        "path": "assets/images/company-logos/berar-finance-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-184.jpg"
    },
    "INE0TO301014": {
        "isin": "INE0TO301014",
        "id": "madhur-iron",
        "name": "Madhur Iron & Steel India Limited",
        "path": "assets/images/company-logos/madhur-iron-and-steel-india-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-185.jpg"
    },
    "INE028W01017": {
        "isin": "INE028W01017",
        "id": "rkb-global",
        "name": "RKB Global Limited",
        "path": "assets/images/company-logos/rkb-global-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-203.jpg"
    },
    "INE894K01025": {
        "isin": "INE894K01025",
        "id": "prabhudas-lilladher",
        "name": "Prabhudas Lilladher Advisory Services Ltd (PL Capital)",
        "path": "assets/images/company-logos/prabhudas-lilladher-advisory-services-ltd-pl-capital.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-204.jpg"
    },
    "INE1G8T01014": {
        "isin": "INE1G8T01014",
        "id": "inox-neo",
        "name": "Inox Neo Energies Limited",
        "path": "assets/images/company-logos/inox-neo-energies-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-205.jpg"
    },
    "INE191G01027": {
        "isin": "INE191G01027",
        "id": "goldi-solar",
        "name": "Goldi Solar Limited",
        "path": "assets/images/company-logos/goldi-solar-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-206.jpg"
    },
    "INE124N01039": {
        "isin": "INE124N01039",
        "id": "sk-finance",
        "name": "SK Finance Limited",
        "path": "assets/images/company-logos/sk-finance-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-207.jpg"
    },
    "INE321A01020": {
        "isin": "INE321A01020",
        "id": "inox-air-products",
        "name": "Inox Air Products Limited",
        "path": "assets/images/company-logos/inox-air-products-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-208.jpg"
    },
    "INE0JFD01014": {
        "isin": "INE0JFD01014",
        "id": "jsr-dynamics",
        "name": "JSR Dynamics Limited",
        "path": "assets/images/company-logos/jsr-dynamics-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-209.jpg"
    },
    "INE08GI01012": {
        "isin": "INE08GI01012",
        "id": "hindon-mercantile",
        "name": "Hindon Mercantile Limited",
        "path": "assets/images/company-logos/hindon-mercantile-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-213.jpg"
    },
    "INE0TSJ01021": {
        "isin": "INE0TSJ01021",
        "id": "insolare",
        "name": "InSolare Energy Limited",
        "path": "assets/images/company-logos/insolare-energy-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-218.jpg"
    },
    "INE0REL01021": {
        "isin": "INE0REL01021",
        "id": "garuda-aerospace",
        "name": "Garuda Aerospace Limited",
        "path": "assets/images/company-logos/garuda-aerospace-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-219.jpg"
    },
    "INE0HGT01012": {
        "isin": "INE0HGT01012",
        "id": "s3v-vascular",
        "name": "S3V Vascular Technologies Limited",
        "path": "assets/images/company-logos/s3v-vascular-technologies-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-230.jpg"
    },
    "INE0BC201010": {
        "isin": "INE0BC201010",
        "id": "mtandt-rentals",
        "name": "Mtandt Rentals Ltd",
        "path": "assets/images/company-logos/mtandt-rentals-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-231.jpg"
    },
    "INE124D01014": {
        "isin": "INE124D01014",
        "id": "indusind-general",
        "name": "IndusInd General Insurance Company Ltd",
        "path": "assets/images/company-logos/indusind-general-insurance-company-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-232.jpg"
    },
    "INE0QHS01013": {
        "isin": "INE0QHS01013",
        "id": "shaya-polymers",
        "name": "Shaya Polymers Ltd",
        "path": "assets/images/company-logos/shaya-polymers-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-237.jpg"
    },
    "INE130H01012": {
        "isin": "INE130H01012",
        "id": null,
        "name": "AB CORP LIMITED",
        "path": "assets/images/company-logos/ab-corp-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-66.jpg"
    },
    "INE578E01019": {
        "isin": "INE578E01019",
        "id": null,
        "name": "APL METALS LIMITED",
        "path": "assets/images/company-logos/apl-metals-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-67.jpg"
    },
    "INE907C01022": {
        "isin": "INE907C01022",
        "id": null,
        "name": "AUCKLAND INTERNATIONAL LTD",
        "path": "assets/images/company-logos/auckland-international-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-68.jpg"
    },
    "INE944K01010": {
        "isin": "INE944K01010",
        "id": null,
        "name": "A V THOMAS AND COMPANY LTD",
        "path": "assets/images/company-logos/a-v-thomas-and-company-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-69.jpg"
    },
    "INE229F01024": {
        "isin": "INE229F01024",
        "id": null,
        "name": "BAGGRY'S INDIA LTD",
        "path": "assets/images/company-logos/baggrys-india-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-72.jpg"
    },
    "INE053B01019": {
        "isin": "INE053B01019",
        "id": null,
        "name": "BOSCH CHACHIES SYSTEMS INDIA LTD.",
        "path": "assets/images/company-logos/bosch-chachies-systems-india-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-73.jpg"
    },
    "INE227E01013": {
        "isin": "INE227E01013",
        "id": null,
        "name": "CAMAC COMMERCIAL COMPANY LIMITED",
        "path": "assets/images/company-logos/camac-commercial-company-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-75.jpg"
    },
    "INE229E01019": {
        "isin": "INE229E01019",
        "id": null,
        "name": "COSTAL ROADWAYS LTD",
        "path": "assets/images/company-logos/costal-roadways-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-77.jpg"
    },
    "INE200F01017": {
        "isin": "INE200F01017",
        "id": null,
        "name": "DALMIA REFRACTORIES LIMITED",
        "path": "assets/images/company-logos/dalmia-refractories-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-78.jpg"
    },
    "INE00H901015": {
        "isin": "INE00H901015",
        "id": null,
        "name": "DEYS MEDICAL STORES (MFG) LTD",
        "path": "assets/images/company-logos/deys-medical-stores-mfg-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-127.jpg"
    },
    "INE927X01018": {
        "isin": "INE927X01018",
        "id": null,
        "name": "ELCID INVESTMENTS LIMITED",
        "path": "assets/images/company-logos/elcid-investments-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-79.jpg"
    },
    "INE267F01024": {
        "isin": "INE267F01024",
        "id": null,
        "name": "ENGLISH INDIAN CLAYS LIMITED",
        "path": "assets/images/company-logos/english-indian-clays-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-80.jpg"
    },
    "INE684E01015": {
        "isin": "INE684E01015",
        "id": null,
        "name": "EASTERN INVESTMENTS LIMITED",
        "path": "assets/images/company-logos/eastern-investments-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-81.jpg"
    },
    "INE527A01014": {
        "isin": "INE527A01014",
        "id": null,
        "name": "GKN DRIVELINE (INDIA) LIMITED",
        "path": "assets/images/company-logos/gkn-driveline-india-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-128.jpg"
    },
    "INE678L01012": {
        "isin": "INE678L01012",
        "id": null,
        "name": "INDIAN COMMODITY EXCHANGE LTD.",
        "path": "assets/images/company-logos/indian-commodity-exchange-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-83.jpg"
    },
    "INE361G01015": {
        "isin": "INE361G01015",
        "id": null,
        "name": "J. K. INVESTO TRADE (INDIA) LIMITED",
        "path": "assets/images/company-logos/j-k-investo-trade-india-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-85.jpg"
    },
    "INE493C01015": {
        "isin": "INE493C01015",
        "id": null,
        "name": "KUSUM INDUSTRIAL GASES LTD",
        "path": "assets/images/company-logos/kusum-industrial-gases-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-88.jpg"
    },
    "INE087D01013": {
        "isin": "INE087D01013",
        "id": null,
        "name": "MAHARAJA SHREE UMAID MILLS LIMITED",
        "path": "assets/images/company-logos/maharaja-shree-umaid-mills-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-129.jpg"
    },
    "INE0QWL01025": {
        "isin": "INE0QWL01025",
        "id": null,
        "name": "AITMC VENTURES LTD",
        "path": "assets/images/company-logos/aitmc-ventures-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-143.jpg"
    },
    "INE111G01014": {
        "isin": "INE111G01014",
        "id": null,
        "name": "JARDINE HENDERSON LIMITED",
        "path": "assets/images/company-logos/jardine-henderson-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-86.jpg"
    },
    "INE353T01015": {
        "isin": "INE353T01015",
        "id": null,
        "name": "JOHN OAKEY & MOHAN LTD.",
        "path": "assets/images/company-logos/john-oakey-and-mohan-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-87.jpg"
    },
    "INE0V2L01016": {
        "isin": "INE0V2L01016",
        "id": null,
        "name": "QUALITY ENVIRO ENGINEERS LIMITED",
        "path": "assets/images/company-logos/quality-enviro-engineers-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-163.jpg"
    },
    "INE0NLL01017": {
        "isin": "INE0NLL01017",
        "id": null,
        "name": "GYNOFEM HEALTHCARE AND PHARMACEUTICALS LIMITED",
        "path": "assets/images/company-logos/gynofem-healthcare-and-pharmaceuticals-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-166.jpg"
    },
    "INE0RYY01014": {
        "isin": "INE0RYY01014",
        "id": null,
        "name": "APOLLO FASHION INTERNATIONAL LIMITED",
        "path": "assets/images/company-logos/apollo-fashion-international-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-170.jpg"
    },
    "INE075T01014": {
        "isin": "INE075T01014",
        "id": null,
        "name": "FLIPKART INDIA PRIVATE LIMITED",
        "path": "assets/images/company-logos/flipkart-india-private-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-172.jpg"
    },
    "INE0MDG01016": {
        "isin": "INE0MDG01016",
        "id": null,
        "name": "BLSX LIMITED",
        "path": "assets/images/company-logos/blsx-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-177.jpg"
    },
    "INE06NN01012": {
        "isin": "INE06NN01012",
        "id": null,
        "name": "DOWN TOWN HOSPITAL LIMITED",
        "path": "assets/images/company-logos/down-town-hospital-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-178.jpg"
    },
    "INE404T01016": {
        "isin": "INE404T01016",
        "id": null,
        "name": "CREMICA FOOD INDUSTRIES LIMITED",
        "path": "assets/images/company-logos/cremica-food-industries-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-191.jpg"
    },
    "INE1VD201014": {
        "isin": "INE1VD201014",
        "id": null,
        "name": "GAMMA ROTORS LIMITED",
        "path": "assets/images/company-logos/gamma-rotors-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-187.jpg"
    },
    "INE0E4L01013": {
        "isin": "INE0E4L01013",
        "id": null,
        "name": "JAI MATA ENGINEERING LIMITED",
        "path": "assets/images/company-logos/jai-mata-engineering-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-195.jpg"
    },
    "INE0JY501027": {
        "isin": "INE0JY501027",
        "id": null,
        "name": "JAINAM BROKING LIMITED",
        "path": "assets/images/company-logos/jainam-broking-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-196.jpg"
    },
    "INE06DH01023": {
        "isin": "INE06DH01023",
        "id": null,
        "name": "OFB TECH LIMITED",
        "path": "assets/images/company-logos/ofb-tech-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-210.jpg"
    },
    "INE0SE901014": {
        "isin": "INE0SE901014",
        "id": null,
        "name": "INFOBAY AI LIMITED",
        "path": "assets/images/company-logos/infobay-ai-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-211.jpg"
    },
    "INE13V701016": {
        "isin": "INE13V701016",
        "id": null,
        "name": "COSMIC PV POWER LIMITED",
        "path": "assets/images/company-logos/cosmic-pv-power-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-214.jpg"
    },
    "INE0HAD01019": {
        "isin": "INE0HAD01019",
        "id": null,
        "name": "EVERGREEN RECYCLEKARO (INDIA) LIMITED",
        "path": "assets/images/company-logos/evergreen-recyclekaro-india-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-215.jpg"
    },
    "INE1GFM01019": {
        "isin": "INE1GFM01019",
        "id": null,
        "name": "EIFFIL WATER INFRA LTD",
        "path": "assets/images/company-logos/eiffil-water-infra-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-222.jpg"
    },
    "INE495Y01014": {
        "isin": "INE495Y01014",
        "id": null,
        "name": "PROYUGA ADVANCED TECH LTD",
        "path": "assets/images/company-logos/proyuga-advanced-tech-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-221.jpg"
    },
    "INE0ZD001015": {
        "isin": "INE0ZD001015",
        "id": null,
        "name": "MACHINT SOLUTIONS LTD",
        "path": "assets/images/company-logos/machint-solutions-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-223.jpg"
    },
    "INE0K3N01021": {
        "isin": "INE0K3N01021",
        "id": null,
        "name": "ECOSURE PULPMOLDING TECH LTD",
        "path": "assets/images/company-logos/ecosure-pulpmolding-tech-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-224.jpg"
    },
    "INE0L7001038": {
        "isin": "INE0L7001038",
        "id": null,
        "name": "ABSOLUTE PROJECTS INDIA LTD",
        "path": "assets/images/company-logos/absolute-projects-india-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-225.jpg"
    },
    "INE254X01017": {
        "isin": "INE254X01017",
        "id": null,
        "name": "EAST INDIA PHARMACEUTICAL WORKS LTD",
        "path": "assets/images/company-logos/east-india-pharmaceutical-works-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-233.jpg"
    },
    "INE0PC101016": {
        "isin": "INE0PC101016",
        "id": null,
        "name": "IMPERATIVE BUSINESS VENTURES LTD",
        "path": "assets/images/company-logos/imperative-business-ventures-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-234.jpg"
    },
    "INE0U3P01016": {
        "isin": "INE0U3P01016",
        "id": null,
        "name": "BOOTES IMPEX TECH LTD",
        "path": "assets/images/company-logos/bootes-impex-tech-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-144.jpg"
    },
    "INE03NO01017": {
        "isin": "INE03NO01017",
        "id": null,
        "name": "MAYASHEEL RETAIL INDIA LIMITED",
        "path": "assets/images/company-logos/mayasheel-retail-india-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-89.jpg"
    },
    "INE215A01016": {
        "isin": "INE215A01016",
        "id": null,
        "name": "MERIND LIMITED",
        "path": "assets/images/company-logos/merind-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-90.jpg"
    },
    "INE976101016": {
        "isin": "INE976101016",
        "id": null,
        "name": "NIDEC INDIA PRECISION TOOLS LTD..",
        "path": "assets/images/company-logos/nidec-india-precision-tools-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-92.jpg"
    },
    "INE361N01011": {
        "isin": "INE361N01011",
        "id": null,
        "name": "PARRY AGRO",
        "path": "assets/images/company-logos/parry-agro.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-94.jpg"
    },
    "INE057F01011": {
        "isin": "INE057F01011",
        "id": null,
        "name": "PNB FINANCE & INDUSTRIES LIMITED",
        "path": "assets/images/company-logos/pnb-finance-and-industries-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-95.jpg"
    },
    "INE101F01017": {
        "isin": "INE101F01017",
        "id": null,
        "name": "PREMIER CRYOGENICS LTD",
        "path": "assets/images/company-logos/premier-cryogenics-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-96.jpg"
    },
    "INE08J501021": {
        "isin": "INE08J501021",
        "id": null,
        "name": "PAYMATE INDIA LIMITED",
        "path": "assets/images/company-logos/paymate-india-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-132.jpg"
    },
    "INE308U01017": {
        "isin": "INE308U01017",
        "id": null,
        "name": "INKEL LIMITED",
        "path": "assets/images/company-logos/inkel-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-84.jpg"
    },
    "INE01LF01013": {
        "isin": "INE01LF01013",
        "id": null,
        "name": "ROOTS MULTICLEAN LIMITED",
        "path": "assets/images/company-logos/roots-multiclean-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-98.jpg"
    },
    "INE826F01019": {
        "isin": "INE826F01019",
        "id": null,
        "name": "RYDAK SYNDICATE LIMITED",
        "path": "assets/images/company-logos/rydak-syndicate-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-99.jpg"
    },
    "INE038G01019": {
        "isin": "INE038G01019",
        "id": null,
        "name": "SAB MILLER INDIA LIMITED",
        "path": "assets/images/company-logos/sab-miller-india-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-100.jpg"
    },
    "INE467K01012": {
        "isin": "INE467K01012",
        "id": null,
        "name": "SEA LORD CONTAINERS LIMITED",
        "path": "assets/images/company-logos/sea-lord-containers-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-102.jpg"
    },
    "INE569E01018": {
        "isin": "INE569E01018",
        "id": null,
        "name": "SICOM LIMITED",
        "path": "assets/images/company-logos/sicom-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-103.jpg"
    },
    "INE528I01015": {
        "isin": "INE528I01015",
        "id": null,
        "name": "SPRAY ENGINEERING DEVICES LIMITED",
        "path": "assets/images/company-logos/spray-engineering-devices-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-136.jpg"
    },
    "INE786V01012": {
        "isin": "INE786V01012",
        "id": null,
        "name": "S.M.I.L.E. MICROFINANCE LIMITED",
        "path": "assets/images/company-logos/s-m-i-l-e-microfinance-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-134.jpg"
    },
    "INE420F01011": {
        "isin": "INE420F01011",
        "id": null,
        "name": "T.STANES AND COMPANY LIMITED",
        "path": "assets/images/company-logos/t-stanes-and-company-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-105.jpg"
    },
    "INE162M01015": {
        "isin": "INE162M01015",
        "id": null,
        "name": "CREDO ADVANCED CHEMICALS LTD",
        "path": "assets/images/company-logos/credo-advanced-chemicals-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-142.jpg"
    },
    "INE0T0H01020": {
        "isin": "INE0T0H01020",
        "id": null,
        "name": "DELTA GALAXY ENGINEERING-SER-LTD",
        "path": "assets/images/company-logos/delta-galaxy-engineering-ser-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-145.jpg"
    },
    "INE00FO01027": {
        "isin": "INE00FO01027",
        "id": null,
        "name": "VANAZ ENGINEERS LTD",
        "path": "assets/images/company-logos/vanaz-engineers-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-146.jpg"
    },
    "INE946D01010": {
        "isin": "INE946D01010",
        "id": null,
        "name": "THE HINDUSTAN TIMES LIMITED",
        "path": "assets/images/company-logos/the-hindustan-times-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-160.jpg"
    },
    "INE510I01013": {
        "isin": "INE510I01013",
        "id": null,
        "name": "THE CALCUTTA STOCK EXCHANGE LIMITED",
        "path": "assets/images/company-logos/the-calcutta-stock-exchange-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-173.jpg"
    },
    "INE0U5I01016": {
        "isin": "INE0U5I01016",
        "id": null,
        "name": "SOLAR91 CLEANTECH LIMITED",
        "path": "assets/images/company-logos/solar91-cleantech-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-179.jpg"
    },
    "INE0JS401010": {
        "isin": "INE0JS401010",
        "id": null,
        "name": "TICKER LIMITED",
        "path": "assets/images/company-logos/ticker-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-180.jpg"
    },
    "INE0SRQ01020": {
        "isin": "INE0SRQ01020",
        "id": null,
        "name": "YOGIJI DIGI LIMITED",
        "path": "assets/images/company-logos/yogiji-digi-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-188.jpg"
    },
    "INE0G1R01014": {
        "isin": "INE0G1R01014",
        "id": null,
        "name": "SHRENI SHARES LIMITED",
        "path": "assets/images/company-logos/shreni-shares-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-192.jpg"
    },
    "INE1LPG01028": {
        "isin": "INE1LPG01028",
        "id": null,
        "name": "RENFRA ENERGY INDIA LIMITED",
        "path": "assets/images/company-logos/renfra-energy-india-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-197.jpg"
    },
    "INE142401012": {
        "isin": "INE142401012",
        "id": null,
        "name": "HIMALAYAN HELI SERVICES LIMITED",
        "path": "assets/images/company-logos/himalayan-heli-services-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-194.jpg"
    },
    "INE404C01012": {
        "isin": "INE404C01012",
        "id": null,
        "name": "AMOL MINECHEM LIMITED",
        "path": "assets/images/company-logos/amol-minechem-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-189.jpg"
    },
    "INE0H2L01014": {
        "isin": "INE0H2L01014",
        "id": null,
        "name": "CORE ENERGY SYSTEMS LIMITED",
        "path": "assets/images/company-logos/core-energy-systems-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-190.jpg"
    },
    "INE0H1U01025": {
        "isin": "INE0H1U01025",
        "id": null,
        "name": "SUN DROPS ENERGIA LIMITED",
        "path": "assets/images/company-logos/sun-drops-energia-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-212.jpg"
    },
    "INE1BEQ01014": {
        "isin": "INE1BEQ01014",
        "id": null,
        "name": "MAVERICK SIMULATION SOLUTIONS LIMITED",
        "path": "assets/images/company-logos/maverick-simulation-solutions-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-216.jpg"
    },
    "INE0OUB01017": {
        "isin": "INE0OUB01017",
        "id": null,
        "name": "VIVRITI NEXT LIMITED",
        "path": "assets/images/company-logos/vivriti-next-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-217.jpg"
    },
    "INE0VL901028": {
        "isin": "INE0VL901028",
        "id": null,
        "name": "SOLEOS ENERGY LTD",
        "path": "assets/images/company-logos/soleos-energy-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-220.jpg"
    },
    "INE1G0001017": {
        "isin": "INE1G0001017",
        "id": null,
        "name": "AIRLIFE GASES LTD",
        "path": "assets/images/company-logos/airlife-gases-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-226.jpg"
    },
    "INE1NDM01010": {
        "isin": "INE1NDM01010",
        "id": null,
        "name": "HVR SOLAR LTD",
        "path": "assets/images/company-logos/hvr-solar-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-227.jpg"
    },
    "INE0T9101011": {
        "isin": "INE0T9101011",
        "id": null,
        "name": "ADIANCE TECHNOLOGIES LTD",
        "path": "assets/images/company-logos/adiance-technologies-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-228.jpg"
    },
    "INE0VWW01014": {
        "isin": "INE0VWW01014",
        "id": null,
        "name": "INVADE AGRO LIMITED",
        "path": "assets/images/company-logos/invade-agro-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-235.jpg"
    },
    "INE2OKH01011": {
        "isin": "INE2OKH01011",
        "id": null,
        "name": "INVADE MILLS LIMITED",
        "path": "assets/images/company-logos/invade-mills-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-236.jpg"
    }
};

    const COMPANY_LOGOS_BY_ID = {
    "pxil": {
        "isin": "INE03N601010",
        "id": "pxil",
        "name": "Power Exchange India Limited (PXIL)",
        "path": "assets/images/company-logos/power-exchange-india-limited-pxil.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-139.jpg"
    },
    "ncdex": {
        "isin": "INE127G01010",
        "id": "ncdex",
        "name": "National Commodity & Derivatives Exchange Ltd (NCDEX)",
        "path": "assets/images/company-logos/national-commodity-and-derivatives-exchange-ltd-ncdex.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-119.jpg"
    },
    "sterlite-electric": {
        "isin": "INE110V01015",
        "id": "sterlite-electric",
        "name": "Sterlite Electric Ltd (Sterlite Power)",
        "path": "assets/images/company-logos/sterlite-electric-ltd-sterlite-power.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-10.jpg"
    },
    "nerl": {
        "isin": "INE878X01013",
        "id": "nerl",
        "name": "National E-Repository Ltd (NeRL)",
        "path": "assets/images/company-logos/national-e-repository-ltd-nerl.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-104.jpg"
    },
    "anugraha": {
        "isin": "INE629Z01015",
        "id": "anugraha",
        "name": "Anugraha Valve Casting Ltd",
        "path": "assets/images/company-logos/anugraha-valve-casting-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-112.jpg"
    },
    "esl-steel": {
        "isin": "INE481K01021",
        "id": "esl-steel",
        "name": "ESL Steel Ltd",
        "path": "assets/images/company-logos/esl-steel-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-186.jpg"
    },
    "rrp-s4e": {
        "isin": "INE09FT01019",
        "id": "rrp-s4e",
        "name": "RRP S4E Innovation",
        "path": "assets/images/company-logos/rrp-s4e-innovation.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-121.jpg"
    },
    "goodluck-defence": {
        "isin": "INE0S7401019",
        "id": "goodluck-defence",
        "name": "Good Luck Defence & Aerospace Ltd",
        "path": "assets/images/company-logos/good-luck-defence-and-aerospace-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-114.jpg"
    },
    "rite-water": {
        "isin": "INE235Q01028",
        "id": "rite-water",
        "name": "Rite Water Solutions (India) Limited",
        "path": "assets/images/company-logos/rite-water-solutions-india-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-202.jpg"
    },
    "pharmed": {
        "isin": "INE0EEI01017",
        "id": "pharmed",
        "name": "Pharmed Limited",
        "path": "assets/images/company-logos/pharmed-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-108.jpg"
    },
    "greenzo": {
        "isin": "INE0OA401013",
        "id": "greenzo",
        "name": "Greenzo Energy India Ltd",
        "path": "assets/images/company-logos/greenzo-energy-india-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-115.jpg"
    },
    "incred-capital": {
        "isin": "INE01WI01014",
        "id": "incred-capital",
        "name": "InCred Capital Financial Services Ltd",
        "path": "assets/images/company-logos/incred-capital-financial-services-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-201.jpg"
    },
    "msei": {
        "isin": "INE312K01010",
        "id": "msei",
        "name": "Metropolitan Stock Exchange of India Ltd (MSE)",
        "path": "assets/images/company-logos/metropolitan-stock-exchange-of-india-ltd-mse.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-91.jpg"
    },
    "motilal-oswal-hf": {
        "isin": "INE658R01011",
        "id": "motilal-oswal-hf",
        "name": "Motilal Oswal Home Finance Ltd",
        "path": "assets/images/company-logos/motilal-oswal-home-finance-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-131.jpg"
    },
    "apollo-green": {
        "isin": "INE838A01015",
        "id": "apollo-green",
        "name": "Apollo Green Energy Ltd",
        "path": "assets/images/company-logos/apollo-green-energy-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-111.jpg"
    },
    "hpx": {
        "isin": "INE07WD01012",
        "id": "hpx",
        "name": "Hindustan Power Exchange Ltd (HPX)",
        "path": "assets/images/company-logos/hindustan-power-exchange-ltd-hpx.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-151.jpg"
    },
    "goa-shipyard": {
        "isin": "INE178Z01013",
        "id": "goa-shipyard",
        "name": "Goa Shipyard Ltd",
        "path": "assets/images/company-logos/goa-shipyard-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-154.jpg"
    },
    "sterlite-grid-5": {
        "isin": "INE03QT01027",
        "id": "sterlite-grid-5",
        "name": "Sterlite Grid 5 Ltd",
        "path": "assets/images/company-logos/sterlite-grid-5-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-124.jpg"
    },
    "trl-krosaki": {
        "isin": "INE012L01014",
        "id": "trl-krosaki",
        "name": "TRL Krosaki Refractories Ltd",
        "path": "assets/images/company-logos/trl-krosaki-refractories-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-43.jpg"
    },
    "hella-infra": {
        "isin": "INE06E501010",
        "id": "hella-infra",
        "name": "Hella Infra Market (Infra.Market)",
        "path": "assets/images/company-logos/hella-infra-market-infra-market.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/b1-2.jpg"
    },
    "rapido": {
        "isin": "INE0Q0K01019",
        "id": "rapido",
        "name": "Rapido",
        "path": "assets/images/company-logos/rapido.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-152.jpg"
    },
    "ppfas": {
        "isin": "INE0FGC01012",
        "id": "ppfas",
        "name": "Parag Parikh Financial Advisory Services Ltd (PPFAS)",
        "path": "assets/images/company-logos/parag-parikh-financial-advisory-services-ltd-ppfas.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-153.jpg"
    },
    "indofil": {
        "isin": "INE071I01016",
        "id": "indofil",
        "name": "Indofil Industries Ltd",
        "path": "assets/images/company-logos/indofil-industries-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/b-4.jpg"
    },
    "polymatech": {
        "isin": "INE0OLN01011",
        "id": "polymatech",
        "name": "Polymatech Electronics Ltd",
        "path": "assets/images/company-logos/polymatech-electronics-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-109.jpg"
    },
    "taparia-tools": {
        "isin": "INE614R01014",
        "id": "taparia-tools",
        "name": "Taparia Tools Ltd",
        "path": "assets/images/company-logos/taparia-tools-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-125.jpg"
    },
    "pharmeasy": {
        "isin": "INE0DJ201029",
        "id": "pharmeasy",
        "name": "PharmEasy (API Holdings Pvt Ltd)",
        "path": "assets/images/company-logos/pharmeasy-api-holdings-pvt-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-25.jpg"
    },
    "nayara-energy": {
        "isin": "INE011A01019",
        "id": "nayara-energy",
        "name": "Nayara Energy Ltd",
        "path": "assets/images/company-logos/nayara-energy-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-28.jpg"
    },
    "igx": {
        "isin": "INE0BI301012",
        "id": "igx",
        "name": "Indian Gas Exchange Ltd (IGX)",
        "path": "assets/images/company-logos/indian-gas-exchange-ltd-igx.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-199.jpg"
    },
    "care-health": {
        "isin": "INE119J01011",
        "id": "care-health",
        "name": "Care Health Insurance Ltd",
        "path": "assets/images/company-logos/care-health-insurance-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-1.jpg"
    },
    "hero-fincorp": {
        "isin": "INE957N01016",
        "id": "hero-fincorp",
        "name": "Hero FinCorp Ltd",
        "path": "assets/images/company-logos/hero-fincorp-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-9.jpg"
    },
    "mohan-meakin": {
        "isin": "INE136D01018",
        "id": "mohan-meakin",
        "name": "Mohan Meakin Ltd (Breweries)",
        "path": "assets/images/company-logos/mohan-meakin-ltd-breweries.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-7.jpg"
    },
    "frick-india": {
        "isin": "INE499C01012",
        "id": "frick-india",
        "name": "Frick India Ltd",
        "path": "assets/images/company-logos/frick-india-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-65.jpg"
    },
    "hdfc-securities": {
        "isin": "INE700G01014",
        "id": "hdfc-securities",
        "name": "HDFC Securities Pvt. Ltd.",
        "path": "assets/images/company-logos/hdfc-securities-pvt-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-13.jpg"
    },
    "shakti-infra": {
        "isin": "INE1CNX01019",
        "id": "shakti-infra",
        "name": "Shakti Infra Pvt. Ltd",
        "path": "assets/images/company-logos/shakti-infra-pvt-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-140.jpg"
    },
    "ncl-buildtek": {
        "isin": "INE243S01010",
        "id": "ncl-buildtek",
        "name": "NCL Buildtek Ltd",
        "path": "assets/images/company-logos/ncl-buildtek-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-23.jpg"
    },
    "csk": {
        "isin": "INE852S01026",
        "id": "csk",
        "name": "Chennai Super Kings Cricket Ltd (CSK)",
        "path": "assets/images/company-logos/chennai-super-kings-cricket-ltd-csk.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-14.jpg"
    },
    "bira91": {
        "isin": "INE833U01014",
        "id": "bira91",
        "name": "B9 Bira Beverages Private Limited",
        "path": "assets/images/company-logos/b9-bira-beverages-private-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-16.jpg"
    },
    "merino": {
        "isin": "INE662B01017",
        "id": "merino",
        "name": "Merino Industries Ltd",
        "path": "assets/images/company-logos/merino-industries-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-6.jpg"
    },
    "mkcl": {
        "isin": "INE03KR01016",
        "id": "mkcl",
        "name": "Maharashtra Knowledge Corporation Limited (MKCL)",
        "path": "assets/images/company-logos/maharashtra-knowledge-corporation-limited-mkcl.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-11.jpg"
    },
    "capgemini": {
        "isin": "INE177B01032",
        "id": "capgemini",
        "name": "Capgemini Technology Services India Ltd",
        "path": "assets/images/company-logos/capgemini-technology-services-india-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-12.jpg"
    },
    "cial": {
        "isin": "INE02KH01019",
        "id": "cial",
        "name": "Cochin International Airport Ltd (CIAL)",
        "path": "assets/images/company-logos/cochin-international-airport-ltd-cial.webp",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-18.jpg"
    },
    "midland-micro": {
        "isin": "INE884Q01015",
        "id": "midland-micro",
        "name": "Midland Microfinance Ltd",
        "path": "assets/images/company-logos/midland-microfinance-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-40.jpg"
    },
    "utkarsh-core": {
        "isin": "INE396P01012",
        "id": "utkarsh-core",
        "name": "Utkarsh Core Invest",
        "path": "assets/images/company-logos/utkarsh-core-invest.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-36.jpg"
    },
    "indian-potash": {
        "isin": "INE863S01015",
        "id": "indian-potash",
        "name": "Indian Potash Ltd",
        "path": "assets/images/company-logos/indian-potash-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-20.jpg"
    },
    "versuni": {
        "isin": "INE0FO801019",
        "id": "versuni",
        "name": "Versuni",
        "path": "assets/images/company-logos/versuni.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-110.jpg"
    },
    "assam-carbon": {
        "isin": "INE496C01018",
        "id": "assam-carbon",
        "name": "Assam Carbon Products Ltd",
        "path": "assets/images/company-logos/assam-carbon-products-ltd.webp",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-29.jpg"
    },
    "goodluck-green": {
        "isin": "INE14Z701011",
        "id": "goodluck-green",
        "name": "Goodluck Green Energy Limited",
        "path": "assets/images/company-logos/goodluck-green-energy-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-198.jpg"
    },
    "milton-cycle": {
        "isin": "INE03IE01018",
        "id": "milton-cycle",
        "name": "Milton Cycle Industries Limited",
        "path": "assets/images/company-logos/milton-cycle-industries-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-64.jpg"
    },
    "schneider-electric": {
        "isin": "INE155D01018",
        "id": "schneider-electric",
        "name": "Schneider Electric President Systems Limited",
        "path": "assets/images/company-logos/schneider-electric-president-systems-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-101.jpg"
    },
    "elofic": {
        "isin": "INE02YY01015",
        "id": "elofic",
        "name": "Elofic Industries Ltd",
        "path": "assets/images/company-logos/elofic-industries-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-19.jpg"
    },
    "hella-lighting": {
        "isin": "INE431D01013",
        "id": "hella-lighting",
        "name": "Hella India Lighting Limited",
        "path": "assets/images/company-logos/hella-india-lighting-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-21.jpg"
    },
    "india-carbon": {
        "isin": "INE743B01015",
        "id": "india-carbon",
        "name": "India Carbon Limited",
        "path": "assets/images/company-logos/india-carbon-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-22.jpg"
    },
    "philips-india": {
        "isin": "INE319A01016",
        "id": "philips-india",
        "name": "Philips India Ltd",
        "path": "assets/images/company-logos/philips-india-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-24.jpg"
    },
    "icl-fincorp": {
        "isin": "INE01CY01013",
        "id": "icl-fincorp",
        "name": "ICL Fincorp Limited",
        "path": "assets/images/company-logos/icl-fincorp-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-62.jpg"
    },
    "martin-harris": {
        "isin": "INE03VV01015",
        "id": "martin-harris",
        "name": "Martin and Harris Laboratories Ltd",
        "path": "assets/images/company-logos/martin-and-harris-laboratories-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-27.jpg"
    },
    "rrp-electronics": {
        "isin": "INE0UJK01018",
        "id": "rrp-electronics",
        "name": "RRP Electronics Limited",
        "path": "assets/images/company-logos/rrp-electronics-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-169.jpg"
    },
    "signify": {
        "isin": "INE045U01015",
        "id": "signify",
        "name": "Signify Innovation India Ltd",
        "path": "assets/images/company-logos/signify-innovation-india-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-33.jpg"
    },
    "gh2-solar": {
        "isin": "INE1FAE01019",
        "id": "gh2-solar",
        "name": "GH2 Solar Ltd",
        "path": "assets/images/company-logos/gh2-solar-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/b2-2.jpg"
    },
    "san-eng": {
        "isin": "INE031H01012",
        "id": "san-eng",
        "name": "SAN Engineering & Locomotive Co. Limited",
        "path": "assets/images/company-logos/san-engineering-and-locomotive-co-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-34.jpg"
    },
    "fino-paytech": {
        "isin": "INE511I01011",
        "id": "fino-paytech",
        "name": "Fino Pay Tech Ltd",
        "path": "assets/images/company-logos/fino-pay-tech-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-63.jpg"
    },
    "ramaraju-mills": {
        "isin": "INE328E01027",
        "id": "ramaraju-mills",
        "name": "Ramaraju Surgical Cotton Mills Limited",
        "path": "assets/images/company-logos/ramaraju-surgical-cotton-mills-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-37.jpg"
    },
    "roop-ultrasonix": {
        "isin": "INE01QU01011",
        "id": "roop-ultrasonix",
        "name": "Roop Ultrasonix Ltd",
        "path": "assets/images/company-logos/roop-ultrasonix-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-38.jpg"
    },
    "sri-vishnu-shankar": {
        "isin": "INE365Z01016",
        "id": "sri-vishnu-shankar",
        "name": "Sri Vishnu Shankar Mill Limited",
        "path": "assets/images/company-logos/sri-vishnu-shankar-mill-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-39.jpg"
    },
    "mil-industries": {
        "isin": "INE651L01019",
        "id": "mil-industries",
        "name": "MIL Industries Limited",
        "path": "assets/images/company-logos/mil-industries-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-41.jpg"
    },
    "lava-intl": {
        "isin": "INE745X01022",
        "id": "lava-intl",
        "name": "Lava International Ltd",
        "path": "assets/images/company-logos/lava-international-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-42.jpg"
    },
    "hicks-thermometers": {
        "isin": "INE923S01017",
        "id": "hicks-thermometers",
        "name": "Hicks Thermometers (India) Ltd",
        "path": "assets/images/company-logos/hicks-thermometers-india-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-44.jpg"
    },
    "cs-electric": {
        "isin": "INE052F01012",
        "id": "cs-electric",
        "name": "C&S Electric Limited",
        "path": "assets/images/company-logos/c-and-s-electric-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-46.jpg"
    },
    "empire-spices": {
        "isin": "INE041101010",
        "id": "empire-spices",
        "name": "Empire Spices & Foods Limited",
        "path": "assets/images/company-logos/empire-spices-and-foods-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-47.jpg"
    },
    "inox-leasing": {
        "isin": "INE608E01014",
        "id": "inox-leasing",
        "name": "Inox Leasing & Finance Ltd",
        "path": "assets/images/company-logos/inox-leasing-and-finance-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-48.jpg"
    },
    "kannur-airport": {
        "isin": "INE02Y401013",
        "id": "kannur-airport",
        "name": "Kannur International Airport Ltd",
        "path": "assets/images/company-logos/kannur-international-airport-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-49.jpg"
    },
    "mohindra-fasteners": {
        "isin": "INE705H01011",
        "id": "mohindra-fasteners",
        "name": "Mohindra Fasteners Limited",
        "path": "assets/images/company-logos/mohindra-fasteners-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-50.jpg"
    },
    "digvijay-finlease": {
        "isin": "INE01US01017",
        "id": "digvijay-finlease",
        "name": "Digvijay Finlease Ltd",
        "path": "assets/images/company-logos/digvijay-finlease-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-61.jpg"
    },
    "zepto": {
        "isin": "INE143401029",
        "id": "zepto",
        "name": "Zepto Ltd",
        "path": "assets/images/company-logos/zepto-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-168.jpg"
    },
    "boat": {
        "isin": "INE03AV01027",
        "id": "boat",
        "name": "Imagine Marketing Limited (boAt)",
        "path": "assets/images/company-logos/imagine-marketing-limited-boat.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-117.jpg"
    },
    "matrix-gas": {
        "isin": "INE0PO201010",
        "id": "matrix-gas",
        "name": "Matrix Gas & Renewables Ltd",
        "path": "assets/images/company-logos/matrix-gas-and-renewables-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-118.jpg"
    },
    "onix-renewable": {
        "isin": "INE0TG701015",
        "id": "onix-renewable",
        "name": "Onix Renewable Ltd",
        "path": "assets/images/company-logos/onix-renewable-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-120.jpg"
    },
    "big-basket": {
        "isin": "INE058T01010",
        "id": "big-basket",
        "name": "BigBasket Enterprises Ltd",
        "path": "assets/images/company-logos/bigbasket-enterprises-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-141.jpg"
    },
    "alternicq": {
        "isin": "INE435H01023",
        "id": "alternicq",
        "name": "Alternicq Ltd",
        "path": "assets/images/company-logos/alternicq-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-229.jpg"
    },
    "ring-plus-aqua": {
        "isin": "INE093H01012",
        "id": "ring-plus-aqua",
        "name": "Ring Plus Aqua Limited",
        "path": "assets/images/company-logos/ring-plus-aqua-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-133.jpg"
    },
    "carrier-aircon": {
        "isin": "INE040I01011",
        "id": "carrier-aircon",
        "name": "Carrier Aircon & Refrigeration Ltd",
        "path": "assets/images/company-logos/carrier-aircon-and-refrigeration-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-76.jpg"
    },
    "bvg-india": {
        "isin": "INE257H01021",
        "id": "bvg-india",
        "name": "BVG India Limited",
        "path": "assets/images/company-logos/bvg-india-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-74.jpg"
    },
    "muthoot-fincorp": {
        "isin": "INE549K01025",
        "id": "muthoot-fincorp",
        "name": "Muthoot Fincorp Ltd",
        "path": "assets/images/company-logos/muthoot-fincorp-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-200.jpg"
    },
    "sunday-proptech": {
        "isin": "INE1DBV01024",
        "id": "sunday-proptech",
        "name": "Sunday Proptech Limited",
        "path": "assets/images/company-logos/sunday-proptech-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-156.jpg"
    },
    "india-gold": {
        "isin": "INE0TC001022",
        "id": "india-gold",
        "name": "India Gold Metaverse Ltd",
        "path": "assets/images/company-logos/india-gold-metaverse-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-155.jpg"
    },
    "honeywell-electrical": {
        "isin": "INE848Y01014",
        "id": "honeywell-electrical",
        "name": "Honeywell Electrical Devices & Systems India Ltd",
        "path": "assets/images/company-logos/honeywell-electrical-devices-and-systems-india-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-157.jpg"
    },
    "kineco": {
        "isin": "INE139Y01018",
        "id": "kineco",
        "name": "Kineco Ltd",
        "path": "assets/images/company-logos/kineco-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-158.jpg"
    },
    "ask-investment": {
        "isin": "INE925L01025",
        "id": "ask-investment",
        "name": "ASK Investment Managers Ltd",
        "path": "assets/images/company-logos/ask-investment-managers-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-159.jpg"
    },
    "royalcare": {
        "isin": "INE02C801010",
        "id": "royalcare",
        "name": "Royalcare Super Speciality Hospital Limited",
        "path": "assets/images/company-logos/royalcare-super-speciality-hospital-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-161.jpg"
    },
    "furlenco": {
        "isin": "INE467V01019",
        "id": "furlenco",
        "name": "House of Kieraya Limited (Furlenco)",
        "path": "assets/images/company-logos/house-of-kieraya-limited-furlenco.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-162.jpg"
    },
    "jupiter-intl": {
        "isin": "INE467C01027",
        "id": "jupiter-intl",
        "name": "Jupiter International Limited",
        "path": "assets/images/company-logos/jupiter-international-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-164.jpg"
    },
    "axles-india": {
        "isin": "INE701C01011",
        "id": "axles-india",
        "name": "Axles India Limited",
        "path": "assets/images/company-logos/axles-india-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-70.jpg"
    },
    "prisma-global": {
        "isin": "INE0B2O01014",
        "id": "prisma-global",
        "name": "Prisma Global Limited (Prisma AI)",
        "path": "assets/images/company-logos/prisma-global-limited-prisma-ai.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-167.jpg"
    },
    "veeda-clinical": {
        "isin": "INE01HQ01026",
        "id": "veeda-clinical",
        "name": "Veeda Clinical Research Limited",
        "path": "assets/images/company-logos/veeda-clinical-research-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-175.jpg"
    },
    "india-exposition": {
        "isin": "INE01JH01021",
        "id": "india-exposition",
        "name": "India Exposition Mart (IEML)",
        "path": "assets/images/company-logos/india-exposition-mart-ieml.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-176.jpg"
    },
    "ikf-finance": {
        "isin": "INE859C01033",
        "id": "ikf-finance",
        "name": "IKF Finance Ltd",
        "path": "assets/images/company-logos/ikf-finance-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-174.jpg"
    },
    "ncl-holdings": {
        "isin": "INE06DT01010",
        "id": "ncl-holdings",
        "name": "NCL Holdings (A&S) Limited",
        "path": "assets/images/company-logos/ncl-holdings-a-and-s-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-171.jpg"
    },
    "gfcl-ev": {
        "isin": "INE0KA501014",
        "id": "gfcl-ev",
        "name": "GFCL EV Products Limited",
        "path": "assets/images/company-logos/gfcl-ev-products-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-181.jpg"
    },
    "manipal-housing": {
        "isin": "INE03Y801013",
        "id": "manipal-housing",
        "name": "Manipal Housing Finance Syndicate Limited",
        "path": "assets/images/company-logos/manipal-housing-finance-syndicate-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-182.jpg"
    },
    "63sats": {
        "isin": "INE1JOJ01011",
        "id": "63sats",
        "name": "63SATS Cybertech Limited",
        "path": "assets/images/company-logos/63sats-cybertech-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-183.jpg"
    },
    "berar-finance": {
        "isin": "INE998Y01017",
        "id": "berar-finance",
        "name": "Berar Finance Limited",
        "path": "assets/images/company-logos/berar-finance-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-184.jpg"
    },
    "madhur-iron": {
        "isin": "INE0TO301014",
        "id": "madhur-iron",
        "name": "Madhur Iron & Steel India Limited",
        "path": "assets/images/company-logos/madhur-iron-and-steel-india-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-185.jpg"
    },
    "rkb-global": {
        "isin": "INE028W01017",
        "id": "rkb-global",
        "name": "RKB Global Limited",
        "path": "assets/images/company-logos/rkb-global-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-203.jpg"
    },
    "prabhudas-lilladher": {
        "isin": "INE894K01025",
        "id": "prabhudas-lilladher",
        "name": "Prabhudas Lilladher Advisory Services Ltd (PL Capital)",
        "path": "assets/images/company-logos/prabhudas-lilladher-advisory-services-ltd-pl-capital.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-204.jpg"
    },
    "inox-neo": {
        "isin": "INE1G8T01014",
        "id": "inox-neo",
        "name": "Inox Neo Energies Limited",
        "path": "assets/images/company-logos/inox-neo-energies-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-205.jpg"
    },
    "goldi-solar": {
        "isin": "INE191G01027",
        "id": "goldi-solar",
        "name": "Goldi Solar Limited",
        "path": "assets/images/company-logos/goldi-solar-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-206.jpg"
    },
    "sk-finance": {
        "isin": "INE124N01039",
        "id": "sk-finance",
        "name": "SK Finance Limited",
        "path": "assets/images/company-logos/sk-finance-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-207.jpg"
    },
    "inox-air-products": {
        "isin": "INE321A01020",
        "id": "inox-air-products",
        "name": "Inox Air Products Limited",
        "path": "assets/images/company-logos/inox-air-products-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-208.jpg"
    },
    "jsr-dynamics": {
        "isin": "INE0JFD01014",
        "id": "jsr-dynamics",
        "name": "JSR Dynamics Limited",
        "path": "assets/images/company-logos/jsr-dynamics-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-209.jpg"
    },
    "hindon-mercantile": {
        "isin": "INE08GI01012",
        "id": "hindon-mercantile",
        "name": "Hindon Mercantile Limited",
        "path": "assets/images/company-logos/hindon-mercantile-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-213.jpg"
    },
    "insolare": {
        "isin": "INE0TSJ01021",
        "id": "insolare",
        "name": "InSolare Energy Limited",
        "path": "assets/images/company-logos/insolare-energy-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-218.jpg"
    },
    "garuda-aerospace": {
        "isin": "INE0REL01021",
        "id": "garuda-aerospace",
        "name": "Garuda Aerospace Limited",
        "path": "assets/images/company-logos/garuda-aerospace-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-219.jpg"
    },
    "s3v-vascular": {
        "isin": "INE0HGT01012",
        "id": "s3v-vascular",
        "name": "S3V Vascular Technologies Limited",
        "path": "assets/images/company-logos/s3v-vascular-technologies-limited.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-230.jpg"
    },
    "mtandt-rentals": {
        "isin": "INE0BC201010",
        "id": "mtandt-rentals",
        "name": "Mtandt Rentals Ltd",
        "path": "assets/images/company-logos/mtandt-rentals-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-231.jpg"
    },
    "indusind-general": {
        "isin": "INE124D01014",
        "id": "indusind-general",
        "name": "IndusInd General Insurance Company Ltd",
        "path": "assets/images/company-logos/indusind-general-insurance-company-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-232.jpg"
    },
    "shaya-polymers": {
        "isin": "INE0QHS01013",
        "id": "shaya-polymers",
        "name": "Shaya Polymers Ltd",
        "path": "assets/images/company-logos/shaya-polymers-ltd.jpg",
        "sourceUrl": "https://www.meeraassociates.co.in/assets/images/unlisted-shares/us-237.jpg"
    }
};

    function escapeAttr(str) {
        return String(str == null ? '' : str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    function detectBasePath(explicitBase) {
        if (typeof explicitBase === 'string') return explicitBase;
        if (typeof window !== 'undefined' && window.location && /\/scripts\/[^/]+\//.test(window.location.pathname)) {
            return '../../';
        }
        return '';
    }

    function normalizeKey(name) {
        return String(name || '')
            .toLowerCase()
            .replace(/\b(limited|ltd|private|pvt)\b/g, '')
            .replace(/[^a-z0-9]/g, '');
    }

    function getEntry(keyOrOpts) {
        if (!keyOrOpts) return null;
        if (typeof keyOrOpts === 'string') {
            const upper = keyOrOpts.trim().toUpperCase();
            if (COMPANY_LOGOS_BY_ISIN[upper]) return COMPANY_LOGOS_BY_ISIN[upper];
            const lower = keyOrOpts.trim().toLowerCase();
            if (COMPANY_LOGOS_BY_ID[lower]) return COMPANY_LOGOS_BY_ID[lower];
            const norm = normalizeKey(keyOrOpts);
            if (norm) {
                return Object.values(COMPANY_LOGOS_BY_ISIN).find(e => normalizeKey(e.name) === norm) || null;
            }
            return null;
        }
        const isin = (keyOrOpts.isin || '').trim().toUpperCase();
        if (isin && COMPANY_LOGOS_BY_ISIN[isin]) return COMPANY_LOGOS_BY_ISIN[isin];
        const id = (keyOrOpts.id || '').trim().toLowerCase();
        if (id && COMPANY_LOGOS_BY_ID[id]) return COMPANY_LOGOS_BY_ID[id];
        if (keyOrOpts.name) {
            const norm = normalizeKey(keyOrOpts.name);
            if (norm) return Object.values(COMPANY_LOGOS_BY_ISIN).find(e => normalizeKey(e.name) === norm) || null;
        }
        return null;
    }

    function getSrc(keyOrOpts, basePath) {
        const entry = getEntry(keyOrOpts);
        if (!entry || !entry.path) return null;
        const prefix = detectBasePath(basePath);
        return prefix + entry.path.replace(/^\/+/, '');
    }

    function getInitials(name) {
        const words = String(name || 'CO').replace(/[^a-zA-Z0-9\s]/g, ' ').trim().split(/\s+/).filter(Boolean);
        return words.length >= 2 ? (words[0][0] + words[1][0]).toUpperCase() : (words[0] || 'CO').slice(0, 2).toUpperCase();
    }

    /**
     * Renders a standardized CompanyLogo HTML element.
     * Variants: 'card' | 'table' | 'sidebar' | 'chat' | 'modal'
     */
    function renderHtml(opts) {
        const cfg = opts || {};
        const entry = getEntry(cfg);
        const name = cfg.name || (entry && entry.name) || 'Company';
        const variant = cfg.variant || 'card';
        const src = getSrc(cfg, cfg.basePath);
        const alt = escapeAttr(cfg.alt || (name + ' Official Logo'));

        if (!src) {
            return '<span class="company-logo-missing company-logo-missing--' + escapeAttr(variant) + '" title="' + alt + '">' + escapeAttr(getInitials(name)) + '</span>';
        }

        const extraClass = cfg.imgClass ? ' ' + escapeAttr(cfg.imgClass) : '';
        return '<img src="' + escapeAttr(src) + '" alt="' + alt + '" class="company-logo-img company-logo-img--' + escapeAttr(variant) + extraClass + '" loading="lazy" decoding="async" data-company-logo-isin="' + escapeAttr((entry && entry.isin) || cfg.isin || '') + '">';
    }

    /**
     * Hydrates any [data-company-logo-isin] elements inside root.
     */
    function hydrateAll(root) {
        if (typeof document === 'undefined') return;
        const scope = root || document;
        const basePath = detectBasePath();
        scope.querySelectorAll('img[data-company-logo-isin]').forEach(img => {
            const isin = img.getAttribute('data-company-logo-isin');
            const entry = getEntry({ isin });
            if (entry && entry.path) {
                const expectedSrc = basePath + entry.path.replace(/^\/+/, '');
                if (img.getAttribute('src') !== expectedSrc) {
                    img.setAttribute('src', expectedSrc);
                }
                if (!img.getAttribute('alt')) {
                    img.setAttribute('alt', entry.name + ' Official Logo');
                }
                if (!img.getAttribute('loading')) {
                    img.setAttribute('loading', 'lazy');
                }
            }
        });
    }

    const api = {
        byIsin: COMPANY_LOGOS_BY_ISIN,
        byId: COMPANY_LOGOS_BY_ID,
        getEntry,
        getSrc,
        renderHtml,
        hydrateAll
    };

    global.CompanyLogo = api;

    if (typeof document !== 'undefined') {
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => hydrateAll(document));
        } else {
            hydrateAll(document);
        }
    }
})(typeof window !== 'undefined' ? window : globalThis);
