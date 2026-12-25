import type { Product } from '../types'

export const PRODUCTS: Product[] = [
  { sku: 'BT-POR-2448-CALG', name: 'Calacatta Gold Matte Porcelain', format: '24"×48" Matte Porcelain', aisle: 'A', category: 'Large-Format Porcelain', color: '#d9cbb3', sqftPerCarton: 15.5, cartonsPerPallet: 32, unitCost: 4.85, uom: 'sqft' },
  { sku: 'BT-POR-2448-CONC', name: 'Urban Concrete Porcelain', format: '24"×48" Matte Porcelain', aisle: 'A', category: 'Large-Format Porcelain', color: '#8d8a84', sqftPerCarton: 15.5, cartonsPerPallet: 32, unitCost: 3.95, uom: 'sqft' },
  { sku: 'BT-POR-3232-SLATE', name: 'Graphite Slate Porcelain', format: '32"×32" Matte Porcelain', aisle: 'A', category: 'Large-Format Porcelain', color: '#4d5560', sqftPerCarton: 13.8, cartonsPerPallet: 28, unitCost: 4.25, uom: 'sqft' },
  { sku: 'BT-POR-1224-OAK', name: 'Heritage Oak Wood-Look', format: '12"×24" Matte Porcelain', aisle: 'A', category: 'Large-Format Porcelain', color: '#8a5a32', sqftPerCarton: 15.6, cartonsPerPallet: 36, unitCost: 3.45, uom: 'sqft' },
  { sku: 'BT-POR-2448-STAT', name: 'Statuario White Polished', format: '24"×48" Polished Porcelain', aisle: 'A', category: 'Large-Format Porcelain', color: '#ece7df', sqftPerCarton: 15.5, cartonsPerPallet: 30, unitCost: 5.4, uom: 'sqft' },
  { sku: 'BT-POR-1848-LIM', name: 'Coastal Limestone Porcelain', format: '18"×48" Matte Porcelain', aisle: 'A', category: 'Large-Format Porcelain', color: '#cbbfa8', sqftPerCarton: 14.5, cartonsPerPallet: 32, unitCost: 4.1, uom: 'sqft' },
  { sku: 'BT-POR-2448-INK', name: 'Inkstone Charcoal Porcelain', format: '24"×48" Matte Porcelain', aisle: 'A', category: 'Large-Format Porcelain', color: '#2f343c', sqftPerCarton: 15.5, cartonsPerPallet: 32, unitCost: 4.55, uom: 'sqft' },
  { sku: 'BT-POR-1224-WAL', name: 'Ridge Walnut Wood-Look', format: '12"×24" Matte Porcelain', aisle: 'A', category: 'Large-Format Porcelain', color: '#5c3b24', sqftPerCarton: 15.6, cartonsPerPallet: 36, unitCost: 3.55, uom: 'sqft' },

  { sku: 'BT-CER-0306-WHT', name: 'Classic White Subway', format: '3"×6" Gloss Ceramic', aisle: 'B', category: 'Ceramic & Subway', color: '#f2f0ea', sqftPerCarton: 10.8, cartonsPerPallet: 48, unitCost: 1.85, uom: 'sqft' },
  { sku: 'BT-CER-0412-NAVY', name: 'Harbor Navy Ceramic', format: '4"×12" Gloss Ceramic', aisle: 'B', category: 'Ceramic & Subway', color: '#1f3d5c', sqftPerCarton: 10.2, cartonsPerPallet: 44, unitCost: 2.35, uom: 'sqft' },
  { sku: 'BT-CER-0606-HEX', name: 'Bone Hex Ceramic', format: '6" Hex Matte Ceramic', aisle: 'B', category: 'Ceramic & Subway', color: '#e4d8c4', sqftPerCarton: 9.4, cartonsPerPallet: 40, unitCost: 2.75, uom: 'sqft' },
  { sku: 'BT-CER-0306-SAGE', name: 'Sage Gloss Subway', format: '3"×6" Gloss Ceramic', aisle: 'B', category: 'Ceramic & Subway', color: '#8aa184', sqftPerCarton: 10.8, cartonsPerPallet: 48, unitCost: 2.15, uom: 'sqft' },
  { sku: 'BT-CER-1212-TERR', name: 'Kiln Terracotta Ceramic', format: '12"×12" Matte Ceramic', aisle: 'B', category: 'Ceramic & Subway', color: '#b45a3c', sqftPerCarton: 11.6, cartonsPerPallet: 40, unitCost: 2.05, uom: 'sqft' },
  { sku: 'BT-CER-0416-CRM', name: 'Cream Stack Ceramic', format: '4"×16" Gloss Ceramic', aisle: 'B', category: 'Ceramic & Subway', color: '#efe4cf', sqftPerCarton: 10.5, cartonsPerPallet: 42, unitCost: 2.45, uom: 'sqft' },
  { sku: 'BT-CER-0306-BLK', name: 'Gallery Black Subway', format: '3"×6" Gloss Ceramic', aisle: 'B', category: 'Ceramic & Subway', color: '#1b1d21', sqftPerCarton: 10.8, cartonsPerPallet: 48, unitCost: 2.25, uom: 'sqft' },
  { sku: 'BT-CER-0812-BLU', name: 'Tidepool Blue Ceramic', format: '8"×12" Gloss Ceramic', aisle: 'B', category: 'Ceramic & Subway', color: '#3d7a8c', sqftPerCarton: 10.6, cartonsPerPallet: 40, unitCost: 2.55, uom: 'sqft' },

  { sku: 'BT-STN-1224-CAR', name: 'Carrara White Marble', format: '12"×24" Honed Marble', aisle: 'C', category: 'Natural Stone & Mosaics', color: '#e8e4dc', sqftPerCarton: 10.0, cartonsPerPallet: 36, unitCost: 8.9, uom: 'sqft' },
  { sku: 'BT-STN-1616-TRAV', name: 'Roman Travertine', format: '16"×16" Filled Travertine', aisle: 'C', category: 'Natural Stone & Mosaics', color: '#cbb892', sqftPerCarton: 8.9, cartonsPerPallet: 32, unitCost: 7.4, uom: 'sqft' },
  { sku: 'BT-MOS-PENNY-WHT', name: 'Penny Round Mosaic', format: '12"×12" Sheet Mosaic', aisle: 'C', category: 'Natural Stone & Mosaics', color: '#f4f1ea', sqftPerCarton: 10.0, cartonsPerPallet: 40, unitCost: 6.2, uom: 'sqft' },
  { sku: 'BT-STN-1224-SLATE', name: 'Montauk Slate', format: '12"×24" Natural Cleft', aisle: 'C', category: 'Natural Stone & Mosaics', color: '#5a6168', sqftPerCarton: 10.0, cartonsPerPallet: 30, unitCost: 6.8, uom: 'sqft' },
  { sku: 'BT-MOS-HEX-MRBL', name: 'Carrara Hex Mosaic', format: '10" Hex Sheet Mosaic', aisle: 'C', category: 'Natural Stone & Mosaics', color: '#ddd8d0', sqftPerCarton: 8.5, cartonsPerPallet: 36, unitCost: 7.1, uom: 'sqft' },
  { sku: 'BT-STN-1818-LIM', name: 'Jerusalem Limestone', format: '18"×18" Honed Limestone', aisle: 'C', category: 'Natural Stone & Mosaics', color: '#d8c7a4', sqftPerCarton: 9.0, cartonsPerPallet: 28, unitCost: 7.9, uom: 'sqft' },
  { sku: 'BT-MOS-HERR-GRY', name: 'Herringbone Stone Mosaic', format: '12"×12" Sheet Mosaic', aisle: 'C', category: 'Natural Stone & Mosaics', color: '#9a948a', sqftPerCarton: 9.5, cartonsPerPallet: 36, unitCost: 6.6, uom: 'sqft' },
  { sku: 'BT-STN-1224-SOAP', name: 'Soapstone Field Tile', format: '12"×24" Honed Soapstone', aisle: 'C', category: 'Natural Stone & Mosaics', color: '#3f4744', sqftPerCarton: 10.0, cartonsPerPallet: 30, unitCost: 9.2, uom: 'sqft' },

  { sku: 'BT-SET-THIN-50', name: 'ProFlex Thinset 50 lb', format: '50 lb Bag · Setting Material', aisle: 'D', category: 'Setting Materials', color: '#cfc6b4', sqftPerCarton: 50, cartonsPerPallet: 48, unitCost: 18.5, uom: 'bags' },
  { sku: 'BT-SET-GRT-25-GRY', name: 'Prism Grout Frost Grey', format: '25 lb Bag · Grout', aisle: 'D', category: 'Setting Materials', color: '#9aa0a6', sqftPerCarton: 25, cartonsPerPallet: 56, unitCost: 16.2, uom: 'bags' },
  { sku: 'BT-SET-GRT-25-WHT', name: 'Prism Grout Bright White', format: '25 lb Bag · Grout', aisle: 'D', category: 'Setting Materials', color: '#f0eee8', sqftPerCarton: 25, cartonsPerPallet: 56, unitCost: 16.2, uom: 'bags' },
  { sku: 'BT-SET-BACK-05', name: 'Cement Backer Board 1/2"', format: '3\'×5\' Sheet · Backer', aisle: 'D', category: 'Setting Materials', color: '#b7b1a4', sqftPerCarton: 15, cartonsPerPallet: 50, unitCost: 12.4, uom: 'sheets' },
  { sku: 'BT-SET-MEM-ROLL', name: 'Crack Isolation Membrane', format: 'Roll · Waterproofing', aisle: 'D', category: 'Setting Materials', color: '#d4783a', sqftPerCarton: 54, cartonsPerPallet: 16, unitCost: 86, uom: 'sheets' },
  { sku: 'BT-SET-LVL-KIT', name: 'Tile Leveling Clip Kit', format: 'Kit · Installation', aisle: 'D', category: 'Setting Materials', color: '#3d7a8c', sqftPerCarton: 1, cartonsPerPallet: 40, unitCost: 22, uom: 'bags' },
  { sku: 'BT-SET-SEAL-QT', name: 'Stone Sealer Quart', format: 'Quart · Care', aisle: 'D', category: 'Setting Materials', color: '#6b7c4a', sqftPerCarton: 1, cartonsPerPallet: 48, unitCost: 19.5, uom: 'bags' },
  { sku: 'BT-SET-SCH-EDGE', name: 'Schluter Edge Profile', format: '8 ft Stick · Trim', aisle: 'D', category: 'Setting Materials', color: '#c0c4c8', sqftPerCarton: 8, cartonsPerPallet: 40, unitCost: 14.8, uom: 'sheets' },
]

export function productsForAisle(aisle: Product['aisle']): Product[] {
  return PRODUCTS.filter((product) => product.aisle === aisle)
}
