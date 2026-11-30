
const products = [
  // LAPTOPS & COMPUTERS (6)
  {
    id: 1,
    name: 'Lenovo IdeaPad Laptop',
    brand: 'Lenovo',
    category: 'Laptops & Computers',
    price: 58000,
    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=700',
    description: 'A versatile laptop for office work, studying and everyday computing.',
    specifications: ['15.6-inch display', '8GB RAM', '256GB SSD', 'Windows compatible']
  },
  {
    id: 2,
    name: 'HP Pavilion Laptop',
    brand: 'HP',
    category: 'Laptops & Computers',
    price: 72000,
    image: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=700',
    description: 'A practical laptop for productivity, browsing and entertainment.',
    specifications: ['15.6-inch display', '8GB RAM', '512GB SSD', 'Full HD display']
  },
  {
    id: 3,
    name: 'Dell Latitude Laptop',
    brand: 'Dell',
    category: 'Laptops & Computers',
    price: 65000,
    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=700',
    description: 'A business-style laptop suitable for office and professional tasks.',
    specifications: ['14-inch display', '8GB RAM', '256GB SSD', 'Webcam']
  },
  {
    id: 4,
    name: 'Lenovo ThinkPad Laptop',
    brand: 'Lenovo',
    category: 'Laptops & Computers',
    price: 85000,
    image: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=700',
    description: 'A productivity-focused laptop for business and everyday work.',
    specifications: ['14-inch display', '16GB RAM', '512GB SSD', 'Wi-Fi']
  },
  {
    id: 5,
    name: 'HP Desktop Monitor',
    brand: 'HP',
    category: 'Laptops & Computers',
    price: 18500,
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=700',
    description: 'A desktop monitor for work, learning and home office setups.',
    specifications: ['24-inch screen', 'Full HD', 'HDMI connection', 'LED display']
  },
  {
    id: 6,
    name: 'Wireless Computer Keyboard',
    brand: 'Logitech',
    category: 'Laptops & Computers',
    price: 2500,
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=700',
    description: 'A convenient wireless keyboard for desktop and laptop use.',
    specifications: ['Wireless connection', 'Full-size layout', 'USB receiver']
  },

  // POWER TOOLS (7)
  {
    id: 7,
    name: 'Cordless Power Drill',
    brand: 'Bosch',
    category: 'Power Tools',
    price: 8500,
    image: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?w=700',
    description: 'A cordless drill for drilling and fastening tasks.',
    specifications: ['Cordless design', 'Rechargeable battery', 'Variable speed']
  },
  {
    id: 8,
    name: 'Rotary Hammer 1500W',
    brand: 'Total',
    category: 'Power Tools',
    price: 12500,
    image: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?w=700',
    description: 'A powerful rotary hammer for demanding drilling applications.',
    specifications: ['1500W motor', 'Hammer function', 'Heavy-duty design']
  },
  {
    id: 9,
    name: 'Angle Grinder',
    brand: 'Ingco',
    category: 'Power Tools',
    price: 4800,
    image: 'https://images.unsplash.com/photo-1581147036324-c1c89c2c8b5c?w=700',
    description: 'A practical grinder for cutting and grinding applications.',
    specifications: ['900W motor', 'Disc tool', 'Side handle']
  },
  {
    id: 10,
    name: 'Electric Spray Gun',
    brand: 'Total',
    category: 'Power Tools',
    price: 4500,
    image: 'https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=700',
    description: 'An electric spray gun for painting and finishing projects.',
    specifications: ['Electric operation', 'Paint container', 'Adjustable spray']
  },
  {
    id: 11,
    name: 'Electric Jigsaw',
    brand: 'Bosch',
    category: 'Power Tools',
    price: 6500,
    image: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?w=700',
    description: 'A power tool for cutting curves and straight lines in suitable materials.',
    specifications: ['Variable speed', 'Replaceable blade', 'Electric powered']
  },
  {
    id: 12,
    name: 'Electric Impact Wrench',
    brand: 'Ingco',
    category: 'Power Tools',
    price: 9800,
    image: 'https://images.unsplash.com/photo-1581147036324-c1c89c2c8b5c?w=700',
    description: 'A useful tool for tightening and loosening fasteners.',
    specifications: ['Electric powered', 'Impact action', 'Grip handle']
  },
  {
    id: 13,
    name: 'Bench Grinder',
    brand: 'Total',
    category: 'Power Tools',
    price: 11000,
    image: 'https://images.unsplash.com/photo-1581147036324-c1c89c2c8b5c?w=700',
    description: 'A workshop grinder for sharpening and shaping suitable tools.',
    specifications: ['Bench-mounted', 'Grinding wheels', 'Workshop use']
  },

  // WATER PUMPS (5)
  {
    id: 14,
    name: 'Submersible Water Pump',
    brand: 'Pedrollo',
    category: 'Water Pumps',
    price: 14500,
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=700',
    description: 'A submersible pump for suitable water transfer applications.',
    specifications: ['Submersible design', 'Electric motor', 'Water transfer']
  },
  {
    id: 15,
    name: '2-Inch Petrol Water Pump',
    brand: 'Honda',
    category: 'Water Pumps',
    price: 22500,
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=700',
    description: 'A petrol-powered pump for water transfer and irrigation tasks.',
    specifications: ['2-inch inlet and outlet', 'Petrol engine', 'Portable design']
  },
  {
    id: 16,
    name: 'Domestic Pressure Pump',
    brand: 'DAB',
    category: 'Water Pumps',
    price: 18500,
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=700',
    description: 'A pressure pump for suitable domestic water supply systems.',
    specifications: ['Electric motor', 'Pressure boosting', 'Compact design']
  },
  {
    id: 17,
    name: 'Solar Water Pump',
    brand: 'Lorentz',
    category: 'Water Pumps',
    price: 38000,
    image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=700',
    description: 'A solar-powered water pumping solution for suitable installations.',
    specifications: ['Solar compatible', 'Water pumping', 'Installation dependent']
  },
  {
    id: 18,
    name: 'Surface Water Pump',
    brand: 'Pedrollo',
    category: 'Water Pumps',
    price: 16500,
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=700',
    description: 'A surface-mounted pump for suitable water supply applications.',
    specifications: ['Surface installation', 'Electric powered', 'Water transfer']
  },

  // GENERATORS (4)
  {
    id: 19,
    name: 'Petrol Generator 2.5KVA',
    brand: 'Total',
    category: 'Generators',
    price: 38000,
    image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=700',
    description: 'A portable petrol generator for suitable backup power needs.',
    specifications: ['2.5KVA rating', 'Petrol powered', 'Portable design']
  },
  {
    id: 20,
    name: 'Diesel Generator 5KVA',
    brand: 'Firman',
    category: 'Generators',
    price: 95000,
    image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=700',
    description: 'A diesel generator for backup electricity in suitable settings.',
    specifications: ['5KVA rating', 'Diesel powered', 'Electric output']
  },
  {
    id: 21,
    name: 'Inverter Generator 3KVA',
    brand: 'Honda',
    category: 'Generators',
    price: 78000,
    image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=700',
    description: 'A portable inverter generator for suitable power requirements.',
    specifications: ['3KVA rating', 'Inverter technology', 'Portable design']
  },
  {
    id: 22,
    name: 'Portable Petrol Generator',
    brand: 'Firman',
    category: 'Generators',
    price: 52000,
    image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=700',
    description: 'A portable generator for home, shop and outdoor backup needs.',
    specifications: ['Petrol powered', 'Portable frame', 'Backup power']
  },

  // ELECTRONICS (6)
  {
    id: 23,
    name: 'Smart LED Television',
    brand: 'Samsung',
    category: 'Electronics',
    price: 28500,
    image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=700',
    description: 'A smart television for home entertainment and streaming.',
    specifications: ['LED screen', 'Smart TV features', 'HDMI connection']
  },
  {
    id: 24,
    name: 'Wireless Headphones',
    brand: 'Sony',
    category: 'Electronics',
    price: 6500,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=700',
    description: 'Comfortable wireless headphones for music and calls.',
    specifications: ['Wireless connection', 'Rechargeable', 'Built-in microphone']
  },
  {
    id: 25,
    name: 'Bluetooth Speaker',
    brand: 'JBL',
    category: 'Electronics',
    price: 5500,
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=700',
    description: 'A portable speaker for music and everyday listening.',
    specifications: ['Bluetooth connection', 'Portable design', 'Rechargeable']
  },
  {
    id: 26,
    name: 'Digital Camera',
    brand: 'Canon',
    category: 'Electronics',
    price: 42000,
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=700',
    description: 'A digital camera for photography and content creation.',
    specifications: ['Digital photography', 'LCD screen', 'Rechargeable battery']
  },
  {
    id: 27,
    name: 'Wi-Fi Router',
    brand: 'TP-Link',
    category: 'Electronics',
    price: 4500,
    image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=700',
    description: 'A wireless router for home and office internet connections.',
    specifications: ['Wi-Fi connectivity', 'Ethernet ports', 'Home networking']
  },
  {
    id: 28,
    name: 'Wireless Mouse',
    brand: 'Logitech',
    category: 'Electronics',
    price: 1800,
    image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=700',
    description: 'A wireless mouse for comfortable computer navigation.',
    specifications: ['Wireless connection', 'Optical sensor', 'USB receiver']
  },

  // ELECTRICAL EQUIPMENT (4)
  {
    id: 29,
    name: 'Heavy Duty Extension Cable',
    brand: 'Schneider Electric',
    category: 'Electrical Equipment',
    price: 2800,
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=700',
    description: 'An extension cable for compatible electrical equipment.',
    specifications: ['Extension cable', 'Multiple sockets', 'Indoor use']
  },
  {
    id: 30,
    name: 'LED Floodlight',
    brand: 'Philips',
    category: 'Electrical Equipment',
    price: 2200,
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=700',
    description: 'An LED light for suitable outdoor and security lighting.',
    specifications: ['LED lighting', 'Floodlight design', 'Energy efficient']
  },
  {
    id: 31,
    name: 'Digital Multimeter',
    brand: 'Fluke',
    category: 'Electrical Equipment',
    price: 6500,
    image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=700',
    description: 'A measuring instrument for electrical testing by trained users.',
    specifications: ['Digital display', 'Electrical measurements', 'Test leads']
  },
  {
    id: 32,
    name: 'Circuit Breaker',
    brand: 'Schneider Electric',
    category: 'Electrical Equipment',
    price: 1500,
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=700',
    description: 'An electrical protection component for compatible installations.',
    specifications: ['Circuit protection', 'DIN rail compatible', 'Rating varies']
  },

  // HAND TOOLS (4)
  {
    id: 33,
    name: 'Professional Tool Set',
    brand: 'Ingco',
    category: 'Hand Tools',
    price: 6200,
    image: 'https://images.unsplash.com/photo-1581147036324-c1c89c2c8b5c?w=700',
    description: 'A collection of useful hand tools for repairs and maintenance.',
    specifications: ['Multiple tools', 'Storage case', 'Workshop use']
  },
  {
    id: 34,
    name: 'Spanner Set',
    brand: 'Total',
    category: 'Hand Tools',
    price: 1800,
    image: 'https://images.unsplash.com/photo-1581147036324-c1c89c2c8b5c?w=700',
    description: 'A set of spanners for common fastening and repair tasks.',
    specifications: ['Multiple sizes', 'Metal construction', 'Storage holder']
  },
  {
    id: 35,
    name: 'Screwdriver Set',
    brand: 'Stanley',
    category: 'Hand Tools',
    price: 1200,
    image: 'https://images.unsplash.com/photo-1581147036324-c1c89c2c8b5c?w=700',
    description: 'A screwdriver set for household and workshop tasks.',
    specifications: ['Multiple screwdriver types', 'Grip handles', 'Storage case']
  },
  {
    id: 36,
    name: 'Pliers Set',
    brand: 'Ingco',
    category: 'Hand Tools',
    price: 1600,
    image: 'https://images.unsplash.com/photo-1581147036324-c1c89c2c8b5c?w=700',
    description: 'A set of pliers for gripping and general maintenance tasks.',
    specifications: ['Multiple pliers', 'Comfort grips', 'Workshop use']
  },

  // SOLAR EQUIPMENT (4)
  {
    id: 37,
    name: 'Solar Panel 200W',
    brand: 'Jinko Solar',
    category: 'Solar Equipment',
    price: 12500,
    image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=700',
    description: 'A solar panel for compatible solar power installations.',
    specifications: ['200W rated output', 'Photovoltaic panel', 'Outdoor installation']
  },
  {
    id: 38,
    name: 'Solar Inverter',
    brand: 'Must',
    category: 'Solar Equipment',
    price: 28000,
    image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=700',
    description: 'An inverter for suitable solar and battery power systems.',
    specifications: ['Solar compatible', 'Power conversion', 'System dependent']
  },
  {
    id: 39,
    name: 'Solar Battery',
    brand: 'Ritar',
    category: 'Solar Equipment',
    price: 18500,
    image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=700',
    description: 'A battery for compatible solar energy storage systems.',
    specifications: ['Energy storage', 'Solar system use', 'Capacity varies']
  },
  {
    id: 40,
    name: 'Solar Charge Controller',
    brand: 'EPEVER',
    category: 'Solar Equipment',
    price: 6500,
    image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=700',
    description: 'A controller for managing charging in compatible solar systems.',
    specifications: ['Solar charge control', 'Battery compatible', 'System dependent']
  }
]

export default products
