import { PrismaClient } from '../generated/prisma';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

const SALT_ROUNDS = 10;

export const mockData = {
  users: [
    {
      name: 'Test Admin',
      email: 'admin@digikit.com',
      password: 'digikit_Test00',
      role: 'ADMIN',
      address: '123 Admin Street',
      city: 'Tech City',
      country: 'Digital Land',
      zipCode: '12345',
      phone: '+1-555-0123'
    }
  ],

  categories: [
    {
      title: 'Keyboard',
      products: []
    },
    {
      title: 'Headphone',
      products: []
    },
    {
      title: 'Speaker',
      products: []
    }
  ],

  products: [
    {
      title: 'Chidori',
      category: 'Keyboard',
      brand: '遊舎工房',
      price: 299.99,
      description: `# Chidori - Premium Split Keyboard

The **Chidori** is a meticulously crafted split keyboard that represents the pinnacle of ergonomic design and premium build quality.

## Features
- **Split Design**: Promotes natural hand positioning and reduces strain
- **Premium Materials**: Aircraft-grade aluminum case with brass weight
- **Hot-swappable**: Easy switch customization without soldering
- **Programmable**: Full QMK compatibility for endless customization
- **Wireless**: Bluetooth 5.0 with USB-C connectivity

## Specifications
- **Layout**: Split 40% with thumb clusters
- **Switches**: Cherry MX compatible (not included)
- **Case**: CNC-machined aluminum with brass weight
- **Connectivity**: Bluetooth 5.0 + USB-C
- **Battery**: 2000mAh with 40+ hours of use

Perfect for developers, writers, and anyone seeking the ultimate typing experience.`,
      countInStock: 15,
      images: [
        'chidori-1.jpg',
        'chidori-2.jpg',
        'chidori-3.jpg',
        'chidori-4.jpg'
      ]
    },
    {
      title: 'Piantor Pro with Aluminum Case',
      category: 'Keyboard',
      brand: 'beekeeb',
      price: 189.99,
      description: `# Piantor Pro - Professional Split Keyboard

The **Piantor Pro** combines professional-grade engineering with premium materials to deliver an exceptional typing experience.

## Features
- **Split Design**: Ergonomic split layout for comfortable long-term use
- **Aluminum Case**: Premium CNC-machined aluminum construction
- **Hot-swappable**: Easy switch customization
- **Programmable**: Full QMK/VIA support
- **Wireless**: Bluetooth 5.0 connectivity

## Specifications
- **Layout**: Split 36-key with thumb clusters
- **Switches**: Hot-swappable MX-compatible
- **Case**: CNC aluminum with brass weight
- **Connectivity**: Bluetooth 5.0 + USB-C
- **Battery**: 1500mAh with 30+ hours of use

Ideal for professionals who demand both comfort and performance.`,
      countInStock: 22,
      images: [
        'PiantorPro-1.jpg',
        'PiantorPro-2.jpg',
        'PiantorPro-3.jpg',
        'PiantorPro-4.jpg'
      ]
    },
    {
      title: 'Chocofi',
      category: 'Keyboard',
      brand: 'beekeeb',
      price: 149.99,
      description: `# Chocofi - Compact Split Keyboard

The **Chocofi** is a compact, portable split keyboard that doesn't compromise on functionality or comfort.

## Features
- **Compact Design**: Minimal footprint without sacrificing keys
- **Split Layout**: Ergonomic hand positioning
- **Hot-swappable**: Easy switch customization
- **Programmable**: Full QMK compatibility
- **Portable**: Lightweight design for travel

## Specifications
- **Layout**: Split 34-key with thumb clusters
- **Switches**: Hot-swappable Choc-compatible
- **Case**: 3D-printed or injection molded
- **Connectivity**: USB-C
- **Weight**: 200g (total)

Perfect for travelers and minimalists who want ergonomic benefits in a compact package.`,
      countInStock: 18,
      images: [
        'Chocofi-1.jpg',
        'Chocofi-2.jpg',
        'Chocofi-3.jpg',
        'Chocofi-4.jpg'
      ]
    },
    {
      title: 'KeyBall 44',
      category: 'Keyboard',
      brand: 'holykeebs',
      price: 399.99,
      description: `# KeyBall 44 - Premium Split Keyboard

The **KeyBall 44** represents the ultimate in split keyboard design, featuring premium materials and exceptional craftsmanship.

## Features
- **Premium Build**: Aircraft-grade aluminum with brass accents
- **Split Design**: Optimal ergonomic positioning
- **Hot-swappable**: Easy switch customization
- **Programmable**: Full QMK compatibility
- **Wireless**: Bluetooth 5.0 with USB-C

## Specifications
- **Layout**: Split 44-key with thumb clusters
- **Switches**: Hot-swappable MX-compatible
- **Case**: CNC aluminum with brass weight
- **Connectivity**: Bluetooth 5.0 + USB-C
- **Battery**: 2500mAh with 50+ hours of use

The choice of keyboard enthusiasts who demand nothing but the best.`,
      countInStock: 12,
      images: [
        'KeyBall44-1.jpg',
        'KeyBall44-2.jpg',
        'KeyBall44-3.jpg',
        'KeyBall44-4.jpg'
      ]
    },
    {
      title: 'Corne Low Profile',
      category: 'Keyboard',
      brand: 'holykeebs',
      price: 179.99,
      description: `# Corne Low Profile - Ergonomic Split Keyboard

The **Corne Low Profile** combines the proven Corne layout with modern low-profile switches for ultimate comfort.

## Features
- **Low Profile**: Reduced key travel for faster typing
- **Split Design**: Ergonomic hand positioning
- **Hot-swappable**: Easy switch customization
- **Programmable**: Full QMK compatibility
- **Portable**: Lightweight and travel-friendly

## Specifications
- **Layout**: Split 42-key with thumb clusters
- **Switches**: Low-profile Choc compatible
- **Case**: 3D-printed or injection molded
- **Connectivity**: USB-C
- **Weight**: 180g (total)

Ideal for users who prefer low-profile switches and want the ergonomic benefits of a split keyboard.`,
      countInStock: 25,
      images: [
        'CorneLowProfile-1.jpg',
        'CorneLowProfile-2.jpg',
        'CorneLowProfile-3.jpg',
        'CorneLowProfile-4.jpg'
      ]
    },
    {
      title: 'Ferris Sweep MX',
      category: 'Keyboard',
      brand: 'holykeebs',
      price: 129.99,
      description: `# Ferris Sweep MX - Minimalist Split Keyboard

The **Ferris Sweep MX** is the ultimate minimalist split keyboard, featuring a sweeping curve design that's both beautiful and functional.

## Features
- **Sweeping Design**: Elegant curved layout for natural hand positioning
- **Minimalist**: Only the essential keys you need
- **Hot-swappable**: Easy switch customization
- **Programmable**: Full QMK compatibility
- **Lightweight**: Ultra-portable design

## Specifications
- **Layout**: Split 34-key with sweeping curve
- **Switches**: Hot-swappable MX-compatible
- **Case**: 3D-printed or injection molded
- **Connectivity**: USB-C
- **Weight**: 150g (total)

Perfect for minimalists who want maximum ergonomics with minimum keys.`,
      countInStock: 20,
      images: [
        'FerrisSweepMX-1.jpg',
        'FerrisSweepMX-2.jpg',
        'FerrisSweepMX-3.jpg',
        'FerrisSweepMX-4.jpg'
      ]
    },
    {
      title: 'JBL Go 3',
      category: 'Speaker',
      brand: 'JBL',
      price: 49.99,
      description: `# JBL Go 3 - Portable Bluetooth Speaker

The **JBL Go 3** is a compact, waterproof portable speaker that delivers surprisingly powerful sound in a tiny package.

## Features
- **Waterproof**: IP67 rating for complete water and dust protection
- **Portable**: Ultra-compact design that fits anywhere
- **Bluetooth**: Wireless connectivity with your devices
- **Long Battery**: Up to 5 hours of playtime
- **Durable**: Rugged construction for outdoor use

## Specifications
- **Power**: 4.2W RMS
- **Battery**: 5 hours playtime
- **Connectivity**: Bluetooth 5.1
- **Waterproof**: IP67 rating
- **Dimensions**: 87.5 x 75 x 41mm

Perfect for outdoor adventures, beach trips, or just listening to music anywhere.`,
      countInStock: 45,
      images: ['JBLGo3-1.png', 'JBLGo3-2.png', 'JBLGo3-3.png', 'JBLGo3-4.png']
    },
    {
      title: 'JBL Flip 7',
      category: 'Speaker',
      brand: 'JBL',
      price: 129.99,
      description: `# JBL Flip 7 - Premium Portable Speaker

The **JBL Flip 7** delivers premium sound quality in a portable, waterproof package that's perfect for any occasion.

## Features
- **Premium Sound**: JBL Pro Sound with dual passive radiators
- **Waterproof**: IPX7 rating for complete water protection
- **PartyBoost**: Connect multiple speakers for immersive sound
- **Long Battery**: Up to 12 hours of playtime
- **USB-C**: Fast charging and modern connectivity

## Specifications
- **Power**: 20W RMS
- **Battery**: 12 hours playtime
- **Connectivity**: Bluetooth 5.3 + USB-C
- **Waterproof**: IPX7 rating
- **Dimensions**: 178 x 68 x 68mm

The perfect companion for parties, outdoor events, or premium home audio.`,
      countInStock: 32,
      images: [
        'JBLFlip7-1.webp',
        'JBLFlip7-2.webp',
        'JBLFlip7-3.webp',
        'JBLFlip7-4.webp'
      ]
    },
    {
      title: 'Willen II',
      category: 'Speaker',
      brand: 'Marshall',
      price: 199.99,
      description: `# Marshall Willen II - Iconic Portable Speaker

The **Marshall Willen II** combines the iconic Marshall guitar amp aesthetic with modern Bluetooth technology for a truly unique portable speaker.

## Features
- **Iconic Design**: Classic Marshall guitar amp styling
- **Premium Sound**: Custom-tuned drivers for rich audio
- **Waterproof**: IP67 rating for outdoor use
- **Long Battery**: Up to 20 hours of playtime
- **Marshall App**: Customize your sound with the Marshall Bluetooth app

## Specifications
- **Power**: 15W RMS
- **Battery**: 20 hours playtime
- **Connectivity**: Bluetooth 5.2
- **Waterproof**: IP67 rating
- **Dimensions**: 120 x 120 x 80mm

For those who want iconic style and premium sound in a portable package.`,
      countInStock: 28,
      images: [
        'willen-ii-1.avif',
        'willen-ii-2.avif',
        'willen-ii-3.avif',
        'willen-ii-4.avif'
      ]
    },
    {
      title: 'Action III',
      category: 'Speaker',
      brand: 'Marshall',
      price: 299.99,
      description: `# Marshall Action III - Premium Portable Speaker

The **Marshall Action III** delivers the legendary Marshall sound in a premium portable package that's built to last.

## Features
- **Marshall Sound**: Custom-tuned drivers for authentic Marshall tone
- **Premium Build**: Durable construction with premium materials
- **Waterproof**: IPX4 rating for splash protection
- **Long Battery**: Up to 25 hours of playtime
- **Marshall App**: Full control via the Marshall Bluetooth app

## Specifications
- **Power**: 30W RMS
- **Battery**: 25 hours playtime
- **Connectivity**: Bluetooth 5.2
- **Waterproof**: IPX4 rating
- **Dimensions**: 160 x 160 x 100mm

Experience the legendary Marshall sound wherever you go.`,
      countInStock: 18,
      images: [
        'action-iii-1.avif',
        'action-iii-2.avif',
        'action-iii-3.avif',
        'action-iii-4.avif'
      ]
    },
    {
      title: 'Beosound A1 3rd Gen',
      category: 'Speaker',
      brand: 'Bang & Olufsen',
      price: 399.99,
      description: `# Beosound A1 3rd Gen - Premium Portable Speaker

The **Beosound A1 3rd Gen** represents the pinnacle of portable audio design, combining stunning aesthetics with exceptional sound quality.

## Features
- **Premium Design**: Iconic Bang & Olufsen aesthetics
- **Exceptional Sound**: Custom-tuned drivers with DSP
- **Waterproof**: IP67 rating for complete protection
- **Long Battery**: Up to 18 hours of playtime
- **Smart Features**: Voice control and multi-room audio

## Specifications
- **Power**: 2x 30W Class D amplifiers
- **Battery**: 18 hours playtime
- **Connectivity**: Bluetooth 5.3 + WiFi
- **Waterproof**: IP67 rating
- **Dimensions**: 133 x 133 x 46mm

The ultimate portable speaker for those who demand the very best in design and sound.`,
      countInStock: 15,
      images: [
        'BeosoundA1-3rdGen-1.webp',
        'BeosoundA1-3rdGen-2.webp',
        'BeosoundA1-3rdGen-3.webp',
        'BeosoundA1-3rdGen-4.webp'
      ]
    },
    {
      title: 'Beosound A9',
      category: 'Speaker',
      brand: 'Bang & Olufsen',
      price: 899.99,
      description: `# Beosound A9 - Iconic Floor Speaker

The **Beosound A9** is Bang & Olufsen's most iconic speaker, combining stunning design with exceptional sound quality for the ultimate listening experience.

## Features
- **Iconic Design**: Award-winning circular design
- **Premium Sound**: 3-way speaker system with DSP
- **Multi-room**: Seamless integration with other Beosound products
- **Smart Features**: Voice control and app-based customization
- **Premium Materials**: Aluminum, leather, and fabric options

## Specifications
- **Power**: 3x 50W Class D amplifiers
- **Drivers**: 1" tweeter, 3" midrange, 8" woofer
- **Connectivity**: WiFi, Bluetooth 5.0, AirPlay 2
- **Dimensions**: 500 x 500 x 180mm
- **Weight**: 8.5kg

A statement piece that delivers both stunning design and exceptional audio performance.`,
      countInStock: 8,
      images: ['BeosoundA9-1.webp', 'BeosoundA9-2.webp', 'BeosoundA9-3.webp']
    },
    {
      title: 'Beoplay H100',
      category: 'Headphone',
      brand: 'Bang & Olufsen',
      price: 299.99,
      description: `# Beoplay H100 - Premium On-Ear Headphones

The **Beoplay H100** combines Bang & Olufsen's signature sound with premium materials and exceptional comfort for the ultimate listening experience.

## Features
- **Premium Sound**: Custom-tuned 40mm drivers
- **Premium Materials**: Aluminum, leather, and fabric construction
- **Comfortable**: Lightweight design with memory foam ear cushions
- **Wireless**: Bluetooth 5.0 with aptX HD
- **Long Battery**: Up to 20 hours of playtime

## Specifications
- **Drivers**: 40mm dynamic drivers
- **Battery**: 20 hours playtime
- **Connectivity**: Bluetooth 5.0 + USB-C
- **Weight**: 220g
- **Frequency Response**: 20Hz - 20kHz

Experience premium audio with iconic Bang & Olufsen design and craftsmanship.`,
      countInStock: 25,
      images: ['BeoplayH100-1.webp', 'BeoplayH100-2.webp', 'BeoplayH100-3.webp']
    },
    {
      title: 'MOMENTUM 4 Wireless',
      category: 'Headphone',
      brand: 'Sennheiser',
      price: 399.99,
      description: `# MOMENTUM 4 Wireless - Premium Over-Ear Headphones

The **MOMENTUM 4 Wireless** represents Sennheiser's most advanced wireless headphones, featuring exceptional sound quality and innovative features.

## Features
- **Exceptional Sound**: Custom-tuned 42mm drivers
- **Active Noise Cancellation**: Adaptive ANC for immersive listening
- **Smart Pause**: Automatically pauses when removed
- **Long Battery**: Up to 60 hours of playtime
- **Premium Materials**: Memory foam ear cushions and premium fabrics

## Specifications
- **Drivers**: 42mm dynamic drivers
- **Battery**: 60 hours playtime
- **Connectivity**: Bluetooth 5.2 + USB-C
- **Weight**: 293g
- **Frequency Response**: 6Hz - 22kHz

The ultimate wireless headphones for those who demand the very best in audio quality and comfort.`,
      countInStock: 20,
      images: [
        'MOMENTUM-4-Wireless-1.webp',
        'MOMENTUM-4-Wireless-2.webp',
        'MOMENTUM-4-Wireless-3.webp'
      ]
    },
    {
      title: 'ACCENTUM Wireless',
      category: 'Headphone',
      brand: 'Sennheiser',
      price: 199.99,
      description: `# ACCENTUM Wireless - Premium Wireless Headphones

The **ACCENTUM Wireless** delivers Sennheiser's signature sound quality in a comfortable, wireless package that's perfect for everyday use.

## Features
- **Sennheiser Sound**: Custom-tuned 37mm drivers
- **Active Noise Cancellation**: Hybrid ANC for immersive listening
- **Comfortable**: Lightweight design with memory foam cushions
- **Long Battery**: Up to 50 hours of playtime
- **Smart Features**: Voice assistant support and app control

## Specifications
- **Drivers**: 37mm dynamic drivers
- **Battery**: 50 hours playtime
- **Connectivity**: Bluetooth 5.2 + USB-C
- **Weight**: 250g
- **Frequency Response**: 10Hz - 22kHz

Premium wireless audio that doesn't compromise on comfort or battery life.`,
      countInStock: 30,
      images: [
        'ACCENTUM-Wireless-1.webp',
        'ACCENTUM-Wireless-2.webp',
        'ACCENTUM-Wireless-3.webp'
      ]
    },
    {
      title: 'WH-1000XM6 Wireless Noise Canceling',
      category: 'Headphone',
      brand: 'Sony',
      price: 449.99,
      description: `# WH-1000XM6 - Ultimate Noise Canceling Headphones

The **WH-1000XM6** represents Sony's most advanced noise-canceling technology, delivering an unparalleled listening experience in any environment.

## Features
- **Ultimate ANC**: Industry-leading noise cancellation technology
- **Exceptional Sound**: Custom-tuned 30mm drivers
- **Smart Features**: Speak-to-Chat and Quick Attention modes
- **Long Battery**: Up to 30 hours with ANC, 40 hours without
- **Premium Comfort**: Ultra-soft fit with memory foam cushions

## Specifications
- **Drivers**: 30mm dynamic drivers
- **Battery**: 30 hours with ANC, 40 hours without
- **Connectivity**: Bluetooth 5.2 + USB-C
- **Weight**: 250g
- **Frequency Response**: 4Hz - 40kHz

Experience complete audio immersion with the world's most advanced noise-canceling technology.`,
      countInStock: 16,
      images: ['WH-1000XM6-1.webp', 'WH-1000XM6-2.webp', 'WH-1000XM6-3.webp']
    }
  ]
};

export async function seedDatabase() {
  try {
    console.log('🌱 Starting database seeding...');

    // Create categories first
    const createdCategories = [];
    for (const categoryData of mockData.categories) {
      const category = await prisma.category.create({
        data: {
          title: categoryData.title,
          products: []
        }
      });
      createdCategories.push(category);
      console.log(`✅ Created category: ${category.title}`);
    }

    // Create products with category relationships
    for (const productData of mockData.products) {
      const category = createdCategories.find(
        (c) => c.title === productData.category
      );

      const product = await prisma.product.create({
        data: {
          title: productData.title,
          price: productData.price,
          description: productData.description,
          brand: productData.brand,
          categoryId: category?.id,
          countInStock: productData.countInStock,
          images: productData.images
        }
      });

      console.log(`✅ Created product: ${product.title}`);
    }

    // Create admin user with hashed password
    const hashedPassword = await bcrypt.hash(mockData.users[0].password, SALT_ROUNDS);
    const adminUser = await prisma.user.create({
      data: {
        ...mockData.users[0],
        password: hashedPassword
      }
    });
    console.log(`✅ Created admin user: ${adminUser.email}`);

    console.log('🎉 Database seeding completed successfully!');
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    throw error;
  } finally {
    await prisma.$disconnect();
  }
}

// Run seeding if this file is executed directly
if (require.main === module) {
  seedDatabase()
    .then(() => {
      console.log('Seeding completed');
      process.exit(0);
    })
    .catch((error) => {
      console.error('Seeding failed:', error);
      process.exit(1);
    });
}
