/**
 * VERDANA HOUSE — Interactive ArchViz Building Explorer Dataset
 * Calibrated directly to all 8 renders in the project folder:
 *   Full Building Orbit: 1.jpeg, 2.jpeg, 3.jpeg
 *   Architectural Close-Ups: p3.jpeg, p4.jpeg, p5.png, p6.png, p7.png
 */

window.ARCHVIZ_DATA = {
  project: {
    name: "ARCHITECTURAL PROJECT",
    subtitle: "Botanical Courtyard & Terrace Residences",
    location: "Parkland Crescent · Botanical Quarter",
    architect: "SAURAV RAWAT",
    completion: "Q4 2027",
    totalResidences: 24,
    availableResidences: 15
  },

  // Ordered top-to-bottom physically (Crown -> Lower Ground)
  floors: [
    {
      id: "RF",
      code: "RF",
      shortLabel: "Crown",
      numberLabel: "ROOF",
      name: "Crown & Rooftop Sanctuary",
      tagline: "Communal vine-draped pergola lounge, al fresco dining table & terracotta roof crown",
      category: "amenities",
      elevation: "+17.80m",
      ceilingHeight: "Open Sky / 3.4m Pergola",
      totalUnitsLabel: "3 Sanctuary Zones",
      availabilityLabel: "Residents' Exclusive",
      availableCount: null,
      areaRange: "380 m² Landscaped Deck",
      botanicalEdge: "Mature Olive & Vine Canopy",
      aspect: "360° Treetop & Parkland",
      accent: "#D99B66",
      description:
        "Tucked discreetly behind handmade Mediterranean terracotta roof pitches, the Crown Sanctuary offers an intimate elevated garden exclusively for residents—complete with a western red cedar pergola draped in wisteria, a 12-seat solid teak harvest table, and mature canopy trees.",
      highlights: [
        "Artisanal kiln-fired barrel terracotta roof tiles with deep acoustic & thermal overhang",
        "Vine-draped Western Red Cedar pergola framing sunset treetop views",
        "12-seat outdoor dining pavilion with integrated travertine wet bar & grill",
        "Recessed acoustic lift core & concealed solar-thermal crown array"
      ],
      materials: [
        { name: "Terracotta Barrel Tile", tone: "#B56345", note: "Hand-pressed clay roof crown" },
        { name: "Western Red Cedar", tone: "#9A6B47", note: "Oiled timber soffits & pergola" },
        { name: "Honed Travertine", tone: "#DED5C5", note: "Slip-resistant rooftop pavers" },
        { name: "Wisteria & Olive", tone: "#6E8464", note: "Drought-resilient canopy flora" }
      ],
      gallery: [
        { viewId: "aerial", src: "3.jpeg", caption: "Aerial view into the central vine pergola & communal rooftop dining deck" },
        { viewId: "skylawns", src: "p3.jpeg", caption: "Artisanal terracotta roof pitch interlocking with upper sky-gardens" },
        { viewId: "elevation", src: "2.jpeg", caption: "Symmetrical terracotta roof profile & central crown pavilion" }
      ],
      planSuites: [
        {
          id: "RF-A",
          code: "ZONE A",
          name: "Wisteria Pergola Lounge",
          type: "Amenity Lounge",
          beds: "Pergola",
          baths: "Daybeds",
          internalSqm: 0,
          externalSqm: 145,
          aspect: "North-West Sunset",
          status: "Resident Amenity",
          price: "Included",
          rect: { x: 24, y: 22, w: 155, h: 116 }
        },
        {
          id: "RF-B",
          code: "ZONE B",
          name: "Al Fresco Harvest Pavilion",
          type: "Outdoor Dining",
          beds: "12-Seat",
          baths: "Wet Bar",
          internalSqm: 24,
          externalSqm: 118,
          aspect: "North-East Canopy",
          status: "Resident Amenity",
          price: "Included",
          rect: { x: 192, y: 22, w: 184, h: 116 }
        },
        {
          id: "RF-C",
          code: "ZONE C",
          name: "Botanical Viewing Walk",
          type: "Sky Garden",
          beds: "360°",
          baths: "Lobby Lift",
          internalSqm: 18,
          externalSqm: 95,
          aspect: "South-East Park",
          status: "Resident Amenity",
          price: "Direct Lift Access",
          rect: { x: 24, y: 150, w: 352, h: 48 }
        }
      ]
    },
    {
      id: "L4",
      code: "PH",
      shortLabel: "Penthouse",
      numberLabel: "LVL 04",
      name: "Timber-Soffit Sky Penthouses",
      tagline: "Full-wing crown penthouses beneath warm cedar soffits with wrap-around sky lawns",
      category: "penthouse",
      elevation: "+14.20m",
      ceilingHeight: "3.45m Clear to Cedar Soffit",
      totalUnitsLabel: "3 Sky Penthouses",
      availabilityLabel: "2 Available · 1 Reserved",
      availableCount: 2,
      areaRange: "245 – 340 m² Total",
      botanicalEdge: "78 lin. m Wrap-Around Planters",
      aspect: "Triple-Aspect Panorama",
      accent: "#E6C187",
      description:
        "Sheltered beneath sweeping timber-lined roof eaves, the Level 04 Penthouses merge indoor living rooms with private turfed sky-lawns and sculpted rounded corner balconies. Full-height minimalist bronze glazing retracts completely into pocket walls.",
      highlights: [
        "Continuous Western Red Cedar timber soffits extending seamlessly from interior ceiling to eaves",
        "Private elevated sky-lawn garden with mature potted olive trees and sun-lounger deck",
        "Sculpted radiused cantilevered planters overflowing with lavender and trailing rosemary",
        "Private key-locked lift arrival directly into travertine penthouse gallery foyers"
      ],
      materials: [
        { name: "Cedar Soffit Lining", tone: "#A7744C", note: "Acoustic slatted eaves" },
        { name: "Coastal Lime Stucco", tone: "#EAE3D6", note: "Hand-troweled mineral render" },
        { name: "Anodized Bronze Mullion", tone: "#383431", note: "Thermally broken minimal frames" },
        { name: "Private Sky-Turf", tone: "#678055", note: "Sub-irrigated deep-soil lawn" }
      ],
      gallery: [
        { viewId: "skylawns", src: "p3.jpeg", caption: "Close-up of Penthouse private sky-lawn & curved lavender corner terrace" },
        { viewId: "westwing", src: "p4.jpeg", caption: "Golden-hour sunlight across cedar eaves & cantilevered penthouse planters" },
        { viewId: "corner", src: "1.jpeg", caption: "Signature corner penthouse terrace with mature corner tree & timber soffits" }
      ],
      planSuites: [
        {
          id: "PH-01",
          code: "PH 01",
          name: "West Canopy Grand Penthouse",
          type: "4 Bed + Study Sky-Lawn",
          beds: "4 Bed",
          baths: "4.5 Bath",
          internalSqm: 238,
          externalSqm: 102,
          aspect: "North / West / South",
          status: "Available",
          price: "$4,850,000",
          rect: { x: 20, y: 20, w: 122, h: 178 }
        },
        {
          id: "PH-02",
          code: "PH 02",
          name: "Parkland Crown Residence",
          type: "3 Bed + Retreat",
          beds: "3 Bed",
          baths: "3.5 Bath",
          internalSqm: 192,
          externalSqm: 58,
          aspect: "North Parkland",
          status: "Reserved",
          price: "$3,790,000",
          rect: { x: 152, y: 20, w: 96, h: 178 }
        },
        {
          id: "PH-03",
          code: "PH 03",
          name: "East Sunset Corner Penthouse",
          type: "3 Bed + Sky Lounge",
          beds: "3 Bed",
          baths: "3.5 Bath",
          internalSqm: 215,
          externalSqm: 86,
          aspect: "North / East / South",
          status: "Available",
          price: "$4,290,000",
          rect: { x: 258, y: 20, w: 122, h: 178 }
        }
      ]
    },
    {
      id: "L3",
      code: "L3",
      shortLabel: "Level 03",
      numberLabel: "LVL 03",
      name: "Canopy Horizon Residences",
      tagline: "Elevated corner lounge terraces overlooking double-height botanical sky-courts",
      category: "suites",
      elevation: "+10.80m",
      ceilingHeight: "3.15m Clear",
      totalUnitsLabel: "5 Boutique Residences",
      availabilityLabel: "3 Available · 2 Reserved",
      availableCount: 3,
      areaRange: "156 – 228 m² Total",
      botanicalEdge: "64 lin. m Cascading Planters",
      aspect: "Tree-Canopy Horizon",
      accent: "#C9B68E",
      description:
        "Positioned right at the upper tree-canopy datum, Level 03 residences enjoy dramatic overlooks down into the building's double-height sky-court tree atriums while projecting outward with deep outdoor living rooms.",
      highlights: [
        "Deep cantilevered corner outdoor lounge rooms sized for full modular sofa settings",
        "Visual connection into the double-height Level 02 sky-court canopy crowns",
        "Integrated automatic drip-fertigation within sculpted concrete perimeter troughs",
        "Cross-ventilated dual-aspect floorplates with recessed solar-shading loggias"
      ],
      materials: [
        { name: "Ivory Mineral Stucco", tone: "#EFEAE0", note: "Radiused monolithic slab fascia" },
        { name: "European Oak Flooring", tone: "#C39E74", note: "Wide-plank brushed interior boards" },
        { name: "Graphite Steel Balustrade", tone: "#303330", note: "Fine architectural rod detailing" },
        { name: "Trailing Star Jasmine", tone: "#5E7B56", note: "Evergreen fragrant spill planting" }
      ],
      gallery: [
        { viewId: "core", src: "p5.png", caption: "Upper cantilevered rounded balconies framing expansive living room glazing" },
        { viewId: "eastcorner", src: "p6.png", caption: "Sun-dappled Level 03 corner balcony & botanical trough detailing" },
        { viewId: "skylawns", src: "p3.jpeg", caption: "Corner outdoor sofa lounge terrace overlooking the parkland street" }
      ],
      planSuites: [
        {
          id: "301",
          code: "SUITE 301",
          name: "West Canopy Corner 3BR",
          type: "3 Bed Corner",
          beds: "3 Bed",
          baths: "2.5 Bath",
          internalSqm: 162,
          externalSqm: 54,
          aspect: "North-West Corner",
          status: "Available",
          price: "$2,890,000",
          rect: { x: 20, y: 20, w: 94, h: 178 }
        },
        {
          id: "302",
          code: "SUITE 302",
          name: "Atrium Overlook 2BR",
          type: "2 Bed + Study",
          beds: "2 Bed",
          baths: "2 Bath",
          internalSqm: 124,
          externalSqm: 32,
          aspect: "North Sky-Court",
          status: "Available",
          price: "$1,980,000",
          rect: { x: 122, y: 20, w: 66, h: 178 }
        },
        {
          id: "303",
          code: "SUITE 303",
          name: "Central Park Suite",
          type: "2 Bed Parkland",
          beds: "2 Bed",
          baths: "2 Bath",
          internalSqm: 128,
          externalSqm: 30,
          aspect: "North Elevation",
          status: "Reserved",
          price: "$2,050,000",
          rect: { x: 196, y: 20, w: 66, h: 178 }
        },
        {
          id: "304",
          code: "SUITE 304",
          name: "East Lounge Corner 3BR",
          type: "3 Bed + Outdoor Lounge",
          beds: "3 Bed",
          baths: "3 Bath",
          internalSqm: 170,
          externalSqm: 58,
          aspect: "North-East Corner",
          status: "Available",
          price: "$3,120,000",
          rect: { x: 270, y: 20, w: 110, h: 178 }
        }
      ]
    },
    {
      id: "L2",
      code: "L2",
      shortLabel: "Level 02",
      numberLabel: "LVL 02",
      name: "Botanical Sky-Court Residences",
      tagline: "Signature double-height terrace tree courts & sculpted bougainvillea juliet planters",
      category: "suites",
      elevation: "+7.40m",
      ceilingHeight: "3.15m (6.5m Sky-Court Void)",
      totalUnitsLabel: "6 Boutique Residences",
      availabilityLabel: "4 Available · 2 Reserved",
      availableCount: 4,
      areaRange: "138 – 214 m² Total",
      botanicalEdge: "2 Double-Height Tree Courts",
      aspect: "Parkland & Atrium",
      accent: "#9AC29A",
      description:
        "The architectural heart of Verdana House. Level 02 hosts two dramatic double-height recessed sky-courts where full-sized specimen trees grow directly from structural deep-soil planters, paired with curved juliet planter boxes spilling vibrant bougainvillea.",
      highlights: [
        "Double-height 6.5m outdoor atrium terraces housing mature 4.5m specimen canopy trees",
        "Cantilevered rounded juliet planters dressed in cascading pink bougainvillea & ferns",
        "Floor-to-ceiling acoustic glazing framing private woodland views from every living room",
        "Warm architectural wall sconces creating an intimate residential glow at dusk"
      ],
      materials: [
        { name: "Sculpted Curved Stucco", tone: "#F0ECE3", note: "Seamless monolithic curved planters" },
        { name: "Bougainvillea & Fern", tone: "#B85C74", note: "Seasonal flowering botanical spill" },
        { name: "Natural Limestone", tone: "#D8D0C1", note: "Interior-to-terrace threshold stone" },
        { name: "Warm Brass Sconces", tone: "#C89D66", note: "2700K architectural facade wash" }
      ],
      gallery: [
        { viewId: "planterdetail", src: "p7.png", caption: "Sculpted curved Level 02 juliet planter & warm interior bedroom suite" },
        { viewId: "eastcorner", src: "p6.png", caption: "Double-height terrace tree & stepped botanical balconies on Level 02" },
        { viewId: "elevation", src: "2.jpeg", caption: "Twin symmetrical double-height tree courts anchoring the Level 02 facade" }
      ],
      planSuites: [
        {
          id: "201",
          code: "SUITE 201",
          name: "West Bougainvillea Corner",
          type: "3 Bed Corner",
          beds: "3 Bed",
          baths: "2.5 Bath",
          internalSqm: 158,
          externalSqm: 46,
          aspect: "South-West Corner",
          status: "Available",
          price: "$2,640,000",
          rect: { x: 20, y: 20, w: 84, h: 178 }
        },
        {
          id: "202",
          code: "SUITE 202",
          name: "West Sky-Court Tree Suite",
          type: "2 Bed Double-Height Court",
          beds: "2 Bed",
          baths: "2 Bath",
          internalSqm: 122,
          externalSqm: 48,
          aspect: "North Tree Atrium",
          status: "Available",
          price: "$2,190,000",
          rect: { x: 112, y: 20, w: 84, h: 178 }
        },
        {
          id: "203",
          code: "SUITE 203",
          name: "East Sky-Court Tree Suite",
          type: "2 Bed Double-Height Court",
          beds: "2 Bed",
          baths: "2 Bath",
          internalSqm: 124,
          externalSqm: 50,
          aspect: "North Tree Atrium",
          status: "Reserved",
          price: "$2,220,000",
          rect: { x: 204, y: 20, w: 84, h: 178 }
        },
        {
          id: "204",
          code: "SUITE 204",
          name: "East Juliet Terrace 3BR",
          type: "3 Bed Corner",
          beds: "3 Bed",
          baths: "2.5 Bath",
          internalSqm: 164,
          externalSqm: 50,
          aspect: "North-East Corner",
          status: "Available",
          price: "$2,750,000",
          rect: { x: 296, y: 20, w: 84, h: 178 }
        }
      ]
    },
    {
      id: "L1",
      code: "L1",
      shortLabel: "Level 01",
      numberLabel: "LVL 01",
      name: "Promenade Ribbon Residences",
      tagline: "Continuous wrap-around landscaped terrace datum directly above the brick colonnade",
      category: "suites",
      elevation: "+4.10m",
      ceilingHeight: "3.10m Clear",
      totalUnitsLabel: "6 Promenade Suites",
      availabilityLabel: "4 Available · 2 Reserved",
      availableCount: 4,
      areaRange: "132 – 210 m² Total",
      botanicalEdge: "92 lin. m Continuous Planter",
      aspect: "Street Canopy & Park Walk",
      accent: "#DEC49A",
      description:
        "Marking the architectural transition where fluted red brick meets warm coastal stucco, Level 01 features the building's grandest continuous wrap-around planter ribbon—creating expansive al fresco entertaining decks with festoon-lit corner lounges.",
      highlights: [
        "92-metre uninterrupted botanical planter datum wrapping all four elevations",
        "Expansive corner entertaining terrace featuring mature potted canopy tree & bistro seating",
        "Direct eye-level immersion within surrounding street trees and manicured parklands",
        "Deep recessed dining loggias offering year-round weather protection"
      ],
      materials: [
        { name: "Stucco / Brick Datum", tone: "#DFD7C8", note: "Crisp architectural shadow-gap reveal" },
        { name: "Fluted Terracotta Spandrel", tone: "#A34832", note: "Tactile ribbed ceramic soffit transition" },
        { name: "honed Travertine Deck", tone: "#D7CEBE", note: "Flush threshold indoor-outdoor paving" },
        { name: "Monstera & Native Grasses", tone: "#4F7048", note: "Lush multi-layered privacy planting" }
      ],
      gallery: [
        { viewId: "planterdetail", src: "p7.png", caption: "Intimate detail of Level 01 wrap-around botanical balustrade & corner tree" },
        { viewId: "core", src: "p5.png", caption: "Level 01 lush tropical terrace hovering above the fluted terracotta podium" },
        { viewId: "corner", src: "1.jpeg", caption: "Festoon-lit corner gathering terrace at dusk on Level 01" }
      ],
      planSuites: [
        {
          id: "101",
          code: "SUITE 101",
          name: "Corner Festoon Terrace 3BR",
          type: "3 Bed Entertainer",
          beds: "3 Bed",
          baths: "2.5 Bath",
          internalSqm: 154,
          externalSqm: 56,
          aspect: "South-West Corner",
          status: "Available",
          price: "$2,490,000",
          rect: { x: 20, y: 20, w: 92, h: 178 }
        },
        {
          id: "102",
          code: "SUITE 102",
          name: "Promenade Loggia 2BR",
          type: "2 Bed Loggia",
          beds: "2 Bed",
          baths: "2 Bath",
          internalSqm: 112,
          externalSqm: 28,
          aspect: "North Parkland",
          status: "Reserved",
          price: "$1,760,000",
          rect: { x: 120, y: 20, w: 76, h: 178 }
        },
        {
          id: "103",
          code: "SUITE 103",
          name: "Parkland Promenade 2BR",
          type: "2 Bed Loggia",
          beds: "2 Bed",
          baths: "2 Bath",
          internalSqm: 115,
          externalSqm: 30,
          aspect: "North Parkland",
          status: "Available",
          price: "$1,810,000",
          rect: { x: 204, y: 20, w: 76, h: 178 }
        },
        {
          id: "104",
          code: "SUITE 104",
          name: "East Sun-Lounger 3BR",
          type: "3 Bed Deep Deck",
          beds: "3 Bed",
          baths: "2.5 Bath",
          internalSqm: 150,
          externalSqm: 58,
          aspect: "North-East Corner",
          status: "Available",
          price: "$2,540,000",
          rect: { x: 288, y: 20, w: 92, h: 178 }
        }
      ]
    },
    {
      id: "G",
      code: "G",
      shortLabel: "Ground",
      numberLabel: "GROUND",
      name: "Brick Colonnade Garden Residences",
      tagline: "Hand-laid & fluted terracotta brick courtyard homes with hedged private garden terraces",
      category: "garden",
      elevation: "+1.20m",
      ceilingHeight: "3.30m Colonnade",
      totalUnitsLabel: "4 Courtyard Homes",
      availabilityLabel: "2 Available · 2 Reserved",
      availableCount: 2,
      areaRange: "168 – 252 m² Total",
      botanicalEdge: "Private Hedged Courtyards",
      aspect: "Elevated Park & Garden",
      accent: "#C97559",
      description:
        "Elevated half a level above the street behind a protective red-brick podium wall, the Ground Colonnade Residences combine townhouse-scale private hedged courtyard gardens with single-level apartment security and warm kiln-fired brick piers.",
      highlights: [
        "Tactile fluted terracotta facade panels paired with hand-laid artisan clay brickwork",
        "Expansive walled courtyard gardens featuring circular al fresco dining patios & sun-loungers",
        "Soaring 3.30m interior ceiling heights opening onto deep brick-framed loggias",
        "Elevated above pedestrian footpaths for complete acoustic & visual privacy"
      ],
      materials: [
        { name: "Fluted Terracotta Brick", tone: "#9F432D", note: "Custom extruded vertical-ribbed clay" },
        { name: "Artisan Pressed Brick", tone: "#8E4735", note: "Warm Flemish-bond podium piers" },
        { name: "Boxwood & Rosemary Hedge", tone: "#4D6944", note: "Clipped evergreen courtyard screening" },
        { name: "Smoked Oak Joinery", tone: "#5C4332", note: "Bespoke kitchen & library millwork" }
      ],
      gallery: [
        { viewId: "westwing", src: "p4.jpeg", caption: "Warm afternoon light raking across fluted terracotta brick piers on Ground Level" },
        { viewId: "core", src: "p5.png", caption: "Ground floor dining space framed by fluted red brick & tropical courtyard planting" },
        { viewId: "elevation", src: "2.jpeg", caption: "Full-width brick colonnade & hedged garden patios overlooking the park walk" }
      ],
      planSuites: [
        {
          id: "G-01",
          code: "GARDEN 01",
          name: "West Corner Courtyard 3BR",
          type: "3 Bed Courtyard Home",
          beds: "3 Bed",
          baths: "3 Bath",
          internalSqm: 166,
          externalSqm: 86,
          aspect: "South-West Courtyard",
          status: "Available",
          price: "$2,680,000",
          rect: { x: 20, y: 20, w: 108, h: 178 }
        },
        {
          id: "G-02",
          code: "GARDEN 02",
          name: "Park Colonnade 2BR",
          type: "2 Bed + Garden Patio",
          beds: "2 Bed",
          baths: "2 Bath",
          internalSqm: 122,
          externalSqm: 46,
          aspect: "North Parkland",
          status: "Reserved",
          price: "$1,890,000",
          rect: { x: 138, y: 20, w: 104, h: 178 }
        },
        {
          id: "G-03",
          code: "GARDEN 03",
          name: "East Sun-Deck Garden 3BR",
          type: "3 Bed + Dual Patio",
          beds: "3 Bed",
          baths: "2.5 Bath",
          internalSqm: 160,
          externalSqm: 78,
          aspect: "North-East Garden",
          status: "Available",
          price: "$2,590,000",
          rect: { x: 252, y: 20, w: 128, h: 178 }
        }
      ]
    },
    {
      id: "LG",
      code: "LG",
      shortLabel: "Podium",
      numberLabel: "PODIUM",
      name: "Arrival Lobby, Concierge & EV Vault",
      tagline: "Sculpted curved brick streetscape base, hotel-grade lobby, EV parking & wine vaults",
      category: "amenities",
      elevation: "-1.50m / Street",
      ceilingHeight: "3.60m Lobby / 2.80m Vault",
      totalUnitsLabel: "44 EV Bays · Concierge",
      availabilityLabel: "Resident Infrastructure",
      availableCount: null,
      areaRange: "1,120 m² Podium Footprint",
      botanicalEdge: "Native Streetscape Bioswale",
      aspect: "Dual Street & Park Portal",
      accent: "#B08974",
      description:
        "Anchored into the gentle park slope with radiused kiln-fired brick corners, the Lower Ground podium houses a discreet glazed pedestrian arrival lobby off the park path, acoustic twin vehicular portals, 22kW EV-ready bays, and climate-controlled wine & cycle rooms.",
      highlights: [
        "Curved monolithic brick corner masonry softening the intersection streetscape",
        "Glazed parkside residential arrival lobby with parcel concierge & travertine lounge",
        "Twin insulated architectural garage portals with license-plate recognition",
        "Individual 22kW EV charger provisioning, end-of-trip cycle workshop & private storage vaults"
      ],
      materials: [
        { name: "Radiused Podium Brick", tone: "#884434", note: "Curved corner bullnose masonry" },
        { name: "Bronze Portal Doors", tone: "#3E3934", note: "Flush acoustic sectional garage doors" },
        { name: "Porphyry Cobble Apron", tone: "#7A746E", note: "Split-stone driveway & entry court" },
        { name: "Streetscape Native Flora", tone: "#536C4B", note: "Illuminated perennial border beds" }
      ],
      gallery: [
        { viewId: "corner", src: "1.jpeg", caption: "Curved brick corner podium & active dual vehicular garage portals at dusk" },
        { viewId: "elevation", src: "2.jpeg", caption: "Recessed parkside pedestrian lobby entrance & covered ramp portal" },
        { viewId: "aerial", src: "3.jpeg", caption: "Porphyry cobblestone arrival court & landscaped brick street wall" }
      ],
      planSuites: [
        {
          id: "LG-LOBBY",
          code: "LOBBY",
          name: "Parkside Arrival & Concierge",
          type: "Glazed Foyer & Lift Core",
          beds: "2 Lifts",
          baths: "Parcel Vault",
          internalSqm: 140,
          externalSqm: 45,
          aspect: "North-East Park Walk",
          status: "Resident Amenity",
          price: "Keyless Entry",
          rect: { x: 20, y: 20, w: 112, h: 178 }
        },
        {
          id: "LG-GARAGE",
          code: "EV VAULT",
          name: "Residents' EV Garage (44 Bays)",
          type: "Twin-Portal Secure Apron",
          beds: "44 Bays",
          baths: "22kW EV",
          internalSqm: 760,
          externalSqm: 0,
          aspect: "Dual Portal Access",
          status: "2 Bays / 3BR+",
          price: "Allocated",
          rect: { x: 142, y: 20, w: 132, h: 178 }
        },
        {
          id: "LG-CELLAR",
          code: "CELLAR",
          name: "Private Wine & Cycle Studio",
          type: "24 Lockers + Tuning Bench",
          beds: "14°C Wine",
          baths: "48 Bikes",
          internalSqm: 175,
          externalSqm: 0,
          aspect: "Climate Controlled",
          status: "1 Vault / Suite",
          price: "Allocated",
          rect: { x: 284, y: 20, w: 96, h: 178 }
        }
      ]
    }
  ],

  // All 8 folder renders with intrinsic dimensions, centered framing bias, lighting context, and calibrated floor polygons
  views: [
    {
      id: "corner",
      num: "01",
      group: "orbit",
      name: "Corner Perspective",
      shortName: "Corner Dusk",
      src: "1.jpeg",
      width: 2942,
      height: 1408,
      timeLabel: "17:45 · Golden Hour",
      compass: "SW 225°",
      // Building mass spans x=295..2175 (center ~1260 / 2942 = 42.8%), so bias +5.5% puts building dead-center!
      centerBiasX: 0.055,
      centerBiasY: -0.01,
      defaultScale: 1.02,
      zones: {
        RF: {
          pts: "355,272 570,208 1020,112 1300,82 1435,92 1450,42 1795,125 2095,186 2095,212 1790,150 1440,104 1300,98 1020,145 575,235 355,288",
          anchor: { x: 1080, y: 138 }
        },
        L4: {
          pts: "355,288 575,235 1020,145 1300,98 1440,104 1790,150 2095,212 2095,375 1790,295 1665,272 1575,288 1300,238 780,328 295,408 295,355",
          anchor: { x: 1320, y: 185 }
        },
        L3: {
          pts: "295,408 780,328 1300,238 1575,288 1665,272 1790,295 2095,375 2095,505 1820,455 1605,455 1440,415 1055,442 780,485 325,542",
          anchor: { x: 1350, y: 345 }
        },
        L2: {
          pts: "325,542 780,485 1055,442 1440,415 1605,455 1820,455 2095,505 2095,662 1815,628 1615,628 1350,598 1055,638 780,665 365,695",
          anchor: { x: 1365, y: 515 }
        },
        L1: {
          pts: "365,695 780,665 1055,638 1350,598 1615,628 1815,628 2095,662 2175,705 2175,868 1785,882 1315,882 780,868 355,856",
          anchor: { x: 1375, y: 745 }
        },
        G: {
          pts: "355,856 780,868 1315,882 1785,882 2175,868 2155,1032 1785,1054 1440,1086 1000,1042 420,992",
          anchor: { x: 1410, y: 970 }
        },
        LG: {
          pts: "420,992 1000,1042 1440,1086 1785,1054 2155,1032 2155,1172 1765,1278 1440,1368 1000,1245 420,1095",
          anchor: { x: 960, y: 1145 }
        }
      }
    },
    {
      id: "elevation",
      num: "02",
      group: "orbit",
      name: "Parkland Front Elevation",
      shortName: "Park Elevation",
      src: "2.jpeg",
      width: 2942,
      height: 1408,
      timeLabel: "10:30 · Morning Clear",
      compass: "N 005°",
      centerBiasX: 0.002,
      centerBiasY: -0.005,
      defaultScale: 1.02,
      zones: {
        RF: {
          pts: "475,268 775,130 895,180 1280,180 1280,92 1682,92 1682,180 2045,180 2135,130 2440,268 1705,268 1705,235 1245,235 1245,268",
          anchor: { x: 1060, y: 222 }
        },
        L4: {
          pts: "392,298 475,268 1245,268 1245,235 1705,235 1705,268 2440,268 2508,298 2530,445 375,445",
          anchor: { x: 1480, y: 350 }
        },
        L3: {
          pts: "365,445 2550,445 2560,625 360,625",
          anchor: { x: 1480, y: 535 }
        },
        L2: {
          pts: "395,625 2520,625 2520,805 395,805",
          anchor: { x: 1480, y: 715 }
        },
        L1: {
          pts: "400,805 2545,805 2545,990 405,990",
          anchor: { x: 1480, y: 895 }
        },
        G: {
          pts: "275,1125 405,990 2545,990 2620,1115 2645,1148 265,1148",
          anchor: { x: 1480, y: 1072 }
        },
        LG: {
          pts: "260,1148 2650,1148 2650,1345 2030,1345 1800,1300 260,1275",
          anchor: { x: 2115, y: 1215 }
        }
      }
    },
    {
      id: "aerial",
      num: "03",
      group: "orbit",
      name: "Aerial Canopy & Sanctuary",
      shortName: "Aerial Canopy",
      src: "3.jpeg",
      width: 2942,
      height: 1408,
      timeLabel: "18:10 · Warm Canopy",
      compass: "NW 310°",
      centerBiasX: 0.012,
      centerBiasY: 0.0,
      defaultScale: 1.02,
      zones: {
        RF: {
          pts: "470,192 625,115 845,42 1175,80 1175,32 1385,18 1585,38 1845,130 2145,75 2505,235 2318,392 2095,275 2095,302 1905,402 1230,295 1195,308 470,218",
          anchor: { x: 1120, y: 210 }
        },
        L4: {
          pts: "342,258 470,218 1195,308 1230,295 1905,402 2095,302 2095,275 2318,392 2495,250 2480,388 2285,512 1915,570 1195,438 345,315",
          anchor: { x: 1620, y: 425 }
        },
        L3: {
          pts: "345,315 1195,438 1915,570 2285,512 2480,388 2470,518 2280,648 1925,735 1530,638 1195,565 375,428",
          anchor: { x: 1650, y: 580 }
        },
        L2: {
          pts: "375,428 1195,565 1530,638 1925,735 2280,648 2470,518 2465,652 2275,785 1930,902 1525,795 1195,712 455,558",
          anchor: { x: 1660, y: 730 }
        },
        L1: {
          pts: "455,558 1195,712 1525,795 1930,902 2275,785 2465,652 2565,710 2265,970 1910,1115 1490,972 1195,885 382,668 382,618",
          anchor: { x: 1675, y: 910 }
        },
        G: {
          pts: "382,668 1195,885 1490,972 1910,1115 2265,970 2565,710 2535,868 2025,1324 1485,1152 755,915 360,758",
          anchor: { x: 1710, y: 1110 }
        },
        LG: {
          pts: "755,915 1485,1152 2025,1324 2535,868 2535,965 2170,1398 1510,1398 1100,1225 755,1065",
          anchor: { x: 1180, y: 1140 }
        }
      }
    },
    {
      id: "skylawns",
      num: "04",
      group: "detail",
      name: "Sky-Lawns & Stepped Terraces",
      shortName: "Sky-Lawns",
      src: "4.jpeg",
      width: 2809,
      height: 1472,
      timeLabel: "16:30 · High Aerial Detail",
      compass: "NE 045°",
      centerBiasX: 0.08,
      centerBiasY: 0.0,
      defaultScale: 1.02,
      zones: {
        RF: {
          pts: "0,0 1575,0 415,525 510,730 0,975",
          anchor: { x: 480, y: 290 }
        },
        L4: {
          pts: "1575,0 1685,0 1685,220 1255,445 1245,675 585,1045 0,1310 0,975 510,730 415,525",
          anchor: { x: 960, y: 470 }
        },
        L3: {
          pts: "1685,220 1925,445 1925,565 1475,830 1295,1115 640,1472 0,1472 0,1310 585,1045 1245,675 1255,445",
          anchor: { x: 1490, y: 540 }
        },
        L1: {
          pts: "1925,445 2180,735 2180,835 1735,1115 1495,1015 1295,1115 1475,830 1925,565",
          anchor: { x: 1810, y: 780 }
        },
        G: {
          pts: "1295,1115 1495,1015 1735,1115 2150,915 2155,1035 1380,1472 640,1472",
          anchor: { x: 1620, y: 1230 }
        }
      }
    },
    {
      id: "westwing",
      num: "05",
      group: "detail",
      name: "West Cantilever & Fluted Brick",
      shortName: "West Wing",
      src: "5.jpeg",
      width: 3053,
      height: 1312,
      timeLabel: "17:55 · Raking Sunset",
      compass: "W 275°",
      // Building occupies right two-thirds x=1435..3053, shift camera left so building facade is well-centered!
      centerBiasX: -0.14,
      centerBiasY: 0.0,
      defaultScale: 1.03,
      zones: {
        RF: {
          pts: "1645,200 2025,0 2220,0 2025,45 1665,232",
          anchor: { x: 1940, y: 85 }
        },
        L4: {
          pts: "1445,355 2025,45 2220,0 3053,0 3053,165 2445,120 2030,275 1455,455",
          anchor: { x: 2260, y: 135 }
        },
        L3: {
          pts: "1465,545 2030,275 2445,120 3053,165 3053,415 2845,355 2035,515 1475,655",
          anchor: { x: 2290, y: 340 }
        },
        L2: {
          pts: "1495,725 2035,515 2845,355 3053,415 3053,635 2855,535 2040,735 1515,855",
          anchor: { x: 2290, y: 555 }
        },
        L1: {
          pts: "1435,995 1755,825 2855,535 3053,635 3053,905 2875,825 1765,1095 1440,1155",
          anchor: { x: 2350, y: 790 }
        },
        G: {
          pts: "1515,1155 1765,1095 2875,825 3053,905 3053,1312 1515,1312",
          anchor: { x: 2420, y: 1110 }
        }
      }
    },
    {
      id: "core",
      num: "06",
      group: "detail",
      name: "Botanical Core & Fluted Podium",
      shortName: "Botanical Core",
      src: "6.png",
      width: 3134,
      height: 1280,
      timeLabel: "15:20 · Soft Daylight",
      compass: "S 180°",
      centerBiasX: 0.0,
      centerBiasY: 0.0,
      defaultScale: 1.02,
      zones: {
        L4: {
          pts: "85,0 2665,0 2665,118 85,118",
          anchor: { x: 2310, y: 62 }
        },
        L3: {
          pts: "195,118 2895,118 2895,435 195,435",
          anchor: { x: 2310, y: 275 }
        },
        L2: {
          pts: "265,435 2735,435 2735,725 265,725",
          anchor: { x: 2310, y: 575 }
        },
        L1: {
          pts: "95,725 2965,725 2965,1105 95,1105",
          anchor: { x: 2310, y: 915 }
        },
        G: {
          pts: "275,1105 2785,1105 2785,1280 275,1280",
          anchor: { x: 2310, y: 1195 }
        }
      }
    },
    {
      id: "eastcorner",
      num: "07",
      group: "detail",
      name: "East Corner Suites & Sky-Court",
      shortName: "Corner Suites",
      src: "7.png",
      width: 2932,
      height: 1312,
      timeLabel: "16:15 · Warm Afternoon",
      compass: "E 095°",
      centerBiasX: 0.11,
      centerBiasY: 0.0,
      defaultScale: 1.02,
      zones: {
        L4: {
          pts: "0,0 1905,0 1905,115 0,78",
          anchor: { x: 1160, y: 55 }
        },
        L3: {
          pts: "0,78 1905,115 1855,445 0,445",
          anchor: { x: 1160, y: 275 }
        },
        L2: {
          pts: "0,445 1855,445 1855,840 0,840",
          anchor: { x: 1160, y: 640 }
        },
        L1: {
          pts: "0,840 1855,840 1925,1195 0,1215",
          anchor: { x: 1160, y: 1020 }
        },
        G: {
          pts: "0,1215 1875,1195 1875,1312 0,1312",
          anchor: { x: 1160, y: 1258 }
        }
      }
    },
    {
      id: "planterdetail",
      num: "08",
      group: "detail",
      name: "Juliet Planter & Podium Junction",
      shortName: "Planter Study",
      src: "8.png",
      width: 2478,
      height: 1312,
      timeLabel: "16:40 · Facade Study",
      compass: "SE 135°",
      centerBiasX: 0.10,
      centerBiasY: 0.0,
      defaultScale: 1.02,
      zones: {
        L3: {
          pts: "0,0 1785,0 1785,115 0,58",
          anchor: { x: 1160, y: 55 }
        },
        L2: {
          pts: "0,58 1795,115 1795,555 0,555",
          anchor: { x: 1160, y: 340 }
        },
        L1: {
          pts: "0,555 1855,555 1855,1145 0,1155",
          anchor: { x: 1160, y: 880 }
        },
        G: {
          pts: "0,1155 1815,1125 1815,1312 0,1312",
          anchor: { x: 1160, y: 1225 }
        }
      }
    }
  ]
};
